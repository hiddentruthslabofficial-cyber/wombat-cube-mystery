#!/usr/bin/env python3
"""Generate a free, local Kokoro male narration WAV and model-derived word timings."""
from __future__ import annotations
import re
import math
from pathlib import Path
import soundfile as sf
from kokoro_onnx import Kokoro

ROOT = Path(__file__).resolve().parents[3]
STORY = ROOT / "src" / "videos" / "02_wombat_v1"
PUBLIC_AUDIO = ROOT / "public" / "audio"
MODEL = ROOT / "models" / "kokoro-v1.0.fp16.onnx"
VOICES = ROOT / "models" / "voices-v1.0.bin"
VOICE = "am_michael"
SPEED = 1.05
OLD_BEATS = {"hook": 0.0, "setup": 4.2, "pressure": 11.0, "rescue": 20.0, "reveal": 29.0, "payoff": 35.0}

def spoken_tokens(body: str) -> list[str]:
    raw = re.findall(r"\S+", body)
    merged = []
    i = 0
    while i < len(raw):
        if i + 1 < len(raw) and ((raw[i].lower() == "from" and raw[i+1].lower() == "the") or (raw[i].lower() == "at" and raw[i+1].lower() == "a") or (raw[i].lower() == "for" and raw[i+1].lower() == "a") or (raw[i].lower() == "on" and raw[i+1].lower() == "the") or (raw[i].lower() == "was" and raw[i+1].lower() == "the") or (raw[i].lower() == "of" and raw[i+1].lower() == "the")):
            merged.append(raw[i] + " " + raw[i+1])
            i += 2
        else:
            merged.append(raw[i])
            i += 1
    return merged

