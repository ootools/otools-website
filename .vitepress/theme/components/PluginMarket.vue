<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { withBase } from 'vitepress';
import { useI18n } from '../i18n';
import { pluginLandingKeys, pluginLandingMeta } from '../plugins/registry';

interface PluginCopy {
  badge?: string;
  tagline?: string;
  sub?: string;
  features?: Array<{ title?: string; desc?: string }>;
}

const { t, tm, localeKey } = useI18n();
const query = ref('');
const searchInput = ref<HTMLInputElement | null>(null);

// 唯一数据源与首页插件墙 / features 页保持一致：registry 的 110 个 key
// 与 plugins/*.md 落地页一一对应，新增插件只需注册一次。
const plugins = computed(() =>
  pluginLandingKeys.map((key) => {
    const meta = pluginLandingMeta[key];
    const copy = tm(`pluginLanding.${key}`) as PluginCopy | undefined;
    const tagline = copy?.tagline || meta.name;
    const sub = copy?.sub || '';
    const featureText = (copy?.features ?? [])
      .map((f) => f.title)
      .filter(Boolean)
      .join(' ');

    return {
      key,
      name: meta.name,
      colors: meta.colors,
      tagline,
      sub,
      badge: copy?.badge || '',
      standalone: meta.standalone !== false,
      logo: withBase(`/plugin-logos/${key}.svg`),
      // 卡片跟随当前语言，避免英文站用户点进中文落地页。
      href: withBase(
        localeKey.value === 'root'
          ? `/plugins/${key}`
          : `/${localeKey.value}/plugins/${key}`,
      ),
      // 支持 packid / 展示名 / 标语 / 简介 / 功能名混合检索，中英文都能搜。
      haystack: [key, meta.name, tagline, sub, featureText].join(' ').toLowerCase(),
    };
  }),
);

const filtered = computed(() => {
  const terms = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return plugins.value;
  return plugins.value.filter((p) => terms.every((term) => p.haystack.includes(term)));
});

const countText = computed(() =>
  t('pluginMarket.count')
    .replace('{count}', String(filtered.value.length))
    .replace('{total}', String(plugins.value.length)),
);

const onKeydown = (e: KeyboardEvent) => {
  const target = e.target as HTMLElement | null;
  const typing = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable;
  if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
    e.preventDefault();
    searchInput.value?.focus();
  } else if (e.key === 'Escape' && document.activeElement === searchInput.value) {
    query.value = '';
    searchInput.value?.blur();
  }
};

onMounted(() => window.addEventListener('keydown', onKeydown));
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown));
</script>

<template>
  <section class="market">
    <div class="ot-wrap market-wrap">
      <header class="market-head">
        <span class="ot-eyebrow market-eyebrow">{{ t('pluginMarket.eyebrow') }}</span>
        <h1 class="market-title">{{ t('pluginMarket.title') }}</h1>
        <p class="market-sub">{{ t('pluginMarket.subtitle') }}</p>

        <div class="market-search">
          <svg class="market-search-icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.6-3.6" />
          </svg>
          <input
            ref="searchInput"
            v-model="query"
            type="search"
            :placeholder="t('pluginMarket.searchPlaceholder')"
            :aria-label="t('pluginMarket.searchPlaceholder')"
            autocomplete="off"
          />
          <kbd v-if="!query" class="market-kbd">/</kbd>
          <button v-else class="market-clear" type="button" :aria-label="t('pluginMarket.clear')" @click="query = ''">
            ×
          </button>
        </div>
        <p class="market-count">{{ countText }}</p>
      </header>

      <div v-if="filtered.length" class="market-grid">
        <a
          v-for="p in filtered"
          :key="p.key"
          class="market-card"
          :style="{ '--mc-from': p.colors[0], '--mc-to': p.colors[1] }"
          :href="p.href"
        >
          <span class="market-icon"><img :src="p.logo" :alt="p.name" loading="lazy" /></span>
          <span class="market-card-head">
            <strong>{{ p.name }}</strong>
            <span v-if="p.badge" class="market-badge">{{ p.badge }}</span>
            <span v-else-if="p.standalone" class="market-badge market-badge--app">{{ t('pluginMarket.standalone') }}</span>
          </span>
          <span class="market-tagline">{{ p.tagline }}</span>
          <span class="market-desc">{{ p.sub }}</span>
          <span class="market-card-foot">
            <code>{{ p.key }}</code>
            <span class="market-more">{{ t('pluginMarket.view') }} →</span>
          </span>
        </a>
      </div>

      <div v-else class="market-empty">
        <span class="market-empty-icon">⌕</span>
        <p class="market-empty-title">{{ t('pluginMarket.emptyTitle') }}</p>
        <p class="market-empty-sub">{{ t('pluginMarket.emptySub') }}</p>
        <button type="button" class="market-empty-reset" @click="query = ''">{{ t('pluginMarket.clear') }}</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.market {
  min-height: 72vh;
  padding: 128px 0 104px;
  background:
    radial-gradient(900px 420px at 50% -160px, rgba(79, 140, 255, 0.18), transparent 70%),
    var(--ot-bg);
}

