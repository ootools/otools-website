<script setup>
import { computed, ref } from 'vue';
import StoryIcon from './StoryIcon.vue';
import WorkspaceIcon from './WorkspaceIcon.vue';

const devices = [
  { id: 'pixel', name: 'Pixel 8 Pro', serial: 'DEMO-PIXEL-8', detail: 'Android 15 · USB', resolution: '1080 × 2400' },
  { id: 'xiaomi', name: 'Xiaomi 14', serial: 'DEMO-XIAOMI-14', detail: 'Android 14 · USB', resolution: '1080 × 2400' },
];
const selected = ref('pixel');
const streaming = ref(true);
const landscape = ref(false);
const app = ref('home');
const showFiles = ref(false);
const device = computed(() => devices.find((item) => item.id === selected.value));
function selectDevice(id) {
  selected.value = id;
  app.value = 'home';
}
function openBrowser() {
  if (streaming.value) app.value = 'browser';
}
function goHome() {
  if (streaming.value) app.value = 'home';
}
</script>

<template>
  <div class="otw-workspace otw-android" data-workspace="android-mirror">
    <header class="otw-toolbar otw-android-topbar"><div class="otw-android-brand"><WorkspaceIcon name="phone" /><strong>安卓镜像</strong><span>设备管理 · 实时镜像 · 文件浏览</span></div><span class="otw-device-summary" data-region="device-name">{{ device.name }}</span><span class="otw-demo-tag">网页演示</span></header>
    <div class="otw-android-body">
      <aside class="otw-sidebar otw-devices" aria-label="演示设备列表">
        <div class="otw-side-title"><strong>设备</strong><span class="otw-count">2</span></div>
        <div class="otw-tree-heading">USB 设备 <span>2 台</span></div>
        <div v-for="item in devices" :key="item.id" class="otw-device-card" :class="{ 'is-selected': selected === item.id }">
          <button type="button" :data-device="item.id" :aria-pressed="selected === item.id" @click="selectDevice(item.id)"><WorkspaceIcon name="phone" /><div><strong>{{ item.name }}</strong><small>{{ item.serial }}</small><small>{{ item.detail }}</small></div><i class="otw-online-dot"></i></button>
          <button v-if="selected === item.id" type="button" class="otw-stream-button" :class="{ 'is-streaming': streaming }" :aria-label="streaming ? '停止演示投屏' : '开始演示投屏'" @click="streaming = !streaming"><StoryIcon :name="streaming ? 'pause' : 'play'" />{{ streaming ? '停止投屏' : '开始投屏' }}</button>
        </div>
        <div class="otw-tree-heading otw-wireless-heading"><StoryIcon name="wifi" />无线设备 <span>0 台</span></div>
        <p class="otw-empty-small">未连接无线设备</p>
        <div class="otw-side-bottom">虚拟设备 · 无需连接手机</div>
      </aside>
      <div class="otw-mirror-stage" :class="{ 'has-files': showFiles }">
        <div class="otw-mirror-caption"><i :class="streaming ? 'otw-online-dot' : 'otw-paused-dot'"></i>{{ streaming ? '演示投屏中' : '演示已停止' }}<span>{{ device.resolution }} · 60 FPS</span></div>
        <div class="otw-phone-area">
          <div v-if="streaming" class="otw-phone" :class="{ 'is-landscape': landscape }" data-region="phone">
            <div class="otw-phone-status"><b>9:41</b><i class="otw-phone-camera"></i><span>▮▮▮ <StoryIcon name="wifi" /> ▰</span></div>
            <div v-if="app === 'home'" class="otw-phone-home" data-region="phone-home">
              <div class="otw-phone-date">周三，11月25日</div><div class="otw-phone-clock">09:41</div><p>晴 · 22°</p>
              <button type="button" class="otw-phone-search" aria-label="打开演示浏览器" @click="openBrowser"><span>G</span><span>搜索或输入网址</span><StoryIcon name="search" /></button>
              <div class="otw-phone-apps"><button type="button" class="otw-browser-app" aria-label="从主屏幕打开演示浏览器" @click="openBrowser"><i></i><span>Chrome</span></button><span><i class="otw-phone-calendar">25</i>日历</span><span><i class="otw-phone-photos">✿</i>相册</span><span><i class="otw-phone-settings">⚙</i>设置</span></div>
            </div>
            <div v-else class="otw-phone-browser" data-region="phone-browser"><div class="otw-browser-address"><span>⌂</span><span>otools.example</span><span>⋮</span></div><strong>Chrome</strong><div class="otw-browser-banner">OTools<span>桌面工具，随手打开。</span></div><div class="otw-browser-lines"><i></i><i></i><i></i></div><div class="otw-browser-tiles"><span>文档</span><span>插件</span><span>工作区</span><span>相册</span><span>日历</span><span>设置</span></div><small>浏览器内模拟页面 · 未联网</small></div>
            <div class="otw-phone-nav"><span></span></div>
          </div>
          <div v-else class="otw-stream-empty"><WorkspaceIcon name="phone" /><strong>投屏已停止</strong><p>点击设备上的「开始投屏」继续演示</p></div>
        </div>
        <div class="otw-mirror-bottom">浏览器内模拟 · 不读取真实设备</div>
      </div>
      <aside class="otw-mirror-tools" aria-label="演示投屏工具栏">
        <button type="button" aria-label="演示返回" :disabled="!streaming" @click="goHome"><StoryIcon name="back" /></button>
        <button type="button" aria-label="返回演示主屏幕" :disabled="!streaming" @click="goHome"><StoryIcon name="home" /></button>
        <span class="otw-tool-divider"></span>
        <button type="button" aria-label="旋转演示屏幕" :aria-pressed="landscape" :disabled="!streaming" @click="landscape = !landscape"><WorkspaceIcon name="rotate" /></button>
        <button type="button" aria-label="工具栏打开演示浏览器" :disabled="!streaming" @click="openBrowser"><StoryIcon name="grid" /></button>
        <span class="otw-tool-divider"></span>
        <button type="button" aria-label="切换演示文件面板" :aria-pressed="showFiles" @click="showFiles = !showFiles"><WorkspaceIcon name="folder" /></button>
      </aside>
      <aside v-if="showFiles" class="otw-device-files" data-region="device-files" aria-label="演示设备文件">
        <div class="otw-side-title"><WorkspaceIcon name="folder" /><strong>文件</strong><button type="button" aria-label="关闭演示文件面板" @click="showFiles = false"><StoryIcon name="close" /></button></div><div class="otw-files-path">↑ &nbsp; /sdcard</div><div class="otw-files-storage">内部存储</div><div v-for="folder in ['DCIM', 'Pictures', 'Download', 'Movies']" :key="folder" class="otw-device-folder"><WorkspaceIcon name="folder" />{{ folder }}</div><div class="otw-side-bottom">4 个演示文件夹 · 只读</div>
      </aside>
    </div>
  </div>
</template>
