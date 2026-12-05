import { execSync } from 'node:child_process';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = 'public/assets';

function walk(dir) {
  let files = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) files = files.concat(walk(full));
    else if (full.endsWith('.glb')) files.push(full);
  }
  return files;
}

const glbs = walk(ROOT);
if (glbs.length === 0) {
  console.log('ℹ️ No .glb files found in public/assets to optimize.');
  process.exit(0);
}

for (const file of glbs) {
  console.log(`⚡ Optimizing ${file}...`);
  execSync(`npx gltf-transform optimize "${file}" "${file}" --compress draco`, { stdio: 'inherit' });
}
console.log(`✅ Optimized ${glbs.length} GLB file(s).`);
