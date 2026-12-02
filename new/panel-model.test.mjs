import test from 'node:test';
import assert from 'node:assert/strict';
import { createPanelState, changePanel, findPlugins, demoFrames, chapterFrames } from './panel-model.mjs';

const act = (state, type, id) => changePanel(state, { type, id });

test('Panel supports actual search and keeps opened plugins alive when returning home', () => {
  assert.equal(findPlugins(' GIT ')[0]?.id, 'git');
  assert.equal(findPlugins('数据库')[0]?.id, 'dbm');
  assert.deepEqual(findPlugins('not-a-plugin'), []);
  let state = act(createPanelState(), 'launch', 'git');
  state = act(state, 'home');
  state = act(state, 'launch', 'dbm');
  state = act(state, 'choose-panel', 'git');
  assert.deepEqual(state.panelIds, ['git', 'dbm']);
  assert.equal(state.panelId, 'git');
});

test('the Panel keeps stacked tasks and closes the active task', () => {
  let state = act(createPanelState(), 'launch', 'git');
  state = act(state, 'home');
  state = act(state, 'launch', 'dbm');
  state = act(state, 'choose-panel', 'git');
  assert.deepEqual(state.panelIds, ['git', 'dbm']);
  assert.equal(state.panelId, 'git');
  assert.equal(state.panelVisible, true);
  state = changePanel(state, { type: 'close-panel', id: 'git' });
  assert.equal(state.panelId, 'dbm');
  state = changePanel(state, { type: 'close-panel', id: 'dbm' });
  assert.equal(state.panelId, null);
  assert.deepEqual(state.panelIds, []);
});

test('four chapters expose filtered search, opened Git, stacked tasks, and Concat', () => {
  const frames = chapterFrames.map((index) => demoFrames[index]);
  assert.deepEqual(frames.map((frame) => frame.chapter), [0, 1, 2, 3]);
  assert.equal(frames[0].state.query, 'git');
  assert.equal(frames[1].state.panelId, 'git');
  assert.deepEqual(frames[2].state.panelIds, ['git', 'dbm']);
  assert.equal(frames[2].state.panelId, 'git');
  assert.deepEqual(frames[3].state.panelIds, ['git', 'dbm', 'otools-concat']);
  assert.equal(frames[3].state.panelId, 'otools-concat');
});

test('the tour starts on the Mac desktop, then summons Panel', () => {
  assert.equal(demoFrames[0].state.panelVisible, false);
  assert.equal(demoFrames[0].target, 'dock');
  assert.equal(demoFrames[1].state.panelVisible, true);
});

test('market preview progresses from catalog to detail to installed without resetting', async () => {
  const { updateMarketStep } = await import('./panel-model.mjs');
  assert.equal(updateMarketStep(0, 1), 1);
  assert.equal(updateMarketStep(1, 2), 2);
  assert.equal(updateMarketStep(2, 3), 2);
  assert.equal(updateMarketStep(1, -1), 0);
});

test('catalog search covers official names, pack IDs and independent plugin keywords', () => {
  assert.equal(findPlugins('  V2EX ')[0]?.id, 'otools-v2ex');
  assert.equal(findPlugins(' 斗地主 ')[0]?.id, 'otools-doudizhu');
  assert.equal(findPlugins('otools-uniplayer')[0]?.id, 'otools-uniplayer');
  assert.equal(findPlugins('ziplark 归档')[0]?.id, 'otools-ziplark');
  assert.equal(findPlugins('market')[0]?.id, 'market');
  assert.ok(findPlugins('').length > 90);
  assert.equal(new Set(findPlugins('').map(({ packid }) => packid)).size, findPlugins('').length);
});
