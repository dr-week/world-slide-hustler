#!/usr/bin/env bash
# Master Macro Orchestrator: Discovery -> QA -> Build
set -e
bash scripts/discovery/find-modules.sh
bash scripts/qa/check-loc.sh
npm run build
echo "✨ All departments complete!"
