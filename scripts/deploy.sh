#!/usr/bin/env bash
set -e
bash scripts/check-loc.sh
npm run build
git add -A
git commit -m "${1:-chore: automated macro build & deploy}" || true
git push
echo "🚀 Deployed to https://dr-week.github.io/world-slide-hustler/"
