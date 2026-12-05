#!/usr/bin/env bash
set -euo pipefail

node scripts/assets/optimize-glb.mjs
node scripts/assets/generate-manifest.mjs
bash scripts/qa/check-loc.sh
echo "✅ Auto-Optimizer complete!"
