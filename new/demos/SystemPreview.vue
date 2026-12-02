<script setup>
import { computed, ref } from 'vue';
import DemoShell from './DemoShell.vue';
const { demo } = defineProps({ demo: { type: Object, required: true } });
const ready=ref(false), cleaned=ref(false), reversed=ref(false), theme=ref('深色'), saved=ref(''), error=ref(''), bookmark=ref('Vue 文档'), query=ref('');
const ports=ref([{port:5173,process:'vite (示例)',active:true},{port:3306,process:'mysql (示例)',active:true},{port:6379,process:'redis (示例)',active:true}]);
const startup=ref([{name:'OTools',enabled:true},{name:'Demo Helper',enabled:true},{name:'Update Agent',enabled:false}]);
const bookmarks=ref([{name:'OTools 文档',url:'docs.otools.test'}]);
const visiblePorts=computed(()=>ports.value.filter(p=>`${p.port} ${p.process}`.includes(query.value)));
function run(){ error.value=''; if(demo.kind==='mac'){reversed.value=!reversed.value;return;} if(demo.kind==='settings'){saved.value=`已保存 · ${theme.value} · 仅当前演示实例`;return;} if(demo.kind==='bookmarks'){if(!bookmark.value.trim()){error.value='书签名称不能为空';return;}bookmarks.value.push({name:bookmark.value.trim(),url:'vue.demo.invalid'});return;} ready.value=true; }
</script>
<template>
  <DemoShell :demo="demo">
    <template v-if="demo.kind==='disk'">
      <div class="otd-toolbar"><code>~/Library/Caches（示例目录）</code><button data-action="primary" @click="run">{{ demo.action }}</button></div>
      <section data-region="result" class="otd-result"><div class="otd-disk-map"><span style="flex:5">应用缓存</span><span style="flex:3">构建产物</span><span style="flex:2">临时文件</span></div><h3>{{ ready ? '缓存扫描完成' : '目录使用情况' }}</h3><p>{{ cleaned ? '示例缓存已清理 · 释放 1.8 GB（模拟）' : ready ? '可清理 1.8 GB · 共 342 个示例文件' : '尚未扫描 · 不读取本机目录' }}</p><button v-if="ready" :disabled="cleaned" data-action="clean" @click="cleaned=true">{{ cleaned ? '示例已清理' : '清理示例缓存' }}</button></section>
    </template>
    <template v-else-if="demo.kind==='ports'">
      <div class="otd-toolbar"><input v-model="query" aria-label="过滤演示端口" placeholder="端口 / 进程" /><button data-action="primary" @click="run">{{ demo.action }}</button></div><section data-region="result" class="otd-result"><table v-if="ready"><thead><tr><th>端口</th><th>进程</th><th>状态</th><th>操作</th></tr></thead><tbody><tr v-for="row in visiblePorts" :key="row.port"><td>{{ row.port }}</td><td>{{ row.process }}</td><td>{{ row.active?'监听中':'已模拟终止' }}</td><td><button :disabled="!row.active" @click="row.active=false">模拟终止</button></td></tr></tbody></table><p v-if="!ready">尚未扫描 · 不访问系统进程</p><p v-else-if="!visiblePorts.length">没有匹配端口</p></section>
    </template>
    <template v-else-if="demo.kind==='mac'">
      <section data-region="result" class="otd-result"><h3>滚轮与触控板</h3><div class="otd-preference"><div><b>鼠标滚轮方向</b><p>{{ reversed?'已反转 · 模拟自然滚动':'默认方向' }}</p></div><button data-action="primary" role="switch" :aria-checked="reversed" @click="run">{{ reversed?'恢复默认方向':demo.action }}</button></div><div class="otd-mouse">↕<span :style="{transform:reversed?'rotate(180deg)':'none'}">↓</span></div><p>只改变此处的方向示意，不修改 macOS 偏好设置。</p></section>
    </template>
    <template v-else-if="demo.kind==='os'">
      <div class="otd-toolbar"><b>启动项管理</b><button data-action="primary" @click="run">{{ demo.action }}</button></div><section data-region="result" class="otd-result"><h3>{{ ready?'巡检完成 · 3 个示例启动项':'启动项预览' }}</h3><div v-for="item in startup" :key="item.name" class="otd-preference"><span>{{ item.name }}<small>示例应用 · 用户登录时</small></span><button :disabled="!ready" :aria-label="item.name+'启动开关'" role="switch" :aria-checked="item.enabled" @click="item.enabled=!item.enabled">{{ item.enabled?'已启用':'已停用' }}</button></div><p>开关仅作用于网页样本。</p></section>
    </template>
    <template v-else-if="demo.kind==='bookmarks'">
      <div class="otd-toolbar"><input v-model="bookmark" aria-label="演示书签名称" /><button data-action="primary" @click="run">{{ demo.action }}</button></div><section data-region="result" class="otd-result"><div class="otd-bookmarks"><article v-for="(item,i) in bookmarks" :key="i"><span>◇</span><b>{{ item.name }}</b><small>{{ item.url }}（不可跳转）</small><button :aria-label="'移除'+item.name" @click="bookmarks.splice(i,1)">移除书签</button></article></div><p v-if="!bookmarks.length">还没有示例书签</p></section>
    </template>
    <template v-else>
      <div class="otd-toolbar"><b>外观与启动</b><button data-action="primary" @click="run">{{ demo.action }}</button></div><section data-region="result" class="otd-result"><label class="otd-preference">演示外观<select v-model="theme" aria-label="演示外观"><option>深色</option><option>浅色</option><option>跟随系统</option></select></label><div class="otd-theme-sample" :class="{'is-light':theme==='浅色'}"><b>OTools Panel</b><p>搜索插件、指令与工作流</p><div>⌘ K</div></div><p>{{ saved || '设置只影响下方预览，不改变网站或系统主题' }}</p></section>
    </template>
    <p v-if="error" role="alert" class="otd-error">{{ error }}</p>
  </DemoShell>
</template>
