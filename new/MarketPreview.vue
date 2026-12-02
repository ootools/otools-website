<script setup>
import { withBase } from 'vitepress';
import StoryIcon from './StoryIcon.vue';

defineProps({ step: { type: Number, default: 0 }, interactive: Boolean });
const emit = defineEmits(['select']);
const listings = [
  { name: 'PDFCraft', icon: 'otools-pdfcraft', category: '办公效率', note: 'PDF 阅读、标注与转换' },
  { name: 'FilmCraft', icon: 'otools-filmcraft', category: '影音创作', note: '分镜、素材与漫剧工作台' },
  { name: '终端', icon: 'otools-term', category: '开发工具', note: '终端与 SSH 会话管理' },
  { name: 'Video Studio', icon: 'otools-video', category: '影音创作', note: '剪辑、字幕与转码' },
  { name: '章鱼Git', icon: 'otools-git', category: '开发工具', note: '分支、提交与变更对照' },
  { name: '鲨鱼数据库', icon: 'otools-dbm', category: '开发工具', note: '多库连接与 SQL 查询' },
];
const iconUrl = (key) => withBase(`/plugin-logos/${key}.svg`);
</script>

<template>
  <div class="otx-market-ui">
    <div class="otx-market-side">
      <div class="otx-market-brand"><StoryIcon name="store" /><strong>插件市场</strong></div>
      <div class="otx-market-side-heading">插件目录</div>
      <span :class="{ 'is-selected': step < 2 }">全部插件</span>
      <span>官方插件</span>
      <span>社区插件</span>
      <span :class="{ 'is-selected': step === 2 }">已安装</span>
    </div>
    <div class="otx-market-content">
      <div class="otx-market-toolbar">
        <strong>{{ step === 2 ? '已安装' : '全部插件' }}</strong>
        <span class="otx-market-search"><StoryIcon name="search" /> 搜索插件</span>
        <span class="otx-market-view"><StoryIcon name="grid" /> 卡片</span>
      </div>
      <div class="otx-market-grid">
        <div v-for="(listing, index) in listings" :key="listing.name" class="otx-market-item" :class="{ 'is-featured': index === 0 && step !== 0 }">
          <div class="otx-market-item-name">
            <img :src="iconUrl(listing.icon)" alt="" width="34" height="34" loading="lazy" />
            <div><strong>{{ listing.name }}</strong><small>{{ listing.category }}</small></div>
          </div>
          <p>{{ listing.note }}</p>
          <button v-if="index === 0 && interactive && step !== 2" type="button" class="otx-market-get" @click="emit('select', step + 1)">{{ step === 1 ? '安装' : '查看详情' }}</button>
          <span v-else class="otx-market-get" :class="{ 'is-installed': step === 2 && index === 0 }">{{ step === 2 && index === 0 ? '已安装' : '详情' }}</span>
        </div>
      </div>
    </div>
    <Transition name="otx-popup">
      <div v-if="step === 1" class="otx-market-detail">
        <img :src="iconUrl(listings[0].icon)" alt="" width="39" height="39" />
        <strong>PDFCraft</strong>
        <p>PDF 阅读、标注与转换</p>
        <button v-if="interactive" type="button" class="otx-market-get" @click="emit('select', 2)">安装插件</button>
        <span v-else class="otx-market-get">安装插件</span>
      </div>
    </Transition>
    <Transition name="otx-popup">
      <div v-if="step === 2" class="otx-market-toast"><StoryIcon name="check" /> PDFCraft 已安装<span>网页演示</span></div>
    </Transition>
  </div>
</template>
