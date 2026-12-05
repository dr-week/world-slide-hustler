import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const srv = spawn('npx', ['vite', 'preview', '--port', '4179', '--host', '127.0.0.1'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

try {
  await sleep(1800);
  const browser = await chromium.launch({
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'],
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));

  await page.goto('http://127.0.0.1:4179/?seed=qa-smoke', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => Boolean(window.__GAME_DEBUG__?.getStats), { timeout: 8000 });

  const enterBtn = page.getByRole('button', { name: /Enter World/i });
  if (await enterBtn.count()) {
    await enterBtn.click();
    await sleep(1400);
  }

  const hasCanvas = (await page.locator('canvas').count()) > 0;
  const stats = await page.evaluate(() => window.__GAME_DEBUG__.getStats());
  if (process.env.QA_SCREENSHOT) {
    await page.screenshot({ path: process.env.QA_SCREENSHOT });
  }
  await browser.close();

  if (!hasCanvas || !stats) throw new Error(`WebGL boot failed (canvas=${hasCanvas}, stats=${JSON.stringify(stats)})`);
  if (errors.length > 0) throw new Error(`Uncaught page errors: ${errors.join(' | ')}`);
  console.log(`✅ Playwright WebGL smoke passed: biome="${stats.biome}", grounded=${stats.isGrounded}`);
} finally {
  srv.kill('SIGTERM');
}
