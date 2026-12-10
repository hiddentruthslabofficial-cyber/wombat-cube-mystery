#!/usr/bin/env bash
# One-time setup for the Stickman Cinematic Animation Codespace.
set -Eeuo pipefail
cd "$(dirname "$0")"

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js 20+ is required. Open this repository in a GitHub Codespace with Node.js installed." >&2
  exit 2
fi
NODE_MAJOR="$(node -p 'Number(process.versions.node.split(".")[0])')"
if (( NODE_MAJOR < 18 )); then
  echo "Node.js 18+ required; found $(node --version)." >&2
  exit 2
fi

if ! command -v ffmpeg >/dev/null 2>&1 || ! command -v ffprobe >/dev/null 2>&1; then
  if command -v apt-get >/dev/null 2>&1; then
    echo "Installing FFmpeg/FFprobe for audio and render analysis..."
    if [[ "$(id -u)" -eq 0 ]]; then
      apt-get update
      DEBIAN_FRONTEND=noninteractive apt-get install -y ffmpeg
    elif command -v sudo >/dev/null 2>&1; then
      sudo apt-get update
      sudo DEBIAN_FRONTEND=noninteractive apt-get install -y ffmpeg
    else
      echo "Cannot install FFmpeg automatically: sudo is unavailable." >&2
      exit 2
    fi
  else
    echo "FFmpeg and FFprobe are required. Install them with your system package manager." >&2
    exit 2
  fi
fi

echo "Installing locked JavaScript dependencies..."
npm ci

echo "Checking Python and media tools..."
python3 --version
ffmpeg -version | head -n 1
ffprobe -version | head -n 1

echo "Running cinematic TypeScript and scene gates..."
npm run typecheck:cinematic
npm run check:cinematic

echo "SETUP COMPLETE. Preview: npm run preview:cinematic"
