#!/usr/bin/env bash
set -euo pipefail

node scripts/assets/optimize-glb.mjs
node scripts/assets/generate-manifest.mjs
bash scripts/qa/check-loc.sh
node scripts/qa/seed-audit.mjs
echo "✅ Auto-Optimizer complete!"
