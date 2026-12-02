import test from 'node:test';
import assert from 'node:assert/strict';
import { access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { heroScenes, pluginScenes, wrapSceneIndex } from './story-data.mjs';
import { morePlugins } from './story-data.mjs';

test('hero sequence covers search, Panel launch, plugin switching, and stacked tasks in order', () => {
  assert.deepEqual(heroScenes.map((scene) => scene.id), ['search', 'open-git', 'switch-plugin', 'stacked-tasks']);
});

test('plugin showcase includes market, Git, DBM, and Android Mirror', () => {
  assert.deepEqual(pluginScenes.map((scene) => scene.id), ['market', 'git', 'dbm', 'android-mirror']);
});

test('hero scene index wraps in either direction and handles an invalid length', () => {
  assert.equal(wrapSceneIndex(-1, heroScenes.length), heroScenes.length - 1);
  assert.equal(wrapSceneIndex(heroScenes.length, heroScenes.length), 0);
  assert.equal(wrapSceneIndex(1, 0), 0);
});

test('all showcase screenshots and logos resolve to website assets', async () => {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
  const refs = [...pluginScenes.flatMap((scene) => [scene.logo, scene.image]), ...morePlugins.flatMap((plugin) => [plugin.logo, plugin.image])].filter(Boolean);
  for (const asset of refs) await access(path.join(root, asset.replace(/^\//, '')));
});
