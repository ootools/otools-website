<script setup>
import { computed, ref } from 'vue';
import StoryIcon from './StoryIcon.vue';
import WorkspaceIcon from './WorkspaceIcon.vue';

const tables = {
  users: {
    columns: [
      { key: 'id', type: 'int8', note: '用户编号 · 主键' },
      { key: 'username', type: 'varchar(64)', note: '用户名' },
      { key: 'email', type: 'varchar(128)', note: '电子邮箱' },
      { key: 'plan', type: 'varchar(16)', note: '订阅方案' },
      { key: 'status', type: 'int2', note: '账户状态' },
      { key: 'orders', type: 'int4', note: '订单数' },
      { key: 'amount', type: 'numeric(12,2)', note: '累计金额' },
    ],
    rows: [
      { id: 10231, username: 'alice', email: 'alice@example.com', plan: 'pro', status: 1, orders: 42, amount: 12860 },
      { id: 10232, username: 'bob', email: 'bob@example.com', plan: 'free', status: 1, orders: 3, amount: 158 },
      { id: 10233, username: 'carol', email: 'carol@example.com', plan: 'team', status: 1, orders: 118, amount: 48210.5 },
      { id: 10234, username: 'dave', email: 'dave@example.com', plan: 'pro', status: 1, orders: 27, amount: 9140 },
      { id: 10235, username: 'erin', email: 'erin@example.com', plan: 'free', status: 1, orders: 1, amount: 29.9 },
      { id: 10236, username: 'frank', email: 'frank@example.com', plan: 'team', status: 0, orders: 96, amount: 36120 },
      { id: 10237, username: 'grace', email: 'grace@example.com', plan: 'pro', status: 1, orders: 55, amount: 17890 },
      { id: 10238, username: 'henry', email: 'henry@example.com', plan: 'free', status: 1, orders: 6, amount: 402 },
    ],
  },
  orders: {
    columns: [
      { key: 'id', type: 'int8', note: '订单主键' },
      { key: 'order_no', type: 'varchar(64)', note: '订单编号' },
      { key: 'user_id', type: 'int8', note: '所属用户' },
      { key: 'amount', type: 'numeric(12,2)', note: '订单金额' },
      { key: 'status', type: 'varchar(16)', note: '支付状态' },
    ],
    rows: [
      { id: 1, order_no: 'OT-1024', user_id: 10231, amount: 299, status: 'paid' },
      { id: 2, order_no: 'OT-1025', user_id: 10233, amount: 1299, status: 'paid' },
      { id: 3, order_no: 'OT-1026', user_id: 10232, amount: 59, status: 'pending' },
      { id: 4, order_no: 'OT-1027', user_id: 10237, amount: 199, status: 'paid' },
    ],
  },
  products: {
    columns: [
      { key: 'id', type: 'int8', note: '商品主键' },
      { key: 'name', type: 'varchar(64)', note: '商品名称' },
      { key: 'category', type: 'varchar(32)', note: '分类' },
      { key: 'price', type: 'numeric(12,2)', note: '单价' },
    ],
    rows: [
      { id: 1, name: 'OTools Pro', category: 'productivity', price: 299 },
      { id: 2, name: 'Team Workspace', category: 'collaboration', price: 1299 },
      { id: 3, name: 'Plugin Starter', category: 'development', price: 59 },
    ],
  },
};
const table = ref('users');
const filter = ref('');
const view = ref('data');
const sortKey = ref('id');
const descending = ref(false);
const active = computed(() => tables[table.value]);
const rows = computed(() => {
  const query = filter.value.trim().toLowerCase();
  return active.value.rows.filter((row) => Object.values(row).some((value) => String(value).toLowerCase().includes(query)))
    .sort((a, b) => {
      const x = a[sortKey.value], y = b[sortKey.value];
      const result = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), 'en');
      return descending.value ? -result : result;
    });
});
function selectTable(name) {
  table.value = name;
  filter.value = '';
  sortKey.value = 'id';
  descending.value = false;
  view.value = 'data';
}
function sort(key) {
  descending.value = sortKey.value === key ? !descending.value : false;
  sortKey.value = key;
}
</script>

