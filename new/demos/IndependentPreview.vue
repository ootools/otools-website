<script setup>
import { computed, ref } from 'vue';
import DemoShell from './DemoShell.vue';

const { demo } = defineProps({ demo: { type: Object, required: true } });
const result = ref('等待演示操作');
const query = ref(demo.kind === 'regex' ? 'Panel\n任务堆叠\n插件' : demo.kind === 'qr' ? 'otools://demo' : 'OTools');
const selected = ref(0);
const count = ref(0);
const progress = ref(0);
const playing = ref(false);
const filter = ref('原图');
const cards = ref(['♠ A', '♥ 7', '♦ 3']);
const layers = ref(['背景', '标题', '示例图形']);
const topics = ref(['如何安排一套轻量工作流？', 'Panel 的快捷键分享', '本周桌面工具推荐']);
const shots = ref(['远景 · 黄昏', '中景 · 推门', '近景 · 对话']);
const fileRows = ref(['README.md', 'demo-assets/', 'notes.txt']);
const boardCells = ref(new Set([10, 18]));
const boardMove = computed(() => count.value ? '新落子' : '等待落子');
const waveform = [18, 32, 24, 47, 29, 56, 36, 22, 42, 27, 51, 34, 20, 44, 31, 49, 26, 38, 21, 45];

function run() {
  count.value += 1;
  selected.value = (selected.value + 1) % Math.max(1, demo.navigation.length);
  progress.value = Math.min(100, progress.value + 25);
  if (['audio', 'music', 'player', 'soundcraft'].includes(demo.kind)) playing.value = !playing.value;

  switch (demo.kind) {
    case 'community':
      topics.value = [...topics.value.slice(1), (query.value || 'OTools') + ' 的新主题'];
      result.value = demo.expected + ' · 已打开主题列表';
      break;
    case 'story':
      shots.value = [...shots.value, '特写 · 新镜头 ' + (shots.value.length + 1)];
      result.value = demo.expected + ' · 分镜已生成';
      break;
    case 'boardgame':
      boardCells.value = new Set([...boardCells.value, (count.value * 7) % 36]);
      result.value = demo.expected + ' · ' + boardMove.value;
      break;
    case 'game-card':
      cards.value = [...cards.value.slice(1), '♣ ' + (count.value + 4)];
      result.value = demo.expected + ' · 手牌已更新';
      break;
    case 'timeline':
      result.value = demo.expected + ' · 播放头 ' + progress.value + '%';
      break;
    case 'photo':
      filter.value = filter.value === '原图' ? '暖色电影' : '原图';
      result.value = demo.expected + ' · 当前：' + filter.value;
      break;
    case 'calendar':
      result.value = demo.expected + ' · 示例记录 ' + count.value;
      break;
    case 'audio':
    case 'music':
    case 'player':
    case 'soundcraft':
      result.value = demo.expected + ' · 时间线 ' + String(progress.value).padStart(2, '0') + '%';
      break;
    case 'spreadsheet':
      result.value = demo.expected + ' · 公式 =SUM(B2:B4)';
      break;
    case 'regex':
      result.value = demo.expected + ' · /OTools/gi';
      break;
    case 'qr':
      result.value = demo.expected + ' · 二维码预览已更新';
      break;
    case 'files':
    case 'transfer':
    case 'archive':
      fileRows.value = [...fileRows.value, 'shared-demo.zip'];
      result.value = demo.expected + ' · shared-demo.zip';
      break;
    case 'clipboard':
      result.value = demo.expected + ' · ' + (query.value || 'OTools');
      break;
    case 'color':
      result.value = demo.expected + ' · RGB(110, 155, 255)';
      break;
    case 'annotate':
      result.value = demo.expected + ' · 标注 ' + count.value;
      break;
    case 'release':
      result.value = demo.expected + ' · demo/release';
      break;
    case 'stock':
      result.value = demo.expected + ' · 沪深示例行情已刷新';
      break;
    case 'poem':
      result.value = demo.expected + ' · 李白';
      break;
    case 'dressup':
      result.value = demo.expected + ' · 蓝色披风';
      break;
    case 'model3d':
      result.value = demo.expected + ' · 旋转 30°';
      break;
    default:
      result.value = demo.expected + ' · ' + demo.hint;
  }
}
</script>

