<script setup>
import { computed, ref } from 'vue';
import DemoShell from './DemoShell.vue';
const { demo }=defineProps({demo:{type:Object,required:true}});
const ready=ref(false), error=ref(''), layer=ref(true), layout=ref('三联布局'), uploaded=ref(false), query=ref('猫'), background=ref('白色'), rect=ref({x:90,y:55,w:220,h:130}), nodeCount=ref(1), selectedTool=ref('矩形'), color=ref('#5b8cff');
const memes=ref([]), templates=['三联布局','左右对照','四宫格'];
const label=computed(()=>demo.kind==='crop'?`${rect.value.w} × ${rect.value.h}`:demo.kind==='cutout'?background.value==='透明'?'透明背景':'纯色背景':demo.kind==='portrait'?'一寸 · 8 张':demo.kind==='collage'?layout.value:demo.kind==='upload'?'https://demo.invalid/'+(uploaded.value?'otools.png':''):demo.kind==='cad'?layer.value?'家具层已显示':'家具层已隐藏':demo.kind==='whiteboard'?`${nodeCount.value} 个图形`:demo.kind==='mindmap'?`${nodeCount.value} 个节点`:memes.value.length?`找到 ${memes.value.length} 个示例表情`:'等待搜索');
function run(){error.value=''; if(demo.kind==='crop'){rect.value={x:90,y:55,w:640,h:360};ready.value=true;}else if(demo.kind==='cutout'){background.value=background.value==='透明'?'白色':'透明';ready.value=true;}else if(demo.kind==='portrait'){ready.value=true;}else if(demo.kind==='collage'){layout.value=templates[(templates.indexOf(layout.value)+1)%templates.length];ready.value=true;}else if(demo.kind==='upload'){uploaded.value=true;ready.value=true;}else if(demo.kind==='cad'){layer.value=!layer.value;ready.value=true;}else if(demo.kind==='whiteboard'){nodeCount.value++;ready.value=true;}else if(demo.kind==='mindmap'){nodeCount.value++;ready.value=true;}else{if(!query.value.trim()){error.value='请输入搜索关键词';return;}memes.value=[`${query.value} · 开心`,`${query.value} · 震惊`,`${query.value} · 加班`];ready.value=true;}}
</script>
<template>
  <DemoShell :demo="demo">
    <template v-if="demo.kind==='crop'">
      <div class="otd-toolbar"><span>sample-photo.jpg · 1280 × 720</span><button data-action="primary" @click="run">{{ demo.action }}</button></div><section data-region="result" class="otd-result otd-canvas-wrap"><svg viewBox="0 0 400 240" class="otd-canvas"><defs><linearGradient id="cropbg" x2="1" y2="1"><stop stop-color="#293b61"/><stop offset="1" stop-color="#e28d72"/></linearGradient></defs><rect width="400" height="240" fill="url(#cropbg)"/><circle cx="108" cy="110" r="48" fill="#f4c5a9"/><path d="M62 105q45-75 92 0" fill="#3c2831"/><rect :x="ready?30:90" :y="ready?25:55" :width="ready?340:220" :height="ready?190:130" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 4"/><text x="14" y="228" fill="#fff">{{ label }} · 拖拽框选示意</text></svg><p>{{ ready?'已框选示例区域，未读取或导出图片。':'拖动选区预览裁切范围' }}</p></section>
    </template>
    <template v-else-if="demo.kind==='cutout'">
      <div class="otd-toolbar"><span>人物示例 · 前后对照</span><label>背景<select v-model="background" aria-label="演出去背景背景"><option>透明</option><option>白色</option></select></label><button data-action="primary" @click="run">{{ demo.action }}</button></div><section data-region="result" class="otd-result otd-before-after"><div><b>原图</b><div class="otd-portrait-art">◉</div></div><div><b>结果</b><div class="otd-portrait-art" :class="{'is-transparent':background==='透明'}">◉<small>{{ ready ? demo.expected : label }}</small></div></div></section>
    </template>
    <template v-else-if="demo.kind==='portrait'">
      <div class="otd-toolbar"><span>证件照 · 25 × 35 mm</span><select aria-label="证件照背景" v-model="background"><option>蓝色</option><option>白色</option><option>红色</option></select><button data-action="primary" @click="run">{{ demo.action }}</button></div><section data-region="result" class="otd-result"><div class="otd-id-sheet"><div v-for="i in 8" :key="i" class="otd-id-photo" :style="{background:background==='蓝色'?'#8cbbe8':background==='红色'?'#df8585':'#fff'}">◉</div></div><p>{{ ready?label:'预览一寸排版，不生成真实照片或文件。' }}</p></section>
    </template>
    <template v-else-if="demo.kind==='collage'">
      <div class="otd-toolbar"><b>模板</b><button v-for="t in templates" :key="t" @click="layout=t" :class="{'is-selected':layout===t}">{{ t }}</button><button data-action="primary" @click="run">{{ demo.action }}</button></div><section data-region="result" class="otd-result"><div class="otd-collage" :class="layout.replace('布局','')"><div v-for="i in layout==='四宫格'?4:layout==='左右对照'?2:3" :key="i">图 {{ i }}</div></div><p>{{ demo.expected }} · 当前：{{ label }} · 素材均为色块示意</p></section>
    </template>
    <template v-else-if="demo.kind==='upload'">
      <div class="otd-dropzone" data-action="primary" @click="run"><span>⇧</span><b>点击模拟选择图片</b><small>不打开文件选择器 · 不上传到网络</small></div><section data-region="result" class="otd-result"><b>{{ uploaded?'模拟上传完成':'等待图片' }}</b><code v-if="uploaded">{{ label }}</code><p>{{ uploaded?'返回固定演示 URL，可复制但不会发起请求。':'支持 PNG / JPEG · 示例限制 10 MB' }}</p></section>
    </template>
    <template v-else-if="demo.kind==='cad'">
      <div class="otd-toolbar"><b>图层</b><button data-action="primary" @click="run">{{ demo.action }}</button><span>深色 CAD 视图 · 仅矢量示意</span></div><section data-region="result" class="otd-result"><svg class="otd-blueprint" viewBox="0 0 500 240"><path d="M40 190V55h180v135zm180-100h220v100H220zM80 55V25h90v30M260 90v100M340 90v100" fill="none" stroke="#62a6ff" stroke-width="3"/><g v-if="layer" fill="#ffc86b"><circle cx="100" cy="130" r="22"/><circle cx="155" cy="130" r="22"/><rect x="270" y="112" width="80" height="35" rx="5"/></g></svg><p>{{ label }} · 层开关不影响本机 CAD 文件。</p></section>
    </template>
    <template v-else-if="demo.kind==='whiteboard'">
      <div class="otd-toolbar"><button v-for="tool in ['选择','矩形','箭头','文字']" :key="tool" :class="{'is-selected':selectedTool===tool}" @click="selectedTool=tool">{{ tool }}</button><button data-action="primary" @click="run">{{ demo.action }}</button></div><section data-region="result" class="otd-result"><svg class="otd-board" viewBox="0 0 500 240"><path d="M0 40h500M0 80h500M0 120h500M0 160h500M0 200h500M100 0v240M200 0v240M300 0v240M400 0v240" stroke="#33415c"/><rect x="90" y="60" width="130" height="70" fill="none" stroke="#8dafff" stroke-width="3"/><rect v-if="nodeCount>1" x="280" y="130" width="130" height="60" fill="#3c5a92" stroke="#b7d0ff" stroke-width="3"/><text x="102" y="100" fill="#dce8ff">{{ selectedTool }}</text></svg><p>{{ nodeCount > 1 ? demo.expected : label }} · 点击主按钮添加示例图形。</p></section>
    </template>
    <template v-else-if="demo.kind==='mindmap'">
      <div class="otd-toolbar"><span>我的工作流</span><button data-action="primary" @click="run">{{ demo.action }}</button></div><section data-region="result" class="otd-result"><div class="otd-mindmap"><div class="root">OTools</div><div class="branch">Panel</div><div class="branch">任务堆叠</div><div v-if="nodeCount>1" class="branch new">新想法</div></div><p>{{ label }} · 节点添加到当前示例图。</p></section>
    </template>
    <template v-else>
      <div class="otd-toolbar"><input v-model="query" aria-label="示例表情搜索" placeholder="搜索表情" /><button data-action="primary" @click="run">{{ demo.action }}</button></div><section data-region="result" class="otd-result"><div class="otd-meme-grid"><article v-for="meme in memes" :key="meme"><div class="otd-meme-face">◕‿◕</div><b>{{ meme }}</b></article></div><p>{{ label }} · 结果为预置关键词卡片，不联网搜索。</p></section>
    </template>
    <p v-if="error" role="alert" class="otd-error">{{ error }}</p>
  </DemoShell>
</template>
