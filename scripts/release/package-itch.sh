#!/usr/bin/env bash
set -euo pipefail

npm run build
mkdir -p release
(cd dist && zip -r ../release/sunset-plaza-itch.zip .)
echo "📦 Packaged release/sunset-plaza-itch.zip (ready for itch.io / Capacitor / Steam)"
