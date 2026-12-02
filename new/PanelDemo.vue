<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { withBase } from 'vitepress';
import StoryIcon from './StoryIcon.vue';
import PluginSurface from './PluginSurface.vue';
import appIcon from './otools-app.png';
import { apps, recentPlugins, chapterFrames, changePanel, createPanelState, demoFrames, findPlugins } from './panel-model.mjs';

const frameIndex = ref(0);
const manual = ref(false);
const manualState = ref(createPanelState());
const paused = ref(false);
const reduceMotion = ref(false);
const panelRef = ref(null);
let timer = null;
let motionQuery = null;
let resizeObserver = null;

const frame = computed(() => demoFrames[frameIndex.value] ?? demoFrames[0]);
const state = computed(() => manual.value ? manualState.value : frame.value.state);
const currentChapter = computed(() => frame.value.chapter);
const currentChapterIndex = computed(() => chapterFrames.findIndex((index) => index === frameIndex.value) >= 0
  ? chapterFrames.findIndex((index) => index === frameIndex.value)
  : Math.max(0, currentChapter.value));
const activeApp = computed(() => state.value.panelId ? apps[state.value.panelId] : null);
const homeSections = [
  { id: 'recent', label: '最近使用', plugins: recentPlugins },
  { id: 'catalog', label: '全部插件', plugins: findPlugins('') },
];
const panelSections = computed(() => state.value.query.trim()
  ? [{ id: 'search', label: '搜索结果', plugins: findPlugins(state.value.query) }]
  : homeSections);
const iconUrl = (app) => app?.logo ? withBase(app.logo) : withBase('/otools-logo-white.svg');
const chapterLabel = ['搜索插件', '打开 Git', '切换任务', '打开 Concat'];
const pointerTarget = computed(() => manual.value ? null : frame.value.target);

function clearTimer() {
  if (timer !== null) {
    window.clearTimeout(timer);
    timer = null;
  }
}

function schedule() {
  clearTimer();
  if (paused.value || reduceMotion.value || document.hidden) return;
  timer = window.setTimeout(() => {
    frameIndex.value = frameIndex.value >= demoFrames.length - 1 ? 0 : frameIndex.value + 1;
    schedule();
  }, frame.value.dwell);
}

function setPaused(value) {
  paused.value = reduceMotion.value || value;
  if (!paused.value) schedule();
  else clearTimer();
}

function togglePlayback() {
  if (paused.value && !reduceMotion.value) manual.value = false;
  setPaused(!paused.value);
}

function replay() {
  manual.value = false;
  frameIndex.value = 0;
  setPaused(false);
}

function jumpToChapter(index) {
  manual.value = false;
  frameIndex.value = chapterFrames[index] ?? 0;
  setPaused(true);
}

function takeControl() {
  if (manual.value) return;
  manualState.value = state.value;
  manual.value = true;
  setPaused(true);
}

function runAction(action) {
  takeControl();
  manualState.value = changePanel(manualState.value, action);
}

function typeQuery(event) {
  runAction({ type: 'query', value: event.currentTarget.value });
}

function launch(id) {
  runAction({ type: 'launch', id });
}

async function choosePanel(id) {
  runAction({ type: 'choose-panel', id });
  await nextTick();
  panelRef.value?.querySelector('.otx-panel-switcher')?.focus();
}

async function toggleSwitcher() {
  runAction({ type: 'menu' });
  await nextTick();
  if (state.value.menu) panelRef.value?.querySelector('.otx-plugin-menu button')?.focus();
}

function dismissSwitcher() {
  runAction({ type: 'dismiss-menu' });
  panelRef.value?.querySelector('.otx-panel-switcher')?.focus();
}

async function showPanelHome() {
  runAction({ type: 'home' });
  await nextTick();
  panelRef.value?.querySelector('.otx-panel-search input')?.focus();
}

