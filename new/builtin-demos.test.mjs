import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { builtinDemos } from './demos/registry.mjs';
import { findPlugins } from './panel-model.mjs';
import { exercise, loadSFC, Vue, renderToString, text, attr, action, click, input } from './demo-test-utils.mjs';

test('registry covers exactly 46 host manifests plus three host entries', async () => {
  const dirs = await readdir(new URL('../../otools/plugins/', import.meta.url), { withFileTypes: true });
  const ids = [];
  for (const entry of dirs) {
    if (!entry.isDirectory()) continue;
    const dir = entry.name;
    try { ids.push(JSON.parse(await readFile(new URL(`../../otools/plugins/${dir}/plugin.json`, import.meta.url), 'utf8')).packid); }
    catch (err) { if (err.code !== 'ENOENT') throw err; }
  }
  assert.equal(ids.length, 46);
  assert.deepEqual(Object.keys(builtinDemos).sort(), [...ids, 'market', 'otools-config', 'otools-dev'].sort());
  for (const id of Object.keys(builtinDemos)) assert.ok(findPlugins('').some(app => app.packid === id), id + ' in launcher');
});

for (const [id, demo] of Object.entries(builtinDemos)) {
  test(`${id} opens a code-rendered workspace`, async () => {
    const Surface = await loadSFC(new URL('./PluginSurface.vue', import.meta.url));
    const app = findPlugins('').find(app => app.packid === id);
    assert.ok(app);
    const html = await renderToString(Vue.createSSRApp(Surface, { id: app.id, app }));
    assert.ok(!html.includes('otx-plugin-unavailable'));
    assert.ok(!/<img[^>]+(?:\.webp|screenshot)/.test(html));
    if (demo.family !== 'existing') assert.ok(html.includes('网页演示'));
  });
  if (demo.family === 'existing') continue;
  test(`${id} core workflow changes its actual result pane`, async () => {
    let before;
    const result = await exercise(`demos/${demo.family}Preview.vue`, { demo }, [
      tree => { before = text(attr(tree, 'data-region', 'result')); const button = action(tree, 'primary'); assert.ok(button, demo.action); click(button); },
    ]);
    const after = text(attr(result.tree, 'data-region', 'result'));
    assert.notEqual(after, before, id + ': not only a toast');
    assert.ok(after.includes(demo.expected), `${id}: ${demo.expected} not in ${after}`);
    assert.ok(result.html.includes('仅在网页中'));
  });
}
