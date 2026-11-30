#!/usr/bin/env bash
# Department: QA — Enforce < 100 LOC modular rule
set -e
echo "📏 Checking < 100 LOC modular rule..."
for f in $(find src/components src/game/modules -name '*.ts' -o -name '*.tsx'); do
  lines=$(wc -l < "$f")
  if [ "$lines" -ge 100 ]; then
    echo "❌ $f has $lines lines (>= 100)"
    exit 1
  fi
done
echo "✅ All modular files are < 100 LOC!"