function onSwitcherKeydown(event) {
  if (event.key === 'Escape') {
    event.preventDefault();
    event.stopPropagation();
    dismissSwitcher();
    return;
  }
  if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
  event.preventDefault();
  const items = [...event.currentTarget.querySelectorAll('[role="menuitemradio"]')];
  const index = items.indexOf(event.target);
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1
    : (index + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
  items[next]?.focus();
}

function closePanel(id) {
  runAction({ type: 'close-panel', id });
}

function onVisibilityChange() {
  if (document.hidden) clearTimer();
  else schedule();
}

function onMotionChange(event) {
  reduceMotion.value = event.matches;
  if (event.matches) setPaused(true);
}

onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  reduceMotion.value = motionQuery.matches;
  paused.value = motionQuery.matches;
  motionQuery.addEventListener('change', onMotionChange);
  schedule();
  if (panelRef.value && typeof ResizeObserver === 'function') {
    resizeObserver = new ResizeObserver(updatePointerPosition);
    resizeObserver.observe(panelRef.value);
  }
  updatePointerPosition();
  document.addEventListener('visibilitychange', onVisibilityChange);
});

onBeforeUnmount(() => {
  clearTimer();
  resizeObserver?.disconnect();
  motionQuery?.removeEventListener('change', onMotionChange);
  document.removeEventListener('visibilitychange', onVisibilityChange);
});

const pointerPosition = ref(null);
const pointerAnchors = {
  dock: '[data-tour="dock"]',
  search: '[data-tour="search"]',
  'launch-git': '[data-plugin-id="git"]',
  'launch-dbm': '[data-plugin-id="dbm"]',
  'launch-concat': '[data-plugin-id="otools-concat"]',
  switcher: '.otx-panel-switcher',
  'panel-home': '.otx-plugin-menu-home',
  'panel-git': '[data-tour="panel-git"]',
  'stack-dbm': '[data-task-id="dbm"]',
  'stack-concat': '[data-task-id="otools-concat"]',
  'concat-play': '[data-tour="concat-play"]',
};

function updatePointerPosition() {
  const root = panelRef.value;
  const selector = pointerAnchors[pointerTarget.value];
  const target = selector && root?.querySelector(selector);
  if (!root || !target) {
    pointerPosition.value = null;
    return;
  }
  const bounds = root.getBoundingClientRect();
  const control = target.getBoundingClientRect();
  pointerPosition.value = {
    left: `${control.left - bounds.left - root.clientLeft + control.width * 0.58}px`,
    top: `${control.top - bounds.top - root.clientTop + control.height * 0.58}px`,
  };
}

watch(pointerTarget, updatePointerPosition, { flush: 'post' });
</script>

