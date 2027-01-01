#!/usr/bin/env python3
"""Inspect a rendered vertical short using ffprobe + FFmpeg (no pip packages required)."""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

def run(args):
    return subprocess.run(args, text=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)

def fail(msg):
    print("FAIL:", msg)
    sys.exit(1)

p = argparse.ArgumentParser(description=__doc__)
p.add_argument("video", type=Path, help="Rendered MP4 to inspect")
p.add_argument("--min-seconds", type=float, default=35.0)
p.add_argument("--max-seconds", type=float, default=58.0)
p.add_argument("--width", type=int, default=1080, help="Expected video width")
p.add_argument("--height", type=int, default=1920, help="Expected video height")
args = p.parse_args()

if not args.video.is_file():
    fail(f"file not found: {args.video}")
probe = run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(args.video)])
if probe.returncode:
    fail("ffprobe could not read the video: " + probe.stderr[-1200:])
data = json.loads(probe.stdout)
streams = data.get("streams", [])
video = next((s for s in streams if s.get("codec_type") == "video"), None)
audio = next((s for s in streams if s.get("codec_type") == "audio"), None)
if not video:
    fail("no video stream found")
duration = float(data.get("format", {}).get("duration", 0) or 0)
fps_text = video.get("avg_frame_rate", "0/1")
try:
    n, d = map(int, fps_text.split("/"))
    fps = n / d if d else 0
except Exception:
    fps = 0
checks = [
    ("container", data.get("format", {}).get("format_name", "")),
    ("video codec", video.get("codec_name", "")),
    ("resolution", f'{video.get("width")}x{video.get("height")}'),
    ("frame rate", f"{fps:.3f} fps"),
    ("duration", f"{duration:.2f} sec"),
    ("audio codec", audio.get("codec_name", "MISSING") if audio else "MISSING"),
]
print("VIDEO ANALYSIS")
for k, v in checks:
    print(f"  {k:14} {v}")

errors = []
if video.get("width") != args.width or video.get("height") != args.height:
    errors.append(f"expected {args.width}x{args.height} video")
if abs(fps - 30) > 0.05:
    errors.append("expected 30 fps")
if video.get("codec_name") != "h264":
    errors.append("expected H.264 video")
if not audio:
    errors.append("audio stream missing")
elif audio.get("codec_name") != "aac":
    errors.append("expected AAC audio")
if not args.min_seconds <= duration <= args.max_seconds:
    errors.append(f"duration must be between {args.min_seconds:g} and {args.max_seconds:g} seconds (production target: 35–58 seconds)")

# Detect prolonged frozen frames and unintended full-black sections. These are
# conservative technical alarms; visual/story QA still requires reviewing the rendered frames.
freeze = run(["ffmpeg", "-hide_banner", "-i", str(args.video), "-vf", "freezedetect=n=-50dB:d=3", "-an", "-f", "null", "-"])
freeze_events = re.findall(r"freeze_start:\s*([\d.]+)", freeze.stderr)
if freeze_events:
    errors.append("possible frozen video section(s) >= 3 seconds at " + ", ".join(f"{float(x):.1f}s" for x in freeze_events[:8]))
black = run(["ffmpeg", "-hide_banner", "-i", str(args.video), "-vf", "blackdetect=d=1.0:pix_th=0.10", "-an", "-f", "null", "-"])
black_events = re.findall(r"black_start:\s*([\d.]+).*?black_end:\s*([\d.]+)", black.stderr)
if black_events:
    errors.append("unintended full-black section(s) >= 1 second at " + ", ".join(f"{float(a):.1f}-{float(b):.1f}s" for a,b in black_events[:8]))

if audio:
    loud = run(["ffmpeg", "-hide_banner", "-i", str(args.video), "-vn", "-af", "volumedetect", "-f", "null", "-"])
    log = loud.stderr
    mean = re.search(r"mean_volume:\s*(-?inf|[-\d.]+) dB", log)
    peak = re.search(r"max_volume:\s*(-?inf|[-\d.]+) dB", log)
    if mean:
        print("  mean volume   ", mean.group(1), "dB")
        if mean.group(1) == "-inf":
            errors.append("audio is silent")
    if peak:
        print("  peak volume   ", peak.group(1), "dB")
        if peak.group(1) != "-inf" and float(peak.group(1)) > -0.1:
            errors.append("audio peak is clipping or too close to 0 dBFS")

if errors:
    for e in errors:
        print("FAIL:", e)
    sys.exit(1)
print("PASS: technical video and audio checks")
