<script setup>
defineProps({ demo: { type: Object, required: true } });
</script>
<template>
  <section class="otd-shell" :data-workspace="demo.id" :data-demo-kind="demo.kind">
    <aside class="otd-rail" :aria-label="demo.label + '导航预览'">
      <strong class="otd-rail-brand">{{ demo.label }}</strong>
      <span v-for="(label, i) in demo.navigation" :key="label" :class="{ 'is-selected': !i }">{{ label }}</span>
      <small>界面导航预览</small>
    </aside>
    <div class="otd-main">
      <header class="otd-top"><strong>{{ demo.label }}</strong><span class="otd-demo-badge">网页演示</span></header>
      <div class="otd-body"><slot /></div>
      <footer class="otd-footer">仅在网页中模拟 · 不连接真实服务、不读写本机文件</footer>
    </div>
  </section>
</template>
