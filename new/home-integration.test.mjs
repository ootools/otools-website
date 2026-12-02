import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFile(path.join(root, file), 'utf8');

test('the current Chinese homepage embeds the Panel experience after its hero', async () => {
  const page = await read('index.md');
  const theme = await read('.vitepress/theme/index.ts');
  await access(path.join(root, '.vitepress/theme/components/HomeInteractivePanel.vue'));
  const hero = page.indexOf('<HomeHero />');
  const panel = page.indexOf('<HomeInteractivePanel />');
  const marquee = page.indexOf('<LogoMarquee />');
  assert.ok(hero >= 0 && hero < panel && panel < marquee, 'insert the live Panel below the existing hero');
  for (const section of ['<ReplaceMatrix />', '<ScrollStory />', '<McpGateway />', '<PlatformEdge />', '<PluginWall />', '<DevPorting />', '<HomeCta />']) {
    assert.ok(page.includes(section), `${section} remains on the homepage`);
  }
  assert.match(theme, /HomeInteractivePanel/);
  assert.match(theme, /new\/experience\.css/);
  assert.match(theme, /new\/workspaces\.css/);
  assert.match(theme, /new\/demos\/demos\.css/);
});

test('the dedicated full interactive experience route remains available', async () => {
  const route = await read('new/index.md');
  assert.match(route, /title: OTools 新体验/);
  assert.match(route, /<NewProductStory\s*\/>/);
});