<template>
  <section id="otx-panel" class="otx-panel-section" aria-labelledby="otx-panel-title">
    <div class="otx-wrap">
      <div class="otx-section-intro otx-panel-intro">
        <div>
          <p class="otx-kicker"><i></i> <span>OPTION × 2</span></p>
          <h2 id="otx-panel-title">一个 Panel，打开整个工具箱。</h2>
        </div>
        <div class="otx-panel-intro-side">
          <p>用真实 OTools 的操作节奏，演示搜索、打开与堆叠切换任务。<br />点击桌面里的控件，也可以自己玩一遍。</p>
          <div class="otx-playback" role="group" aria-label="Panel 演示播放控制">
            <button type="button" :disabled="reduceMotion" :aria-label="reduceMotion ? '减少动态效果已启用' : paused ? '播放演示' : '暂停演示'" @click="togglePlayback"><StoryIcon :name="paused ? 'play' : 'pause'" /></button>
            <button type="button" aria-label="重新播放演示" @click="replay"><StoryIcon name="replay" /></button>
            <span>{{ reduceMotion ? '减少动态效果' : paused ? '已暂停' : '自动演示中' }}</span>
          </div>
        </div>
      </div>

      <div class="otx-chapter-nav" role="group" aria-label="Panel 演示章节">
        <button v-for="(label, index) in chapterLabel" :key="label" type="button" :aria-pressed="currentChapterIndex === index" :class="{ 'is-active': currentChapterIndex === index }" @click="jumpToChapter(index)">
          <span>0{{ index + 1 }}</span>{{ label }}
        </button>
      </div>

      <div ref="panelRef" class="otx-desktop" @focusin="takeControl" :class="{ 'is-manual': manual, 'is-panel-hidden': !state.panelVisible && !state.panelIds.length }">
        <div class="otx-menubar">
          <div class="otx-menubar-left"><span class="otx-apple">●</span><b>OTools</b><span>文件</span><span>编辑</span><span>窗口</span><span>帮助</span></div>
          <div class="otx-menubar-right"><span>周五 10:09</span><StoryIcon name="wifi" /><StoryIcon name="battery" /></div>
        </div>
        <div class="otx-desktop-icons" aria-hidden="true"><span class="otx-folder">⌁</span><span class="otx-folder">⌂</span><span>项目仓库</span><span>截图</span></div>
        <Transition name="otx-window">
          <div v-show="state.panelVisible" class="otx-window" @transitionend.self="updatePointerPosition">
          <div class="otx-window-content" @wheel.passive="takeControl" @touchstart.passive="takeControl">
            <div class="otx-panel-root">
              <div class="otx-panel-header">
                <button v-if="state.panelIds.length" type="button" class="otx-panel-switcher" :class="{ 'is-highlighted': pointerTarget === 'switcher' }" aria-label="切换任务" aria-haspopup="menu" aria-controls="otx-panel-switcher-menu" :aria-expanded="state.menu" @click="toggleSwitcher"><StoryIcon name="more" /></button>
                <button v-else type="button" class="otx-panel-switcher otx-panel-switcher--home" aria-label="Panel 首页" @click="runAction({ type: 'home' })"><StoryIcon name="home" /></button>
                <div v-if="state.panelId" class="otx-plugin-pill"><img :src="iconUrl(activeApp)" alt="" /><span>{{ activeApp?.label }}</span><button type="button" aria-label="关闭当前任务" @click="closePanel(state.panelId)">×</button></div>
                <div class="otx-panel-search" data-tour="search" :class="{ 'is-highlighted': pointerTarget === 'search' }"><StoryIcon name="search" /><input :value="state.query" placeholder="搜索功能 / 打开插件" aria-label="搜索功能或打开插件" @input="typeQuery" /><button v-if="state.query" type="button" aria-label="清空搜索" @click="runAction({ type: 'query', value: '' })"><StoryIcon name="close" /></button></div>
                <button type="button" class="otx-panel-pin" aria-label="置顶 Panel"><StoryIcon name="pin" /></button>
                <button type="button" class="otx-panel-menu" aria-label="Panel 菜单"><img :src="withBase('/otools-logo-white.svg')" alt="" /></button>
              </div>
              <div v-if="state.panelIds.length" class="otx-task-stack" role="group" aria-label="已打开任务">
                <button type="button" class="otx-task-home" :class="{ 'is-active': !state.panelId }" aria-label="返回任务首页" @click="showPanelHome"><StoryIcon name="home" /><span>首页</span></button>
                <div class="otx-task-items">
                  <div v-for="id in state.panelIds" :key="id" class="otx-task-item" :class="{ 'is-active': state.panelId === id }">
                    <button type="button" class="otx-task-select" :data-task-id="id" :aria-pressed="state.panelId === id" @click="choosePanel(id)"><img :src="iconUrl(apps[id])" alt="" /><span>{{ apps[id].short }}</span></button>
                    <button type="button" class="otx-task-close" :aria-label="`关闭${apps[id].label}`" @click="closePanel(id)">×</button>
                  </div>
                </div>
              </div>
              <div v-if="state.menu" id="otx-panel-switcher-menu" class="otx-plugin-menu" role="menu" aria-label="Panel 页面" @keydown="onSwitcherKeydown">
                <button type="button" class="otx-plugin-menu-home" role="menuitemradio" :aria-checked="!state.panelId" :class="{ 'is-active': !state.panelId }" @click="showPanelHome"><StoryIcon name="home" /><span>首页</span><b v-if="!state.panelId">✓</b></button>
                <template v-if="state.panelIds.length">
                  <div class="otx-plugin-menu-divider" role="separator"></div>
                  <button v-for="id in state.panelIds" :key="id" :data-tour="`panel-${id}`" type="button" role="menuitemradio" :aria-checked="state.panelId === id" :class="{ 'is-active': state.panelId === id }" @click="choosePanel(id)"><img :src="iconUrl(apps[id])" alt="" /><span>{{ apps[id].label }}</span><b v-if="state.panelId === id">✓</b></button>
                </template>
              </div>
              <div v-for="id in state.panelIds" :key="id" v-show="state.panelId === id" class="otx-plugin-surface otx-plugin-surface--panel">
                <PluginSurface :id="id" :app="apps[id]" />
              </div>
              <div v-if="!state.panelId" :key="state.query" class="otx-panel-home">
                <section v-for="section in panelSections" :key="section.id" :aria-labelledby="`otx-plugins-${section.id}`">
                  <div class="otx-panel-home-row">
                    <span :id="`otx-plugins-${section.id}`" class="otx-panel-section-title">
                      {{ section.label }} <span v-if="section.id === 'search'">{{ section.plugins.length }}</span>
                    </span>
                  </div>
                  <div class="otx-panel-grid" :class="`otx-panel-grid--${section.id}`">
                    <button v-for="app in section.plugins" :key="app.id" type="button" class="otx-plugin-card" :class="{ 'is-highlighted': pointerTarget === `launch-${app.id}` }" :title="app.label" :data-plugin-id="app.id" @click="launch(app.id)">
                      <img :src="iconUrl(app)" alt="" :loading="section.id === 'catalog' ? 'lazy' : undefined" decoding="async" />
                      <strong>{{ app.label }}</strong>
                    </button>
                    <p v-if="!section.plugins.length" class="otx-panel-empty">没有找到匹配的插件</p>
                  </div>
                </section>
              </div>
            </div>
          </div>
          </div>
        </Transition>
        <div class="otx-dock" aria-label="Mac Dock">
          <button type="button" class="otx-dock-app otx-dock-otools is-active" data-tour="dock" aria-label="显示或隐藏 OTools Panel" @click="runAction({ type: 'toggle' })"><img :src="appIcon" alt="" /></button>
          <span class="otx-dock-app otx-dock-finder" aria-hidden="true">⌕</span>
          <span class="otx-dock-app otx-dock-safari" aria-hidden="true"></span>
          <span class="otx-dock-app otx-dock-notes" aria-hidden="true">✎</span>
          <span class="otx-dock-app otx-dock-term" aria-hidden="true">⌘</span>
          <span class="otx-dock-separator" aria-hidden="true"></span>
          <span class="otx-dock-app otx-dock-trash" aria-hidden="true">▣</span>
        </div>
        <div class="otx-pointer" :class="{ 'is-visible': pointerTarget && pointerPosition }" :style="pointerPosition" aria-hidden="true"><svg viewBox="0 0 24 30" fill="#fff"><path d="M2 1.5a1 1 0 0 1 1.55-.84L21 13.05a1 1 0 0 1-.54 1.82l-8.5.61 4.11 8.62a1 1 0 0 1-.48 1.33l-2.55 1.23a1 1 0 0 1-1.33-.47l-4.1-8.58-4.08 6.43a1 1 0 0 1-1.84-.54L2 1.5Z" stroke="#172039" stroke-width="1.4" stroke-linejoin="round"/></svg></div>
      </div>
    </div>
  </section>
</template>
