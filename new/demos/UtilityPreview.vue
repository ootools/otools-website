<script setup>
import { ref } from 'vue';
import DemoShell from './DemoShell.vue';
const { demo }=defineProps({demo:{type:Object,required:true}});
const input=ref(demo.kind==='requests' ? '暗色模式支持很棒' : '{"name":"OTools","items":[1,2]}'), output=ref(''), count=ref(0), shape=ref('圆形'), title=ref('OTools'), subtitle=ref('示例印章'), color=ref('#72a7ff'), error=ref('');
function run(){error.value='';if(demo.kind==='seal'){if(!title.value.trim()){error.value='请输入印章标题';return;}output.value=`${shape.value} · ${title.value} · ${subtitle.value}`;}else if(demo.kind==='merit'){count.value++;output.value='累计 '+count.value;}else if(demo.kind==='requests'){count.value++;output.value=String(count.value+12);}else{try{const parsed=JSON.parse(input.value);output.value=JSON.stringify(parsed,null,2)+'\n\n格式化完成';}catch{error.value='请输入有效 JSON，例如 {"name":"OTools"}';}}
}
</script>
<template>
  <DemoShell :demo="demo">
    <template v-if="demo.kind==='seal'">
      <div class="otd-form-grid"><label>形状<select v-model="shape" aria-label="印章形状"><option>圆形</option><option>椭圆</option><option>方形</option></select></label><label>主标题<input v-model="title" aria-label="印章标题" /></label><label>副标题<input v-model="subtitle" aria-label="印章副标题" /></label><label>颜色<input v-model="color" type="color" aria-label="印章颜色" /></label></div><button data-action="primary" @click="run">{{ demo.action }}</button><section data-region="result" class="otd-result"><div class="otd-seal" :class="shape==='方形'?'square':''" :style="{borderColor:color,color}"><b>{{ title }}</b><small>{{ subtitle }}</small></div><p>{{ output ? demo.expected + '：' + output : '预览示例印章，不生成图片文件。' }}</p></section>
    </template>
    <template v-else-if="demo.kind==='merit'">
      <section data-region="result" class="otd-result otd-merit"><div class="otd-woodfish" @click="run">木鱼</div><b>功德 {{ count }}</b><button data-action="primary" @click="run">{{ demo.action }}</button><p>{{ output || '点击木鱼或主按钮，累计网页示例功德。' }}</p></section>
    </template>
    <template v-else-if="demo.kind==='requests'">
      <div class="otd-toolbar"><span>需求墙 · #otools-demo</span><button data-action="primary" @click="run">{{ demo.action }}</button></div><section data-region="result" class="otd-result"><article class="otd-request-card"><div><b>希望增加网页端快捷键提示</b><small>体验建议 · 12 人支持</small></div><strong>+{{ output || 12 }}</strong></article><p>点击支持，计数只保留在当前演示实例。</p></section>
    </template>
    <template v-else>
      <div class="otd-toolbar"><select aria-label="工具类型"><option>JSON</option><option>Base64（示意）</option><option>时间戳（示意）</option></select><button data-action="primary" @click="run">{{ demo.action }}</button></div><textarea v-model="input" aria-label="演示 JSON 输入" rows="7" class="otd-code"></textarea><section data-region="result" class="otd-result"><pre class="otd-code">{{ output || '格式化结果会显示在这里' }}</pre></section>
    </template>
    <p v-if="error" role="alert" class="otd-error">{{ error }}</p>
  </DemoShell>
</template>
