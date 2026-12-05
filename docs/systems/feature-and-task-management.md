# Feature, Task & Research Automation Process

## 1. Feature Lifecycle
1. **Research**: Log market/GitHub findings in `docs/market-research/` or `docs/partnerships/`.
2. **Design Spec**: Run `node scripts/pm/new-feature.mjs <feature-name>` to scaffold `docs/features/<feature-name>.md`.
3. **Implement Modularly**: Keep every component/module `< 100 LOC` (verified by `scripts/qa/check-loc.sh`).
4. **Verify & Ship**: Run `bash scripts/release/deploy.sh "<commit-msg>"` to verify LOC + `tsc` + Vite build and deploy.

## 2. Active Task Board
See [REMAKE_ROADMAP.md](../REMAKE_ROADMAP.md) for the live prioritized task checklist (`T1`–`T6`).
