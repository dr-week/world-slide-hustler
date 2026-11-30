#!/usr/bin/env bash
# Department: Tasker — Auto-scaffold a new < 100 LOC GameModule plugin
set -e
NAME="${1:?Usage: bash scripts/tasker/new-module.sh <ModuleName>}"
FILE="src/game/modules/${NAME}Module.ts"
cat <<EOF > "$FILE"
import { GameModule, ModuleContext } from './GameModule';

export class ${NAME}Module implements GameModule {
  public name = '${NAME}';
  public init(_ctx: ModuleContext) {}
  public update(_dt: number, _ctx: ModuleContext) {}
  public dispose() {}
}
EOF
echo "✅ Created $FILE — register it in src/game/GameEngine.ts!"
