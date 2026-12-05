import { mkdirSync, writeFileSync, existsSync } from 'node:fs';

const name = process.argv[2];
if (!name) {
  console.error('Usage: node scripts/pm/new-feature.mjs <feature-slug>');
  process.exit(1);
}

mkdirSync('docs/features', { recursive: true });
const file = `docs/features/${name}.md`;
if (existsSync(file)) {
  console.log(`ℹ️ ${file} already exists.`);
  process.exit(0);
}

writeFileSync(
  file,
  `# Feature: ${name}\n\n## Goal\n-\n\n## Rules & Constraints\n- Modularity: < 100 LOC per file\n- UI: Use lucide-react vector icons only\n\n## Tasks\n- [ ] Research & design\n- [ ] Implement & wire\n- [ ] Verify with check-loc.sh & npm run build\n`
);
console.log(`✅ Created ${file}`);
