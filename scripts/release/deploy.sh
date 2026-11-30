#!/usr/bin/env bash
# Department: Release — QA + Build + GitHub Pages Push
set -e
bash scripts/qa/check-loc.sh
npm run build
git add -A
git commit -m "${1:-chore: automated release}" || true
git push
echo "🚀 Deployed to https://dr-week.github.io/world-slide-hustler/"
