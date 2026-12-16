<script setup>
import { computed, ref } from 'vue';
import DemoShell from './DemoShell.vue';
import { toneStyle } from './tones.mjs';

const { demo } = defineProps({ demo: { type: Object, required: true } });
const style = toneStyle(demo);
const error = ref('');
const ready = ref(false);

// Crop
const rect = ref({ w: 220, h: 130 });
const cropRun = () => { rect.value = { w: 640, h: 360 }; ready.value = true; };

// Cutout
const background = ref('白色');
const cutoutRun = () => { background.value = background.value === '透明' ? '白色' : '透明'; ready.value = true; };

// ID photo
const photoColor = ref('蓝色');
const portraitRun = () => { ready.value = true; };

// Collage
const templates = ['左右对照', '三联布局', '四宫格'];
const layout = ref('左右对照');
const collageRun = () => { layout.value = templates[(templates.indexOf(layout.value) + 1) % templates.length]; ready.value = true; };

// CAD
const layer = ref(true);
const cadRun = () => { layer.value = !layer.value; ready.value = true; };

// Whiteboard
const nodeCount = ref(1);
const tool = ref('矩形');
const whiteboardRun = () => { nodeCount.value += 1; ready.value = true; };

// Mindmap
const nodes = ref(['Panel', '任务堆叠']);
const mindmapRun = () => { nodes.value = [...nodes.value, '新想法']; ready.value = true; };

// Meme
const query = ref('猫');
const memes = ref([]);
const memeRun = () => {
  if (!query.value.trim()) { error.value = '请输入搜索关键词'; return; }
  memes.value = [`${query.value} · 开心`, `${query.value} · 震惊`, `${query.value} · 加班`];
  ready.value = true;
};

const run = () => ({ crop: cropRun, cutout: cutoutRun, portrait: portraitRun, collage: collageRun, cad: cadRun, whiteboard: whiteboardRun, mindmap: mindmapRun }[demo.kind] ?? memeRun)();
const collageCells = computed(() => layout.value === '四宫格' ? 4 : layout.value === '左右对照' ? 2 : 3);
</script>

