#!/usr/bin/env bash
# Reproducible Codespaces/Linux render pipeline for 02_wombat_v1.
# Usage: bash render.command [check|still|preview|full]
set -Eeuo pipefail
cd "$(dirname "$0")"

VIDEO="02_wombat_v1"
MODE="${1:-preview}"
CONFIG="src/videos/${VIDEO}/tsconfig.json"

if [[ ! -f "$CONFIG" ]]; then
  echo "ERROR: story config not found: $CONFIG" >&2
  exit 2
fi

if ! command -v node >/dev/null 2>&1; then
  echo "ERROR: Node.js is required. Install Node.js 18+ and retry." >&2
  exit 2
fi
NODE_MAJOR="$(node -p 'Number(process.versions.node.split(".")[0])')"
if (( NODE_MAJOR < 18 )); then
  echo "ERROR: Node.js 18+ required; found $(node --version)." >&2
  exit 2
fi

if [[ ! -x node_modules/.bin/remotion || ! -x node_modules/.bin/tsx ]]; then
  echo "Installing locked dependencies..."
  npm ci
fi

mkdir -p out

for tool in ffmpeg ffprobe; do
  if ! command -v "$tool" >/dev/null 2>&1; then
    echo "ERROR: $tool is required. Run bash setup.command first." >&2
    exit 2
  fi
done

run_checks() {
  echo "== TypeScript =="
  npx tsc --noEmit -p "$CONFIG"
  echo "== Cinematic story gates =="
  npx tsx --tsconfig "$CONFIG" src/engine/check/gates.ts
}

case "$MODE" in
  check)
    run_checks
    ;;
  still)
    run_checks
    npx remotion still src/index.ts Preview "out/${VIDEO}_still.png" --frame=30
    ;;
  preview)
    run_checks
    npx remotion render src/index.ts Preview "out/${VIDEO}_preview.mp4" --codec h264 --concurrency=2
    python3 src/engine/tools/analyze_video.py "out/${VIDEO}_preview.mp4" --width 540 --height 960
    ;;
  full)
    run_checks
    npx remotion render src/index.ts Video "out/${VIDEO}_full.mp4" --codec h264 --concurrency=2
    python3 src/engine/tools/analyze_video.py "out/${VIDEO}_full.mp4"
    ;;
  *)
    echo "Usage: bash render.command [check|still|preview|full]" >&2
    exit 2
    ;;
esac

echo "DONE: mode=$MODE story=$VIDEO"
