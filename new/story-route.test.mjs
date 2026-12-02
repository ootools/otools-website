import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { findPlugins } from './panel-model.mjs';

const siteRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(siteRoot, '.vitepress', 'dist');
const page = await readFile(path.join(dist, 'new', 'index.html'), 'utf8');
const home = await readFile(path.join(dist, 'index.html'), 'utf8');
const cssFiles = (await readdir(path.join(dist, 'assets'))).filter((file) => file.endsWith('.css'));
const css = (await Promise.all(cssFiles.map((file) => readFile(path.join(dist, 'assets', file), 'utf8')))).join('\n');

test('new route renders the requested interface and plugin sections', () => {
  assert.match(page, /OTools/);
  assert.match(page, /Panel/);
  assert.match(page, /任务堆叠/);
  assert.match(page, /插件市场/);
  assert.match(page, /Git/);
  assert.match(page, /DBM/);
  assert.match(page, /安卓镜像/);
});

test('new route includes reduced-motion styles and leaves the existing home page intact', () => {
  assert.match(css, /prefers-reduced-motion\s*:\s*reduce/);
  assert.match(home, /<title>OTools 高性能AI工作流平台-小身躯大能量<\/title>/);
  assert.doesNotMatch(home, /OTools 新体验/);
});

test('the simulated Mac uses a 16:10 desktop frame', () => {
  assert.match(css, /\.otx-desktop\s*\{[^}]*aspect-ratio:\s*16\s*\/\s*10\b/);
  // A mobile minimum height must not make the auto-width screen exceed its container.
  assert.match(css, /\.otx-desktop\s*\{[^}]*width:\s*100%/);
});


test('every launcher logo is bundled in the static site', async () => {
  const apps = findPlugins('');
  assert.ok(apps.length > 90);
  await Promise.all(apps.map(async ({ packid, logo }) => {
    assert.match(logo, /^\/(?:new\/)?(?:plugin-logos\/|otools-logo-white\.svg)/, packid);
    const asset = await readFile(path.join(dist, logo.slice(1)));
    if (logo.endsWith('.svg')) assert.match(asset.toString('utf8'), /<svg[\s>]/, packid);
    else assert.equal(asset.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', packid);
  }));
});

test('workflow showcase shares the desktop row without stretching its screenshot pixels', () => {
  assert.match(css, /\.otx-showcase-layout\s*\{[^}]*align-items:\s*stretch/);
  assert.match(css, /\.otx-stage-viewport\s*\{[^}]*flex:\s*1 0 auto/);
  assert.match(css, /\.otx-shot-frame img\s*\{[^}]*object-fit:\s*contain/);
});