<template>
  <div class="otw-workspace otw-db" data-workspace="dbm">
    <aside class="otw-sidebar otw-db-sidebar" aria-label="演示数据库导航">
      <div class="otw-db-connection"><WorkspaceIcon name="database" /><div><strong>生产主库</strong><small>demo@db.example.com:5432</small></div><i class="otw-online-dot"></i></div>
      <div class="otw-side-hint">演示连接 · 不访问真实数据库</div>
      <div class="otw-tree-heading">最近打开</div>
      <button type="button" class="otw-tree-item" aria-label="打开 users 数据表" @click="selectTable('users')"><WorkspaceIcon name="table" />users</button>
      <div class="otw-tree-heading">全部数据库</div>
      <div class="otw-tree-level"><span>⌄</span><WorkspaceIcon name="database" />xycloud</div>
      <div class="otw-tree-level otw-tree-indent"><span>⌄</span><i class="otw-schema-icon">◇</i>public</div>
      <div class="otw-tree-level otw-tree-indent-2"><span>⌄</span><WorkspaceIcon name="folder" />表</div>
      <button v-for="name in Object.keys(tables)" :key="name" type="button" class="otw-tree-item otw-table-item" :class="{ 'is-selected': table === name }" :data-table="name" :aria-pressed="table === name" @click="selectTable(name)"><span>›</span><WorkspaceIcon name="table" /><span>{{ name }}</span></button>
      <div class="otw-tree-level otw-tree-indent"><span>›</span><WorkspaceIcon name="folder" />视图</div>
      <div class="otw-tree-level otw-tree-indent"><span>›</span><i class="otw-schema-icon">◇</i>audit</div>
      <div class="otw-side-bottom"><i class="otw-online-dot"></i>浏览器内示例数据</div>
    </aside>
    <div class="otw-main">
      <header class="otw-toolbar otw-db-toolbar"><span class="otw-sql-label"><WorkspaceIcon name="table" />SQL 查询</span><div class="otw-remote-actions"><span>单表导入</span><span>单表导出</span><span>数据字典</span></div><span class="otw-demo-tag">网页演示</span></header>
      <div class="otw-db-tabs"><span class="otw-muted">数据库信息</span><strong>public.{{ table }}</strong><span class="otw-spacer"></span><div class="otw-segments" role="group" aria-label="数据表视图"><button type="button" :aria-pressed="view === 'data'" :class="{ 'is-active': view === 'data' }" aria-label="查看表数据" @click="view = 'data'">数据</button><button type="button" :aria-pressed="view === 'structure'" :class="{ 'is-active': view === 'structure' }" aria-label="查看表结构" @click="view = 'structure'">结构</button></div></div>
      <div class="otw-db-filter"><span class="otw-db-caption">{{ view === 'data' ? '数据预览' : '字段定义' }}</span><span class="otw-spacer"></span><label v-if="view === 'data'" class="otw-filter-input"><StoryIcon name="search" /><input :value="filter" @input="filter = $event.target.value" aria-label="筛选数据库记录" placeholder="筛选记录…" /><button v-if="filter" type="button" aria-label="清空数据库筛选" @click="filter = ''"><StoryIcon name="close" /></button></label></div>
      <div class="otw-table-scroll" tabindex="0" aria-label="可滚动的演示数据表">
        <table v-if="view === 'data'" class="otw-data-table"><thead><tr><th v-for="column in active.columns" :key="column.key" :aria-sort="sortKey === column.key ? descending ? 'descending' : 'ascending' : 'none'"><button type="button" :data-sort="column.key" :aria-label="'按 ' + column.key + ' 排序'" @click="sort(column.key)">{{ column.key }}<span :class="{ 'is-sorted': sortKey === column.key }">{{ sortKey === column.key && descending ? '↓' : '↑' }}</span></button></th></tr></thead><tbody><tr v-for="row in rows" :key="row.id"><td v-for="column in active.columns" :key="column.key" :class="{ 'is-email': column.key === 'email' }">{{ row[column.key] }}</td></tr><tr v-if="!rows.length"><td :colspan="active.columns.length" class="otw-table-empty">没有匹配的记录</td></tr></tbody></table>
        <table v-else class="otw-data-table otw-structure-table"><thead><tr><th>字段名</th><th>数据类型</th><th>允许空值</th><th>备注</th></tr></thead><tbody><tr v-for="column in active.columns" :key="column.key"><td><span v-if="column.key === 'id'" class="otw-key-icon">⌑ </span>{{ column.key }}</td><td>{{ column.type }}</td><td>{{ column.key === 'id' ? 'NO' : 'YES' }}</td><td>{{ column.note }}</td></tr></tbody></table>
      </div>
      <footer class="otw-statusbar"><span>{{ view === 'data' ? 'Total ' + rows.length + ' 条记录' : active.columns.length + ' 个字段' }}</span><span class="otw-spacer"></span><span>第 1 页</span><span class="otw-demo-tag">仅演示数据</span></footer>
    </div>
  </div>
</template>
