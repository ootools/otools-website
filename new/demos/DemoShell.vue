<script setup>
defineProps({ demo: { type: Object, required: true } });
</script>
<template>
  <section class="otd-shell otd-real" :data-workspace="demo.id" :data-demo-kind="demo.kind">
    <div class="otd-app"><slot /></div>
    <footer class="otd-real-foot"><span>仅在网页中模拟 · 不连接真实服务、不读写本机文件</span><span class="otd-demo-badge">网页演示</span></footer>
  </section>
</template>
