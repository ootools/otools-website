<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { withBase } from 'vitepress';
import { morePlugins, pluginScenes } from './story-data.mjs';
import { updateMarketStep } from './panel-model.mjs';
import MarketPreview from './MarketPreview.vue';
import StoryIcon from './StoryIcon.vue';

const sceneRefs = ref([]);
const activeIndex = ref(0);
const marketStep = ref(0);
const paused = ref(false);
const onStage = ref(false);
const reduceMotion = ref(false);
let observer;
let sectionObserver;
let timer;
let motionQuery;

const current = computed(() => pluginScenes[activeIndex.value]);
const currentSceneId = computed(() => current.value?.id);
const image = (path) => path ? withBase(path) : '';

function pause(value) {
  paused.value = value;
  schedule();
}

function schedule() {
  clearTimeout(timer);
  if (paused.value || reduceMotion.value || !onStage.value || document.hidden) return;
  timer = window.setTimeout(() => {
    activeIndex.value = (activeIndex.value + 1) % pluginScenes.length;
    schedule();
  }, 8000);
}

function select(index) {
  activeIndex.value = index;
  paused.value = true;
  schedule();
}

function setMarketStep(value) {
  marketStep.value = updateMarketStep(marketStep.value, value);
}

function onVisibility() {
  schedule();
}

function onMotionChange(event) {
  reduceMotion.value = event.matches;
  if (event.matches) paused.value = true;
  schedule();
}

onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  reduceMotion.value = motionQuery.matches;
  paused.value = motionQuery.matches;
  motionQuery.addEventListener('change', onMotionChange);
  document.addEventListener('visibilitychange', onVisibility);

  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const index = Number(entry.target.dataset.sceneIndex);
      if (Number.isInteger(index)) {
        activeIndex.value = index;
        schedule();
      }
    }
  }, { rootMargin: '-38% 0px -38% 0px', threshold: 0 });
  sceneRefs.value.forEach((element) => element && observer.observe(element));

  const stage = document.querySelector('.otx-showcase-stage');
  if (stage) {
    sectionObserver = new IntersectionObserver(([entry]) => {
      onStage.value = entry.isIntersecting;
      schedule();
    }, { threshold: 0.14 });
    sectionObserver.observe(stage);
  }
});

onBeforeUnmount(() => {
  clearTimeout(timer);
  observer?.disconnect();
  sectionObserver?.disconnect();
  document.removeEventListener('visibilitychange', onVisibility);
  motionQuery?.removeEventListener('change', onMotionChange);
});
</script>

<template>
  <section id="otx-plugins" class="otx-showcase" aria-labelledby="otx-showcase-title">
    <div class="otx-wrap">
      <header class="otx-section-intro otx-showcase-intro">
        <div>
          <p class="otx-kicker"><i></i> ONE DESKTOP · MANY TOOLS</p>
          <h2 id="otx-showcase-title">每一个插件，都是一段新的工作流。</h2>
          <p>向下滚动，或点击插件卡片切换演示。</p>
        </div>
        <div class="otx-story-control" role="group" aria-label="插件动画控制">
          <button type="button" :aria-label="paused ? '播放插件演示' : '暂停插件演示'" @click="pause(!paused)"><StoryIcon :name="paused ? 'play' : 'pause'" /></button>
          <span>{{ paused || reduceMotion ? '手动浏览' : '自动播放' }}</span>
        </div>
      </header>

      <div class="otx-showcase-layout">
        <div class="otx-story-list">
          <article v-for="(scene, index) in pluginScenes" :key="scene.id" :ref="(el) => { sceneRefs[index] = el?.$el ?? el }" :data-scene-index="index" class="otx-story-card" :class="{ 'is-active': activeIndex === index }">
            <button class="otx-story-select" type="button" :aria-current="activeIndex === index ? 'step' : undefined" @click="select(index)">
              <span class="otx-story-index">{{ scene.eyebrow }}</span>
              <span class="otx-story-name">{{ scene.label }} <span aria-hidden="true">↗</span></span>
              <span class="otx-story-heading">{{ scene.title }}</span>
              <span class="otx-story-description">{{ scene.description }}</span>
            </button>
            <div class="otx-story-capabilities" aria-label="功能亮点">
              <span v-for="capability in scene.capabilities" :key="capability"><i></i>{{ capability }}</span>
            </div>
          </article>
        </div>

        <div class="otx-showcase-stage" :style="{ '--scene-accent': current.accent }">
          <div class="otx-stage-toolbar">
            <div class="otx-stage-lights" aria-hidden="true"><i></i><i></i><i></i></div>
            <div class="otx-stage-brand"><img :src="image(current.logo)" alt="" width="16" height="16" /><span>{{ current.label }}</span></div>
            <div class="otx-stage-pagination">
              <button v-for="(scene, index) in pluginScenes" :key="scene.id" type="button" :aria-label="`显示${scene.label}演示`" :aria-current="activeIndex === index ? 'true' : undefined" :class="{ 'is-active': activeIndex === index }" @click="select(index)"></button>
            </div>
          </div>
          <div class="otx-stage-viewport">
            <Transition name="otx-scene" mode="out-in">
              <div :key="currentSceneId" class="otx-stage-content">
                <MarketPreview v-if="currentSceneId === 'market'" :step="marketStep" interactive @select="setMarketStep" />
                <div v-else class="otx-shot-frame">
                  <img :src="image(current.image)" :alt="current.imageAlt" :loading="activeIndex === 1 ? 'eager' : 'lazy'" />
                  <div class="otx-image-caption"><span><i></i> OTools {{ current.label }}</span><span>真实产品界面</span></div>
                </div>
              </div>
            </Transition>
          </div>
          <div class="otx-stage-footer"><span>OTools 插件工作区</span><span>{{ String(activeIndex + 1).padStart(2, '0') }} <i>/</i> 04</span></div>
        </div>
      </div>

      <div class="otx-more-title"><div><span class="otx-kicker"><i></i> AND MORE</span><h3>还有很多，等你打开。</h3></div><span>插件持续扩展 · 每个工具都在同一工作台</span></div>
      <div class="otx-more-grid">
        <article v-for="plugin in morePlugins" :key="plugin.label" class="otx-more-card">
          <div class="otx-more-card-header"><img :src="image(plugin.logo)" :alt="''" width="31" height="31" loading="lazy" /><div><strong>{{ plugin.label }}</strong><span>{{ plugin.description }}</span></div><span class="otx-more-open" aria-hidden="true">↗</span></div>
          <img class="otx-more-shot" :src="image(plugin.image)" :alt="`${plugin.label} 的真实界面截图`" loading="lazy" />
        </article>
      </div>
      <p class="otx-demo-note"><i></i> 以上为网页交互演示。Git、DBM 与安卓镜像展示官网收录的真实界面；设备、仓库和记录均为示例内容，不会连接真实设备或数据源。</p>
    </div>
  </section>
</template>
