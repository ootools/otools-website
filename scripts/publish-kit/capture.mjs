#!/usr/bin/env node
/**
 * 用 otools-website 的本地 MOCK 演示批量生成插件截图。
 * 目标插件来自 new/plugin-catalog.mjs；已有真实截图的插件跳过。
 * 输出：public/plugins/<id>/overview-dark.webp + active-dark.webp + 语言副本。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import pw from '/Users/admin/.workbuddy/binaries/node/workspace/node_modules/playwright-core/index.js';

const require = createRequire(import.meta.url);
const sharp = require('/Users/admin/.workbuddy/binaries/node/workspace/node_modules/sharp');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT = path.join(ROOT, 'public', 'plugins');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const URL = process.env.SHOT_URL || 'http://127.0.0.1:5188';
const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7);
const limit = Number(process.argv.find((a) => a.startsWith('--limit='))?.slice(8) || 0);

const { pluginCatalog } = await import(path.join(ROOT, 'new/plugin-catalog.mjs'));
const targets = pluginCatalog
  .map((p) => p.packid)
  .filter((id) => !only || id === only || id.includes(only))
  .filter((id) => !fs.existsSync(path.join(OUT, id)))
  .slice(0, limit || Infinity);

console.log(`[capture] ${targets.length} plugins`);
const browser = await pw.chromium.launch({ executablePath: CHROME, headless: true, args: ['--disable-gpu'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 });
page.setDefaultTimeout(20000);
let done = 0;
for (const id of targets) {
  try {
    await page.goto(`${URL}/plugins/__shot.html?demo=${encodeURIComponent(id)}`, { waitUntil: 'domcontentloaded' });
    await page.locator('#shot-root .otd-shell, #shot-root .otx-market-ui, #shot-root .pl-root, #shot-root > div').first().waitFor({ state: 'visible' });
    await page.waitForTimeout(500);
    const root = page.locator('#shot-root > *').first();
    const dir = path.join(OUT, id);
    fs.mkdirSync(dir, { recursive: true });
    const scenes = [
      { key: 'overview', click: false },
      { key: 'active', click: true },
    ];
    for (const scene of scenes) {
      if (scene.click) {
        const btn = page.locator('#shot-root [data-action="primary"]').first();
        if (await btn.count()) {
          await btn.click({ timeout: 3000 }).catch(() => {});
          await page.waitForTimeout(600);
        }
      }
      const buf = await root.screenshot({ animations: 'disabled' });
      const webp = await sharp(buf).webp({ quality: 88 }).toBuffer();
      fs.writeFileSync(path.join(dir, `${scene.key}-dark.webp`), webp);
      fs.writeFileSync(path.join(dir, `${scene.key}-zh-CN-dark.webp`), webp);
      fs.writeFileSync(path.join(dir, `${scene.key}-en-US-dark.webp`), webp);
    }
    done++;
    process.stdout.write(`\r[capture] ${done}/${targets.length} ${id}`.padEnd(90));
  } catch (e) {
    console.error(`\n[capture] FAIL ${id}: ${e.message}`);
  }
}
console.log(`\n[capture] done ${done}/${targets.length}`);
await browser.close();
