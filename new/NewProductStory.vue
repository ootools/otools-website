<script setup>
import { withBase } from 'vitepress';
import PanelDemo from './PanelDemo.vue';
import PluginStories from './PluginStories.vue';

const home = withBase('/');
const docs = withBase('/guide/overview');
const logo = withBase('/otools-logo-white.svg');
</script>

<template>
  <div class="otx-page">
    <a class="otx-skip" href="#otx-main">跳到正文</a>
    <header class="otx-header">
      <div class="otx-wrap otx-nav">
        <a class="otx-brand" :href="home" aria-label="OTools 官网首页">
          <img :src="logo" alt="" width="30" height="30" /><span>OTools</span>
        </a>
        <nav class="otx-nav-links" aria-label="体验页导航">
          <a href="#otx-panel">Panel 任务堆叠</a>
          <a href="#otx-plugins">插件演示</a>
          <a :href="docs">使用文档</a>
        </nav>
        <a class="otx-nav-home" :href="home">返回官网 <span aria-hidden="true">↗</span></a>
      </div>
    </header>

    <main id="otx-main">
      <section class="otx-hero" aria-labelledby="otx-title">
        <div class="otx-wrap">
          <div class="otx-intro">
            <p class="otx-kicker"><i></i> OTOOLS <b></b> 交互式桌面演示</p>
            <h1 id="otx-title">桌面工具，<em>随手打开。</em></h1>
            <p class="otx-lead">从 Panel 搜索插件，在同一个工作区堆叠切换多个任务。<br class="otx-wide-break" />不用安装，先在这台网页 Mac 上试一遍。</p>
            <div class="otx-actions">
              <a class="otx-button otx-primary" href="#otx-panel">试试 Panel <span aria-hidden="true">↓</span></a>
              <a class="otx-button otx-secondary" href="#otx-plugins">看看有哪些插件 <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <PanelDemo />
        </div>
      </section>

      <PluginStories />

      <section class="otx-wrap otx-outro" aria-labelledby="otx-outro-title">
        <div class="otx-outro-inner">
          <p class="otx-kicker"><i></i> 现在，轮到你的桌面</p>
          <h2 id="otx-outro-title">把常用工具带进 OTools。</h2>
          <p>在真实桌面上唤出 Panel，打开你的第一个插件。</p>
          <div class="otx-actions">
            <a class="otx-button otx-primary" :href="home">前往官网获取 OTools <span aria-hidden="true">↗</span></a>
            <a class="otx-button otx-secondary" :href="docs">阅读使用文档 <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </main>

    <footer class="otx-wrap otx-footer">
      <a class="otx-brand" :href="home" aria-label="OTools 官网首页"><img :src="logo" alt="" width="24" height="24" /><span>OTools</span></a>
      <p>浏览器内的交互演示，不会访问本机文件、数据库或设备。</p>
      <a :href="docs">使用文档 <span aria-hidden="true">↗</span></a>
    </footer>
  </div>
</template>