.market-head {
  max-width: 760px;
  margin: 0 auto 44px;
  text-align: center;
}

.market-eyebrow {
  display: inline-block;
  margin-bottom: 18px;
  color: var(--ot-brand-2);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  font-size: 12px;
  font-weight: 700;
}

.market-title {
  margin: 0 0 14px;
  font-size: clamp(36px, 5vw, 56px);
  line-height: 1.16;
  letter-spacing: -0.02em;
  font-weight: 800;
  color: var(--ot-ink);
}

.market-sub {
  margin: 0 auto;
  color: var(--ot-ink-2);
  font-size: 16px;
  line-height: 1.75;
}

.market-search {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: 560px;
  margin: 32px auto 0;
  padding: 0 16px;
  height: 54px;
  border-radius: 14px;
  border: 1px solid var(--ot-line-2);
  background: var(--ot-panel-2);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.market-search:focus-within {
  border-color: var(--ot-brand);
  box-shadow: 0 0 0 4px rgba(79, 140, 255, 0.16);
}

.market-search-icon {
  flex: none;
  width: 20px;
  height: 20px;
  fill: none;
  stroke: var(--ot-ink-3);
  stroke-width: 1.8;
  stroke-linecap: round;
}

.market-search input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--ot-ink);
  font: inherit;
  font-size: 15px;
}

.market-search input::placeholder {
  color: var(--ot-ink-3);
}

.market-search input::-webkit-search-cancel-button {
  display: none;
}

.market-kbd,
.market-clear {
  flex: none;
  display: grid;
  place-items: center;
  min-width: 24px;
  height: 24px;
  padding: 0 6px;
  border-radius: 6px;
  border: 1px solid var(--ot-line-2);
  color: var(--ot-ink-3);
  background: var(--ot-panel);
  font-size: 13px;
  line-height: 1;
}

.market-clear {
  cursor: pointer;
  font-size: 18px;
}

.market-clear:hover {
  color: var(--ot-ink);
  border-color: var(--ot-brand);
}

.market-count {
  margin: 14px 0 0;
  color: var(--ot-ink-3);
  font-size: 13px;
}

.market-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}

.market-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 208px;
  padding: 22px 20px 18px;
  border-radius: 18px;
  border: 1px solid var(--ot-line);
  background: var(--ot-panel);
  text-decoration: none;
  overflow: hidden;
  transition: transform 0.22s ease, border-color 0.22s ease, background 0.22s ease;
}

.market-card::before {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: 3px;
  background: linear-gradient(90deg, var(--mc-from), var(--mc-to));
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.28s ease;
}

.market-card:hover {
  transform: translateY(-4px);
  border-color: color-mix(in srgb, var(--mc-from) 45%, transparent);
  background: var(--ot-panel-2);
}

.market-card:hover::before {
  transform: scaleX(1);
}

.market-icon {
  width: 48px;
  height: 48px;
  border-radius: 13px;
  display: grid;
  place-items: center;
  margin-bottom: 6px;
  background: linear-gradient(135deg, var(--mc-from), var(--mc-to));
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.28);
}

.market-icon img {
  width: 100%;
  height: 100%;
  border-radius: 13px;
  display: block;
}

.market-card-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.market-card-head strong {
  color: var(--ot-ink);
  font-size: 17px;
  font-weight: 700;
}

.market-badge {
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid var(--ot-line-2);
  color: var(--ot-ink-3);
  font-size: 11px;
  line-height: 1.6;
}

.market-badge--app {
  color: var(--ot-brand-2);
  border-color: color-mix(in srgb, var(--ot-brand-2) 40%, transparent);
}

.market-tagline {
  color: var(--ot-ink);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
}

.market-desc {
  color: var(--ot-ink-2);
  font-size: 12.5px;
  line-height: 1.65;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.market-card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding-top: 10px;
}

.market-card-foot code {
  color: var(--ot-ink-3);
  font-size: 11px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.market-more {
  flex: none;
  color: var(--ot-brand-2);
  font-size: 12px;
  font-weight: 600;
}

.market-empty {
  padding: 72px 20px;
  text-align: center;
  border: 1px dashed var(--ot-line-2);
  border-radius: 18px;
  background: var(--ot-panel);
}

.market-empty-icon {
  display: block;
  font-size: 38px;
  color: var(--ot-ink-3);
  line-height: 1;
}

.market-empty-title {
  margin: 16px 0 6px;
  color: var(--ot-ink);
  font-size: 17px;
  font-weight: 700;
}

.market-empty-sub {
  margin: 0 0 20px;
  color: var(--ot-ink-2);
  font-size: 13px;
}

.market-empty-reset {
  padding: 8px 18px;
  border-radius: 9px;
  border: 1px solid var(--ot-brand);
  background: transparent;
  color: var(--ot-brand-2);
  cursor: pointer;
  font-size: 13px;
}

.market-empty-reset:hover {
  background: rgba(79, 140, 255, 0.12);
}

@media (max-width: 640px) {
  .market {
    padding: 104px 0 72px;
  }
  .market-grid {
    grid-template-columns: 1fr;
  }
  .market-kbd {
    display: none;
  }
}
</style>