<template>
  <DemoShell :demo="demo">
    <div class="otr-app" :style="style">
      <!-- Screenshot / crop editor -->
      <template v-if="demo.kind === 'crop'">
        <header class="otr-topbar"><div class="otr-brand"><span class="otr-brand-mark">✂</span><span>截图<small>CropStudio</small></span></div><div class="otr-seg"><button type="button" class="is-on">框选截图</button><button type="button">全屏</button><button type="button">窗口</button></div><span class="otr-spacer"></span><button type="button" data-action="primary" @click="cropRun">{{ demo.action }}</button></header>
        <div class="otr-subbar"><span class="otr-muted">sample-photo.jpg · 1280 × 720</span><span class="otr-tag">延迟 0 s</span><span class="otr-tag">复制到剪贴板</span><span class="otr-spacer"></span><span class="otr-muted">拖拽选区示意</span></div>
        <div class="otr-body">
          <div class="otr-main" data-region="result">
            <div class="otr-canvas-stage">
              <svg viewBox="0 0 400 240" style="width:100%;max-width:600px;border:1px solid var(--otr-line);border-radius:6px"><defs><linearGradient id="cropbg" x2="1" y2="1"><stop stop-color="#293b61" /><stop offset="1" stop-color="#e28d72" /></linearGradient></defs><rect width="400" height="240" fill="url(#cropbg)" /><circle cx="310" cy="62" r="24" fill="#f8d9a0" /><path d="M0 190 120 100l80 60 90-80 110 90v70H0z" fill="#1e2b45" /><rect :x="ready ? 30 : 120" :y="ready ? 25 : 75" :width="ready ? 340 : 220" :height="ready ? 190 : 130" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 4" /><text x="14" y="228" fill="#fff">{{ rect.w }} × {{ rect.h }}</text></svg>
            </div>
            <div class="otr-statusbar"><span>{{ ready ? '已框选示例区域，未读取或导出图片' : '拖动选区预览裁切范围' }}</span><span class="otr-spacer"></span><span class="otr-tag">{{ rect.w }} × {{ rect.h }}</span></div>
          </div>
          <aside class="otr-rail"><div class="otr-card-head"><strong>历史截图</strong></div><div v-for="i in 3" :key="i" class="otr-card" style="padding:5px;margin-bottom:6px"><div style="height:32px;background:linear-gradient(135deg,#293b61,#e28d72);border-radius:3px"></div><div class="otr-muted">{{ 640 - i * 40 }} × {{ 360 - i * 20 }}</div></div></aside>
        </div>
      </template>

      <!-- Cutout -->
      <template v-else-if="demo.kind === 'cutout'">
        <header class="otr-topbar"><div class="otr-brand"><span class="otr-brand-mark">✧</span><span>抠图<small>Cutout Studio</small></span></div><span class="otr-spacer"></span><span class="otr-tag">本地示例 · 不上传图片</span><button type="button" data-action="primary" @click="cutoutRun">{{ demo.action }}</button></header>
        <div class="otr-body">
          <aside class="otr-rail otr-rail-wide"><div class="otr-card"><div class="otr-card-title">导入图片</div><div class="otr-dropzone" style="display:grid;place-items:center;min-height:70px;margin-top:7px;border:1px dashed var(--otr-line);border-radius:6px">⇧ 点击模拟选择图片</div></div><div class="otr-card" style="margin-top:8px"><div class="otr-card-title">信息</div><div class="otr-muted">人像素材 · 1024 × 1024</div><div class="otr-muted">背景：{{ background }}</div></div></aside>
          <div class="otr-main"><div class="otr-subbar"><strong>前后对照</strong><span class="otr-spacer"></span><label>背景 <select v-model="background" class="otr-field" aria-label="演出去背景背景"><option>白色</option><option>透明</option></select></label></div>
            <div class="otr-split otr-scroll" data-region="result"><div class="otr-card"><div class="otr-card-head"><strong>原图</strong></div><div style="display:grid;place-items:center;min-height:160px;border-radius:6px;background:linear-gradient(160deg,#66758a,#d18b70);font-size:3em;color:#f7d3bc">◉</div></div><div class="otr-card"><div class="otr-card-head"><strong>结果</strong><span class="otr-tag">{{ ready ? demo.expected : background }}</span></div><div :class="background === '透明' ? 'otr-checker' : ''" style="display:grid;place-items:center;min-height:160px;border-radius:6px;background-color:#e9edf4;font-size:3em;color:#f7d3bc">◉</div></div></div>
            <div class="otr-statusbar"><span>{{ ready ? '示例去背景已完成 · 不生成图片文件' : '点击「演示去背景」查看示例结果' }}</span></div>
          </div>
        </div>
      </template>

      <!-- ID photo -->
      <template v-else-if="demo.kind === 'portrait'">
        <header class="otr-topbar"><div class="otr-brand"><span class="otr-brand-mark">◉</span><span>水母证件照<small>ID Photo Studio</small></span></div><span class="otr-spacer"></span><span class="otr-tag">一寸 · 25 × 35 mm</span><button type="button" data-action="primary" @click="portraitRun">{{ demo.action }}</button></header>
        <div class="otr-body">
          <aside class="otr-rail otr-rail-wide"><div class="otr-card"><div class="otr-card-title">证件照设置</div><div class="otr-muted" style="margin-top:7px">尺寸：一寸</div><div class="otr-muted">背景</div><div class="otr-bar" style="margin-top:5px"><button v-for="c in ['蓝色','白色','红色']" :key="c" type="button" class="otr-btn-sm" :class="{ 'otr-btn-primary': photoColor === c }" @click="photoColor = c">{{ c }}</button></div><div class="otr-muted" style="margin-top:9px">排版：8 张 / 页</div></div></aside>
          <div class="otr-main"><div class="otr-subbar"><strong>排版预览</strong><span class="otr-spacer"></span><span class="otr-tag">{{ ready ? demo.expected : '尚未排版' }}</span></div>
            <div class="otr-scroll" data-region="result"><div class="otr-paper" style="background:#fff;display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:18px"><div v-for="i in 8" :key="i" style="aspect-ratio:5/7;display:grid;place-items:center;border:1px solid #d8dee8;background:#fff;font-size:1.4em;color:#f7d3bc" :style="{ backgroundColor: photoColor === '蓝色' ? '#8cbbe8' : photoColor === '红色' ? '#df8585' : '#fff' }">◉</div></div><p class="otr-muted">{{ ready ? '一寸 · 8 张 · 网页排版预览，不生成真实照片' : '点击「生成演示排版」查看一页证件照。' }}</p></div>
          </div>
        </div>
      </template>

      <!-- Collage -->
      <template v-else-if="demo.kind === 'collage'">
        <header class="otr-topbar"><div class="otr-brand"><span class="otr-brand-mark">▦</span><span>蓝鲸拼图<small>Collage Studio</small></span></div><span class="otr-tag">{{ layout }}</span><span class="otr-tag">1920 × 1080</span><span class="otr-spacer"></span><button type="button" data-action="primary" @click="collageRun">{{ demo.action }}</button></header>
        <div class="otr-body">
          <aside class="otr-rail"><div class="otr-card-head"><strong>模板</strong></div><button v-for="t in templates" :key="t" type="button" class="otr-list-row" :class="{ 'is-selected': layout === t }" @click="layout = t">{{ t }}</button></aside>
          <div class="otr-main"><div class="otr-subbar"><strong>画布</strong><span class="otr-spacer"></span><span class="otr-muted">素材均为色块示意</span></div>
            <div class="otr-canvas-stage" data-region="result"><div style="display:grid;place-items:center;gap:8px;width:100%"><span class="otr-tag">{{ layout }}</span><div :class="'otr-collage-' + layout.replace('布局','')" style="display:grid;gap:6px;width:min(100%,560px);height:min(100%,280px)"><div v-for="i in collageCells" :key="i" style="display:grid;place-items:center;border:1px solid #ffffff44;border-radius:4px;background:linear-gradient(135deg,#6fa8dc,#e0a07a);color:#fff">图 {{ i }}</div></div></div></div>
            <div class="otr-statusbar"><span>{{ ready ? demo.expected + ' · 当前：' + layout : '当前：' + layout }}</span></div>
          </div>
          <aside class="otr-rail"><div class="otr-card-head"><strong>属性</strong></div><div class="otr-card"><div class="otr-muted">间距 6 px</div><div class="otr-muted">圆角 4 px</div><div class="otr-muted">比例 16:9</div></div></aside>
        </div>
      </template>

      <!-- CAD viewer -->
      <template v-else-if="demo.kind === 'cad'">
        <header class="otr-topbar"><div class="otr-brand"><span class="otr-brand-mark">C</span><span>CAD 查看器<small>floor-plan.dxf</small></span></div><span class="otr-spacer"></span><button type="button" data-action="primary" @click="cadRun">{{ demo.action }}</button></header>
        <div class="otr-body">
          <div style="width:34px;flex:none;border-right:1px solid var(--otr-line);display:grid;align-content:start;gap:6px;padding:7px;text-align:center"><span>⌖</span><span>▣</span><span>⌁</span><span>◱</span></div>
          <aside class="otr-rail otr-rail-wide"><div class="otr-tabs"><button type="button" class="is-on">图层</button><button type="button">布局</button><button type="button">图纸信息</button></div><div class="otr-list" style="margin-top:8px"><button type="button" class="otr-list-row is-selected">◉ 墙体</button><button type="button" class="otr-list-row">◉ 门窗</button><button type="button" class="otr-list-row" :class="{ 'otr-muted': !layer }" @click="layer = !layer">{{ layer ? '◉' : '○' }} 家具层</button><button type="button" class="otr-list-row">◉ 标注</button></div></aside>
          <div class="otr-main"><div class="otr-canvas-stage" data-region="result" style="background:#0d1117"><svg viewBox="0 0 500 240" style="width:100%"><path d="M40 190V55h180v135zm180-100h220v100H220zM80 55V25h90v30M260 90v100M340 90v100" fill="none" stroke="#62a6ff" stroke-width="2" /><g v-if="layer" fill="#ffc86b"><circle cx="100" cy="130" r="18" /><circle cx="155" cy="130" r="18" /><rect x="270" y="112" width="80" height="35" rx="5" /></g><text x="40" y="220" fill="#8ba4c4" font-size="11">{{ layer ? '家具层已显示' : '家具层已隐藏' }} · 矢量示意</text></svg></div><div class="otr-statusbar"><span>{{ layer ? '家具层已显示' : '家具层已隐藏' }}</span><span class="otr-spacer"></span><span>深色 CAD 视图 · 仅矢量示意</span></div></div>
        </div>
      </template>

      <!-- Excalidraw whiteboard -->
      <template v-else-if="demo.kind === 'whiteboard'">
        <header class="otr-topbar"><div class="otr-brand"><span class="otr-brand-mark">✎</span><span>Excalidraw</span></div><div class="otr-seg"><button v-for="t in ['选择','矩形','箭头','文字']" :key="t" type="button" :class="{ 'is-on': tool === t }" @click="tool = t">{{ t }}</button></div><span class="otr-spacer"></span><button type="button" data-action="primary" @click="whiteboardRun">{{ demo.action }}</button></header>
        <div class="otr-body"><aside class="otr-rail"><div class="otr-card-title">属性</div><div class="otr-muted" style="margin-top:7px">描边 #1e1e2c</div><div class="otr-muted">背景透明</div><div class="otr-muted">线宽 2</div></aside>
          <div class="otr-main"><div class="otr-canvas-stage" data-region="result" style="background-image:radial-gradient(#d8d8e4 1px,transparent 1px);background-size:18px 18px"><svg viewBox="0 0 500 240" style="width:100%"><path d="M90 60h140v70H90z" fill="none" stroke="#6965db" stroke-width="3" /><rect v-if="nodeCount > 1" x="280" y="120" width="140" height="70" rx="3" fill="#e7e6ff" stroke="#6965db" stroke-width="3" /><text x="96" y="100" fill="#1e1e2c" font-size="14">{{ tool }}</text><text x="284" y="158" fill="#1e1e2c" font-size="12">{{ ready ? '新矩形' : '' }}</text></svg></div><div class="otr-statusbar"><span>{{ ready ? '新矩形 · 添加到当前白板' : '点击「添加演示矩形」插入示例图形' }}</span><span class="otr-spacer"></span><span>100%　−　＋</span></div></div></div>
      </template>

      <!-- Mind map -->
      <template v-else-if="demo.kind === 'mindmap'">
        <header class="otr-topbar"><div class="otr-brand"><span class="otr-brand-mark">⌘</span><span>思维导图</span></div><div class="otr-seg"><button v-for="t in ['大纲','主题','样式']" :key="t" type="button">{{ t }}</button></div><span class="otr-spacer"></span><button type="button" data-action="primary" @click="mindmapRun">{{ demo.action }}</button></header>
        <div class="otr-body"><div class="otr-main"><div class="otr-canvas-stage" data-region="result"><div style="display:flex;align-items:center;gap:26px;flex-wrap:wrap;justify-content:center"><div style="padding:10px 18px;border-radius:8px;color:#fff;background:#4f46e5">OTools</div><div v-for="node in nodes" :key="node" style="padding:9px 14px;border:1px solid #b8c4e0;border-radius:8px;background:#fff;color:#1f2937">{{ node }}</div></div></div><div class="otr-statusbar"><span>{{ ready ? '新想法 · 已插入当前示例图' : '我的工作流 · 点击插入演示子节点' }}</span></div></div><aside class="otr-rail"><div class="otr-card-title">大纲</div><div class="otr-list" style="margin-top:8px"><button v-for="node in ['OTools', ...nodes]" :key="node" type="button" class="otr-list-row">{{ node }}</button></div></aside></div>
      </template>

      <!-- Facepack -->
      <template v-else>
        <header class="otr-topbar"><div class="otr-brand"><span class="otr-brand-mark">☺</span><span>Facepack 表情包<small>表情包工作台</small></span></div><span class="otr-spacer"></span><button type="button">上传底图</button><button type="button" data-action="primary" @click="memeRun">{{ demo.action }}</button></header>
        <div class="otr-body">
          <aside class="otr-rail otr-rail-wide"><div class="otr-card-title">表情搜索</div><input v-model="query" class="otr-field" aria-label="示例表情搜索" placeholder="搜索表情" style="width:100%;margin-top:8px" /><button type="button" class="otr-btn-primary" style="margin-top:8px;width:100%" @click="memeRun">搜索</button><div class="otr-muted" style="margin-top:10px">本地固定关键词，不联网。</div></aside>
          <div class="otr-main"><div class="otr-subbar"><strong>表情工作台</strong><span class="otr-spacer"></span><span class="otr-tag">{{ ready ? demo.expected : '空白制作' }}</span></div><div class="otr-scroll" data-region="result"><div class="otr-subbar"><strong>{{ ready ? '找到 3 个' : '搜索结果' }}</strong><span class="otr-spacer"></span><span class="otr-muted">{{ ready ? '示例素材，不生成表情包文件' : '输入关键词后显示示例素材' }}</span></div><div v-if="!memes.length" class="otr-empty"><div class="otr-empty-mark">☺</div><p>输入关键词，搜索示例表情</p></div><div v-else class="otr-grid otr-cols-3"><div v-for="meme in memes" :key="meme" class="otr-card" style="text-align:center"><div style="font-size:1.8em;background:#f1c875;border-radius:6px;padding:12px">◕‿◕</div><b>{{ meme }}</b></div></div></div></div>
          <aside class="otr-rail"><div class="otr-card-title">结果</div><div class="otr-muted" style="margin-top:7px">{{ ready ? demo.expected : '等待搜索' }}</div><div class="otr-muted">GIF 快编</div></aside>
        </div>
      </template>
      <p v-if="error" role="alert" class="otr-error" style="margin:0 9px 7px">{{ error }}</p>
    </div>
  </DemoShell>
</template>
