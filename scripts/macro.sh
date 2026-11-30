#!/usr/bin/env bash
set -e
bash scripts/find-modules.sh
bash scripts/check-loc.sh
npm run build
echo "✨ Macro pipeline complete!"