<template>
  <DemoShell :demo="demo">
    <div class="otd-toolbar">
      <span class="otd-chip">独立插件 · 本地样本</span>
      <input v-model="query" aria-label="独立插件演示输入" placeholder="输入演示内容…" />
      <button data-action="primary" :data-tour="demo.id === 'otools-concat' ? 'concat-play' : undefined" @click="run">{{ demo.action }}</button>
    </div>

    <section data-region="result" class="otd-result otd-independent-result" :data-kind="demo.kind">
      <template v-if="demo.kind === 'community'">
        <div class="otd-independent-heading"><b>示例社区</b><span>{{ topics.length }} 个主题</span></div>
        <div class="otd-topic-list"><button v-for="(topic, i) in topics" :key="topic" class="otd-list-button" :class="{ 'is-selected': selected === i }" @click="selected = i"><span>{{ topic }}</span><small>{{ i + 3 }} 回复</small></button></div>
      </template>
      <template v-else-if="demo.kind === 'story'">
        <div class="otd-shot-strip"><button v-for="(shot, i) in shots" :key="shot" :class="{ 'is-selected': selected === i }" @click="selected = i">镜头 {{ i + 1 }}</button></div>
        <div class="otd-story-frame"><span>{{ shots[selected % shots.length] }}</span><b>OT</b></div>
      </template>
      <template v-else-if="['timeline', 'audio', 'music', 'player', 'soundcraft'].includes(demo.kind)">
        <div class="otd-media-header"><b>{{ playing ? '▶ 播放中' : 'Ⅱ 已暂停' }}</b><span>demo-track.wav · 00:18</span></div>
        <div class="otd-wave"><i v-for="(height, i) in waveform" :key="i" :style="{ height: height + 'px', opacity: playing && i % 3 === 0 ? 1 : .58 }"></i></div>
        <div class="otd-timeline"><span :style="{ width: progress + '%' }"></span></div>
      </template>
      <template v-else-if="demo.kind === 'photo' || demo.kind === 'compositor' || demo.kind === 'image'">
        <div class="otd-photo-stage"><div class="otd-photo-shape"></div><div class="otd-photo-badge">{{ filter }}</div></div>
        <div class="otd-layer-list"><span v-for="(layer, i) in layers" :key="layer"><b>{{ layer }}</b><small>{{ i === selected % layers.length ? '可编辑' : '可见' }}</small></span></div>
      </template>
      <template v-else-if="demo.kind === 'boardgame' || demo.kind === 'game-card'">
        <div v-if="demo.kind === 'boardgame'" class="otd-game-board"><i v-for="i in 36" :key="i" :class="{ 'is-marked': boardCells.has(i - 1) }"></i></div>
        <div v-else class="otd-card-hand"><span v-for="card in cards" :key="card">{{ card }}</span></div>
      </template>
      <template v-else-if="demo.kind === 'spreadsheet'">
        <table class="otd-mini-table"><tbody><tr><th>项目</th><th>数量</th><th>金额</th></tr><tr><td>演示服务</td><td>4</td><td>¥ 48</td></tr><tr><td>设计资源</td><td>8</td><td>¥ 80</td></tr><tr><td>合计</td><td>12</td><td>¥ 128</td></tr></tbody></table>
      </template>
      <template v-else-if="demo.kind === 'qr'">
        <div class="otd-qr-stage"><div v-for="i in 49" :key="i" :class="{ 'is-dark': (i * 7 + query.length) % 5 < 2 }"></div></div>
      </template>
      <template v-else-if="demo.kind === 'files' || demo.kind === 'transfer' || demo.kind === 'archive'">
        <div class="otd-file-list"><button v-for="file in fileRows" :key="file" class="otd-list-button" @click="selected = fileRows.indexOf(file)"><span>▣ {{ file }}</span><small>{{ file.endsWith('/') ? '文件夹' : '示例文件' }}</small></button></div>
      </template>
      <template v-else-if="demo.kind === 'editor' || demo.kind === 'docs'">
        <div class="otd-editor-lines"><code v-for="(line, i) in ['# OTools Demo', 'Panel 任务堆叠共用一套工作区', '独立插件保持自己的状态']" :key="line"><span>{{ String(i + 1).padStart(2, '0') }}</span>{{ line }}</code></div>
      </template>
      <template v-else-if="demo.kind === 'slides'">
        <div class="otd-slide"><small>SLIDE {{ (selected % 3) + 1 }}</small><h3>把工具放在手边</h3><p>在一个桌面里继续你的工作流。</p></div>
      </template>
      <template v-else-if="demo.kind === 'cad' || demo.kind === 'vector' || demo.kind === 'design' || demo.kind === 'motion'">
        <svg class="otd-independent-canvas" viewBox="0 0 520 220"><path d="M30 180V50h190v130zm190-100h260v100H220z" fill="none" stroke="#77a8ed" stroke-width="3"/><circle cx="125" cy="115" r="34" fill="#e2b677"/><path d="M300 75l115 55-115 55z" fill="#7d6cd5" opacity=".85"/></svg>
      </template>
      <template v-else-if="demo.kind === 'calendar' || demo.kind === 'rates' || demo.kind === 'stock'">
        <div class="otd-stat-grid"><div><small>今日</small><b>{{ demo.kind === 'rates' ? 'USD / CNY' : '2026.12.02' }}</b></div><div><small>示例结果</small><b>{{ demo.expected }}</b></div><div><small>记录</small><b>{{ count + 1 }}</b></div></div>
      </template>
      <template v-else-if="demo.kind === 'device' || demo.kind === 'vm'">
        <div class="otd-device-card"><span class="otd-dot otd-good"></span><div><b>{{ demo.kind === 'vm' ? 'Ubuntu Demo VM' : 'OTools Demo Device' }}</b><small>{{ demo.kind === 'vm' ? '2 vCPU · 2 GB RAM · local sample' : 'USB-C · 1920 × 1080 · sample' }}</small></div><strong>{{ result }}</strong></div>
      </template>
      <template v-else-if="demo.kind === 'space'">
        <div class="otd-space-map"><span style="flex: 5">Projects · 5.2 GB</span><span style="flex: 3">Caches · 3.1 GB</span><span style="flex: 2">Media · 2.0 GB</span><span style="flex: 1">Other</span></div>
        <div class="otd-space-list"><span><b>Projects/OTools</b><small>2.8 GB</small></span><span><b>Library/Caches</b><small>1.6 GB</small></span><span><b>Downloads</b><small>1.2 GB</small></span></div>
      </template>
      <template v-else-if="demo.kind === 'wish'">
        <div class="otd-wish-card"><div class="otd-wish-star">★</div><div><b>完成一次专注练习</b><small>下一颗星 · 还差 1 次</small></div><strong>{{ count }} / 5</strong></div>
        <div class="otd-wish-shelf"><span v-for="i in 5" :key="i" :class="{ 'is-lit': i <= count }">★</span></div>
      </template>
      <template v-else>
        <div class="otd-independent-placeholder">
          <div class="otd-placeholder-icon">{{ demo.kind === 'regex' ? '/.*' : demo.kind === 'color' ? '#6E' : demo.kind === 'calc' ? '∑' : 'OT' }}</div>
          <b>{{ demo.hint }}</b>
          <div class="otd-mock-rows">
            <div v-for="(nav, i) in demo.navigation" :key="nav" class="otd-mock-row">
              <span class="otd-mock-index">{{ String(i + 1).padStart(2, '0') }}</span>
              <b>{{ nav }}</b>
              <small>{{ i === 0 ? demo.expected : '本地示例 · ' + (i + 3) + ' 条记录' }}</small>
            </div>
          </div>
          <small>所有内容都来自固定示例，操作只影响当前插件实例。</small>
        </div>
      </template>
      <p class="otd-independent-status">{{ result }}</p>
    </section>
  </DemoShell>
</template>

<style scoped>
.otd-mock-rows { display: grid; gap: 6px; width: min(560px, 100%); margin: 12px auto 4px; text-align: left; }
.otd-mock-row { display: grid; grid-template-columns: 28px 1fr auto; align-items: center; gap: 10px; padding: 9px 12px; border: 1px solid #ffffff14; border-radius: 7px; background: #ffffff08; }
.otd-mock-row:nth-child(2n) { background: #ffffff04; }
.otd-mock-index { color: var(--otd-accent); font-family: var(--otd-mono); font-size: 11px; }
.otd-mock-row small { color: var(--otd-dim); }
</style>
