import { chromium } from 'playwright';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const exec = promisify(execFile); const root = resolve(import.meta.dirname, '..');
await exec(process.execPath, ['src/build-tokens.mjs'], { cwd: root });
await exec(process.execPath, ['scripts/build-icons.mjs'], { cwd: root });
await mkdir(resolve(root, 'assets/templates'), { recursive: true });
for (const theme of ['dark', 'light']) {
  await exec(process.execPath, ['src/render-deck.mjs'], { cwd: root, env: { ...process.env, DECK_CONTENT: `examples/template-gallery-${theme}.json`, DECK_HTML: `examples/${theme}-gallery.html` } });
  const browser = await chromium.launch({ headless: true }); const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(resolve(root, `examples/${theme}-gallery.html`)).href, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
  for (let i = 0; i < 4; i++) await page.locator('.slide').nth(i).screenshot({ path: resolve(root, `assets/templates/${theme}-${i + 1}.png`) });
  await browser.close();
}
