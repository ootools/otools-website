<script setup lang="ts">
import PanelDemo from '../../../new/PanelDemo.vue';
</script>

<template>
  <section id="home-interactive-panel" class="home-interactive-panel" aria-labelledby="home-interactive-panel-title">
    <div class="home-interactive-panel-heading">
      <p class="ot-eyebrow">PANEL · STACKED TASKS</p>
      <h2 id="home-interactive-panel-title">把多个任务，留在同一个 Panel 里。</h2>
      <p>搜索插件、打开工作区，再从顶部任务堆叠切换 Git、数据库和 Concat。你可以直接在首页体验这套工作流。</p>
    </div>
    <PanelDemo />
  </section>
</template>

<style>
.home-interactive-panel {
  padding: clamp(64px, 8vw, 112px) 0 24px;
  border-top: 1px solid rgba(255, 255, 255, .08);
  background: radial-gradient(ellipse 70% 45% at 50% 0%, rgba(66, 78, 160, .28), transparent), #0b0e19;
}

.home-interactive-panel-heading {
  width: min(1120px, calc(100% - 40px));
  margin: 0 auto 22px;
}

.home-interactive-panel-heading h2 {
  max-width: 760px;
  margin: 12px 0 10px;
  color: #f5f4ff;
  font-size: clamp(30px, 4vw, 54px);
  letter-spacing: -.055em;
  line-height: 1.08;
}

.home-interactive-panel-heading p:last-child {
  max-width: 620px;
  margin: 0;
  color: #a9aec7;
  font-size: clamp(14px, 1.4vw, 17px);
  line-height: 1.7;
}

.home-interactive-panel :deep(.otx-panel-section) {
  padding-top: 22px;
  padding-bottom: 28px;
}

@media (max-width: 680px) {
  .home-interactive-panel-heading {
    width: min(100% - 28px, 1120px);
  }
}
</style>
