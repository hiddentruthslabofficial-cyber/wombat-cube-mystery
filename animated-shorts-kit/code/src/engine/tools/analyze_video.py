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
p.add_argument("--min-seconds", type=float, default=5.0)
p.add_argument("--max-seconds", type=float, default=180.0)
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
    errors.append(f"duration must be between {args.min_seconds:g} and {args.max_seconds:g} seconds")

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
