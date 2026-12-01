#!/usr/bin/env bash
# One-time setup for the built-in French voice (Piper, runs in the browser).
# Run on a computer with internet access and Node.js 18+: bash scripts/setup-french-voice.sh
# Creates piper/engine.mjs. The page uses the voice only when that file exists.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p .build-piper piper
cd .build-piper
[ -f package.json ] || npm init -y >/dev/null
npm install --no-audit --no-fund @mintplex-labs/piper-tts-web@1.0.4 esbuild
cp ../scripts/piper-engine-src.mjs ./engine-src.mjs
npx esbuild engine-src.mjs --bundle --format=esm --minify --outfile=../piper/engine.mjs
echo
echo "Done: piper/engine.mjs created."
echo "Serve this folder over HTTP (for example: python3 -m http.server 8000) and open http://localhost:8000"
echo "Upload a French file; the first play downloads the French voice once."
