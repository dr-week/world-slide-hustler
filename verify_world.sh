#!/usr/bin/env bash
set -euo pipefail

echo "🔍 Step 1: Modular < 100 LOC check..."
bash scripts/qa/check-loc.sh

echo "🌱 Step 2: 100-Seed determinism & GLB footprint audit..."
node scripts/qa/seed-audit.mjs

echo "🏗️ Step 3: Production TypeScript + Vite build..."
npm run build

echo "📦 Step 4: Dist bundle size gate (< 15 MB)..."
dist_kb=$(du -sk dist | cut -f1)
if [ "$dist_kb" -gt 15360 ]; then
  echo "❌ dist/ size ${dist_kb} KB exceeds 15 MB limit!"
  exit 1
fi
echo "✅ dist/ footprint: ${dist_kb} KB (under 15,360 KB limit)"

echo "🧪 Step 5: Headless Playwright WebGL boot & render check..."
node scripts/qa/smoke-webgl.mjs
echo "✅ verify_world.sh passed!"