def main() -> None:
    sections = []
    for raw in (STORY / "script.txt").read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line:
            continue
        m = re.match(r"^\[(hook|setup|pressure|rescue|escalation|reveal|payoff)\]\s*(.+)$", line, re.I)
        if not m:
            continue
        label, body = m.group(1).lower(), m.group(2).strip()
        if label == "escalation":
            label = "rescue"
        sections.append((label, body))
    if [x[0] for x in sections] != ["hook", "setup", "pressure", "rescue", "reveal", "payoff"]:
        raise SystemExit("Expected six labelled story beats in script.txt")

    section_words = [spoken_tokens(body) for _, body in sections]
    narration = " ".join(body for _, body in sections)
    model = Kokoro(str(MODEL), str(VOICES))
    if not model.has_timings:
        raise SystemExit("The selected Kokoro model does not expose native timing output")
    audio, sample_rate, phoneme_timings = model.create_timed(
        narration, voice=VOICE, speed=SPEED, lang="en-us",
        sentence_pause=0.30, clause_pause=0.12, continuous=True
    )
    # Native phoneme boundaries are grouped at actual spoken spaces, not estimated.
    spans = []
    start = end = None
    for item in [*phoneme_timings, None]:
        if item is not None and item.phoneme != " ":
            if start is None:
                start = float(item.start)
            end = float(item.end)
        elif start is not None:
            spans.append((start, end))
            start = end = None
    spoken_words = [word for group in section_words for word in group]
    if len(spans) != len(spoken_words):
        phoneme_words = model.tokenizer.phonemize(narration, "en-us").split()
        print("TEXT_WORDS", spoken_words)
        print("PHONEME_WORDS", phoneme_words)
        print("TIMED_SPANS", len(spans))
        raise SystemExit(f"Word/timing mismatch: {len(spoken_words)} words vs {len(spans)} timed spans")
    if len(spans) < 40:
        raise SystemExit(f"Only {len(spans)} timed words; production requires at least 40")

    # Kokoro can report adjacent phoneme groups with a tiny boundary overlap.
    # Split that overlap at its midpoint so the word timeline is monotonic while
    # preserving both model-derived word centres. Large overlaps are not silently
    # hidden: they indicate a timing/model problem and must stop production.
    clean_spans = list(spans)
    repaired = 0
    for i in range(1, len(clean_spans)):
        prev_start, prev_end = clean_spans[i - 1]
        curr_start, curr_end = clean_spans[i]
        overlap = prev_end - curr_start
        if overlap > 0:
            if overlap > 0.12:
                raise SystemExit(
                    f"Native word timing overlap {overlap:.3f}s before "
                    f"{spoken_words[i]!r}; refusing to distort narration sync"
                )
            boundary = (prev_end + curr_start) / 2
            clean_spans[i - 1] = (prev_start, boundary)
            clean_spans[i] = (boundary, curr_end)
            repaired += 1
    # The gate requires the first spoken word to begin at or after t=0.
    # Some native phoneme alignments include a tiny negative onset; clamp only
    # that leading onset, and reject anything outside the safe tolerance.
    if clean_spans and clean_spans[0][0] < 0:
        if clean_spans[0][0] < -0.12:
            raise SystemExit(
                f"Native first-word onset {clean_spans[0][0]:.3f}s is outside safe tolerance"
            )
        clean_spans[0] = (0.0, clean_spans[0][1])
        repaired += 1

    # Validate again at the exact 4-decimal precision written to timeline.ts.
    # This prevents serialization rounding from reintroducing an overlap.
    rounded_spans = [(round(a, 4), round(b, 4)) for a, b in clean_spans]
    for i in range(1, len(rounded_spans)):
        prev_start, prev_end = rounded_spans[i - 1]
        curr_start, curr_end = rounded_spans[i]
        if curr_start < prev_end:
            overlap = prev_end - curr_start
            if overlap > 0.12:
                raise SystemExit(
                    f"Serialized word timing overlap {overlap:.4f}s before "
                    f"{spoken_words[i]!r}"
                )
            boundary = round((prev_end + curr_start) / 2, 4)
            rounded_spans[i - 1] = (prev_start, boundary)
            rounded_spans[i] = (boundary, curr_end)
            repaired += 1
    if any(a < 0 or b <= a for a, b in rounded_spans):
        raise SystemExit("Native word timing repair produced an invalid word span")
    spans = rounded_spans

    duration = len(audio) / sample_rate
    if not 35.0 <= duration <= 58.0:
        raise SystemExit(f"Narration duration {duration:.2f}s outside required 35–58s; refusing production timeline")

    # The previous rendered mix measured only -28.4 LUFS / -11.4 dBFS peak.
    # Apply conservative peak-safe gain so narration is intelligible on phones.
    source_peak = float(abs(audio).max())
    gain = min(2.5, 0.70 / max(source_peak, 1e-9))
    audio = audio * gain

    PUBLIC_AUDIO.mkdir(parents=True, exist_ok=True)
    out_audio = PUBLIC_AUDIO / "02_wombat_v1_voice.wav"
    sf.write(out_audio, audio, sample_rate, subtype="PCM_16")
    sf.write(PUBLIC_AUDIO / "voice.wav", audio, sample_rate, subtype="PCM_16")
    duration = len(audio) / sample_rate

    shot_real = {}
    cursor = 0
    for (label, _), words in zip(sections, section_words):
        shot_real[label] = spans[cursor][0]
        cursor += len(words)
    if any(shot_real[k] >= shot_real[n] for k, n in zip(list(shot_real)[:-1], list(shot_real)[1:])):
        raise SystemExit("Story beat timestamps are not strictly increasing")

    words_ts = [(w, round(a, 4), round(b, 4)) for w, (a, b) in zip(spoken_words, spans)]
    caps = []
    idx = 0
    for words in section_words:
        stop = idx + len(words)
        while idx < stop:
            end_idx = min(idx + 2, stop - 1)
            caps.append((idx, end_idx))
            idx = end_idx + 1

    old_starts = {"hook": 0, "setup": 126, "pressure": 330, "rescue": 600, "reveal": 870, "payoff": 1050}
    warp_points = [(shot_real[k], old_starts[k] / 30.0) for k in old_starts]
    # The composition runs on whole 30 fps frames. Keep the true audio end separate,
    # but ceil the composition end so a rounded final word cannot exceed END_REAL.
    timeline_end = math.ceil(duration * 30) / 30
    warp_points.append((timeline_end, 40.0))
    if any(warp_points[i][0] >= warp_points[i+1][0] or warp_points[i][1] >= warp_points[i+1][1] for i in range(len(warp_points)-1)):
        raise SystemExit("Narration beat spacing cannot map safely to the existing six-scene staging")

    def fmt_rows(rows):
        return ",\n  ".join("[" + ", ".join(repr(v) if isinstance(v, str) else str(v) for v in row) + "]" for row in rows)
    timeline = f'''// Generated from the approved story narration and Kokoro native phoneme timings. Do not hand-edit.
export const FPS = 30;
export const OLD_TOTAL = 1200;
export const WORDS: [string, number, number][] = [
  {fmt_rows(words_ts)}
];
export const CAPS: [number, number][] = [
  {fmt_rows(caps)}
];
export const SHOT_START: Record<string, number> = {{hook:0, setup:126, pressure:330, rescue:600, reveal:870, payoff:1050}};
export const SHOT_REAL: Record<string, number> = {{{", ".join(f"{k}:{v:.4f}" for k,v in shot_real.items())}}};
export const WORDS_REAL = WORDS;
export const END_REAL = {timeline_end:.4f};
export const VOICE_END = {duration:.4f};
export const WARP: [number, number][] = [
  {fmt_rows([(round(a,4), round(b,4)) for a,b in warp_points])}
];
export const warp = (t: number) => {{
  if (t <= 0) return 0;
  for (let i = 1; i < WARP.length; i++) {{
    const [a0,b0] = WARP[i-1], [a1,b1] = WARP[i];
    if (t <= a1) return b0 + (b1-b0) * (t-a0) / Math.max(1e-6, a1-a0);
  }}
  return 40;
}};
'''
    (STORY / "timeline.ts").write_text(timeline, encoding="utf-8")
    print(f"VOICE_OK voice={VOICE} words={len(words_ts)} duration={duration:.2f}s gain={gain:.3f} repaired_overlaps={repaired} wav={out_audio}")
    print(f"TIMELINE_OK beats={shot_real}")

if __name__ == "__main__":
    main()
