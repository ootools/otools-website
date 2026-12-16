<script setup>
import { ref } from 'vue';
import DemoShell from './DemoShell.vue';
import { toneStyle } from './tones.mjs';

const { demo } = defineProps({ demo: { type: Object, required: true } });
const style = toneStyle(demo);
const error = ref('');

// Seal studio
const shape = ref('圆形');
const title = ref('OTools');
const subtitle = ref('示例印章');
const color = ref('#c0392b');
const sealReady = ref(false);
const sealRun = () => { if (!title.value.trim()) { error.value = '请输入印章标题'; return; } sealReady.value = true; };

// Merit
const merit = ref(0);
const meritRun = () => { merit.value += 1; };

// Requests wall
const support = ref(12);
const requestRun = () => { support.value += 1; };

// Toolbox
const input = ref('{"name":"OTools","items":[1,2]}');
const output = ref('');
const toolboxRun = () => {
  error.value = '';
  try { const parsed = JSON.parse(input.value); output.value = JSON.stringify(parsed, null, 2) + '\n\n格式化完成'; }
  catch { error.value = '请输入有效 JSON，例如 {"name":"OTools"}'; }
};

const run = () => ({ seal: sealRun, merit: meritRun, requests: requestRun }[demo.kind] ?? toolboxRun)();
</script>

<template>
  <DemoShell :demo="demo">
    <div class="otr-app" :style="style">
      <!-- Seal studio -->
      <template v-if="demo.kind === 'seal'">
        <header class="otr-topbar"><div class="otr-brand"><span class="otr-brand-mark">印</span><span>{{ demo.label }}<small>Seal Studio</small></span></div><span class="otr-spacer"></span><span class="otr-tag">亮色画布</span><button type="button">重置</button><button type="button">导出印章</button></header>
        <div class="otr-body">
          <aside class="otr-rail otr-rail-wide">
            <div class="otr-card"><div class="otr-card-title">印章类型</div><div class="otr-bar" style="margin-top:7px"><button v-for="s in ['圆形','椭圆','方形']" :key="s" type="button" class="otr-btn-sm" :class="{ 'otr-btn-primary': shape === s }" @click="shape = s">{{ s }}</button></div></div>
            <div class="otr-card" style="margin-top:8px"><div class="otr-card-title">文字</div><label class="otr-field" style="display:block;margin-top:7px">主标题<input v-model="title" class="otr-field" aria-label="印章标题" style="width:100%;margin-top:4px" /></label><label class="otr-field" style="display:block;margin-top:7px">副标题<input v-model="subtitle" class="otr-field" aria-label="印章副标题" style="width:100%;margin-top:4px" /></label></div>
            <div class="otr-card" style="margin-top:8px"><div class="otr-card-title">颜色</div><input v-model="color" type="color" aria-label="印章颜色" style="margin-top:7px;width:100%;height:28px" /></div>
          </aside>
          <div class="otr-main"><div class="otr-subbar"><strong>画布</strong><span class="otr-spacer"></span><button type="button" data-action="primary" @click="sealRun">{{ demo.action }}</button></div>
            <div class="otr-scroll otr-checker" data-region="result" style="display:grid;place-items:center"><div style="display:grid;place-items:center;width:140px;aspect-ratio:1;border:4px solid currentColor;border-radius:50%;text-align:center" :class="{ 'is-square': shape === '方形' }" :style="{ color, borderRadius: shape === '方形' ? '8px' : '50%' }"><b>{{ title }}</b><small>{{ subtitle }}</small></div><p class="otr-muted">{{ sealReady ? '印章预览 · 不生成图片文件' : '预览示例印章，不生成图片文件。' }}</p></div>
          </div>
        </div>
      </template>

      <!-- Merit / woodfish -->
      <template v-else-if="demo.kind === 'merit'">
        <div class="otr-scroll" data-region="result">
          <div class="otr-card"><div class="otr-bar"><span class="otr-brand-mark">◎</span><h2 class="otr-title">{{ demo.label }}</h2><span class="otr-spacer"></span><span class="otr-tag">网页示例</span></div><p class="otr-subtitle">轻敲木鱼，积累今日功德。此演示只改变网页状态。</p><div class="otr-metrics" style="margin-top:9px"><div class="otr-metric"><small>累计功德</small><b>{{ merit }}</b></div><div class="otr-metric"><small>今日祈福</small><b>{{ merit ? 1 : 0 }}</b></div><div class="otr-metric"><small>木鱼</small><b>1</b></div></div></div>
          <div class="otr-card" style="margin-top:9px;text-align:center;min-height:180px"><div style="display:grid;place-items:center;width:96px;aspect-ratio:1;margin:12px auto;border:6px solid #9d6c40;border-radius:50%;background:radial-gradient(circle,#c99052,#6a412b);color:#f9d4a0;font-weight:700;cursor:pointer;font-size:1.4em" @click="meritRun">木鱼</div><button type="button" data-action="primary" @click="meritRun">{{ demo.action }}</button><p class="otr-muted">{{ merit ? '累计 ' + merit : '点击木鱼或主按钮，累计网页示例功德。' }}</p></div>
        </div>
      </template>

      <!-- Requests wall -->
      <template v-else-if="demo.kind === 'requests'">
        <div class="otr-scroll" data-region="result"><div class="otr-card"><div class="eyebrow otr-accent">REQUEST WALL</div><h2 class="otr-title" style="font-size:1.5em">需求墙</h2><div class="otr-bar" style="margin-top:9px"><span class="otr-tag">需求总数 12</span><span class="otr-tag">累计 +1 {{ support }}</span><span class="otr-tag">#otools-demo</span></div></div>
          <div class="otr-card" style="margin-top:9px"><div class="otr-card-head"><div><b>希望增加网页端快捷键提示</b><div class="otr-muted">体验建议 · 本地示例</div></div><strong class="otr-accent">+{{ support }}</strong></div><p class="otr-muted">使用 Cmd K 快速打开工具面板，减少点击路径。</p><button type="button" data-action="primary" @click="requestRun">{{ demo.action }}</button></div>
          <div class="otr-card" style="margin-top:8px"><div class="otr-card-head"><b>希望支持更多主题色</b><span class="otr-tag">优化 · 9 人支持</span></div></div>
        </div>
      </template>

      <!-- Starfish toolbox -->
      <template v-else>
        <header class="otr-topbar"><div class="otr-brand"><span class="otr-brand-mark">★</span><span>{{ demo.label }}<small>Developer Toolbox</small></span></div><span class="otr-spacer"></span><span class="otr-tag">本地示例 · 不联网</span><button type="button" data-action="primary" @click="toolboxRun">{{ demo.action }}</button></header>
        <div class="otr-body"><aside class="otr-rail"><button v-for="item in demo.navigation" :key="item" type="button" class="otr-list-row" :class="{ 'is-selected': item === 'JSON' }">{{ item }}</button></aside>
          <div class="otr-main"><div class="otr-subbar"><strong>JSON 格式化</strong><span class="otr-spacer"></span><span class="otr-muted">解析仅发生在浏览器内，不执行输入内容</span></div>
            <div class="otr-scroll otr-grid" style="grid-template-rows:auto minmax(0,1fr)"><textarea v-model="input" class="otr-code otr-code-dark" aria-label="演示 JSON 输入" rows="7" spellcheck="false"></textarea><pre class="otr-code" data-region="result">{{ output || '格式化结果会显示在这里' }}</pre></div>
          </div>
        </div>
      </template>
      <p v-if="error" role="alert" class="otr-error" style="margin:0 9px 7px">{{ error }}</p>
    </div>
  </DemoShell>
</template>
