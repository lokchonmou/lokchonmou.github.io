<script setup>
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { data as articles } from './research-index.data.js'

const origins = ['全部', '個人觀點／寫作', 'AI 整理／參考']
const preferredTopics = ['技術與科學探索', 'AI 與寫作', '教育與學習', '科技與產業', '歷史與國際時事']
const topics = computed(() => [
  ...preferredTopics.filter(topic => articles.some(article => article.topic === topic)),
  ...[...new Set(articles.map(article => article.topic))].filter(topic => !preferredTopics.includes(topic))
])
const origin = ref('全部')
const topic = ref('全部主題')
const query = ref('')
const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return articles.filter(article =>
    (origin.value === '全部' || article.origin === origin.value) &&
    (topic.value === '全部主題' || article.topic === topic.value) &&
    (!q || [article.title, article.topic, article.origin, article.date].some(value => value.toLowerCase().includes(q)))
  )
})
const groups = computed(() => topics.value.map(name => ({
  name,
  articles: filtered.value.filter(article => article.topic === name)
})).filter(group => group.articles.length > 0))
const isApproximateDate = (article) => article.dateBasis === '舊版 Git 首次提交' || article.dateBasis === '筆記內最晚截圖日期'
</script>

<template>
  <div class="research-index">
    <div class="filters">
      <div class="origin-filters" role="group" aria-label="文章性質">
        <button v-for="value in origins" :key="value" type="button" :aria-pressed="origin === value" :class="{ active: origin === value }" @click="origin = value">{{ value }}</button>
      </div>
      <div class="other-filters">
        <label class="topic-filter">
          <span>主題</span>
          <select v-model="topic">
            <option>全部主題</option>
            <option v-for="value in topics" :key="value">{{ value }}</option>
          </select>
        </label>
        <label class="search-filter">
          <span>搜尋</span>
          <input v-model="query" type="search" placeholder="標題、主題或日期" />
        </label>
      </div>
      <p class="result-count" aria-live="polite">顯示 {{ filtered.length }} / {{ articles.length }} 篇文章</p>
    </div>

    <p v-if="groups.length === 0" role="status">沒有符合條件的文章。</p>
    <section v-for="group in groups" :key="group.name" class="research-group">
      <h2>{{ group.name }}</h2>
      <ul class="research-list">
        <li v-for="article in group.articles" :key="article.url" class="research-item">
          <a :href="withBase(article.url)">{{ article.title }}</a>
          <div class="research-details">
            <span :class="['origin-tag', article.origin === '個人觀點／寫作' ? 'personal' : 'ai']">{{ article.origin }}</span>
            <time :datetime="article.date">{{ article.date }}</time>
            <span v-if="isApproximateDate(article)" class="date-basis">（{{ article.dateBasis }}）</span>
          </div>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.filters {
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 16px;
  background: var(--vp-c-bg-soft);
  margin: 22px 0;
}
.origin-filters, .other-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}
.origin-filters button {
  border: 1px solid var(--vp-c-divider);
  border-radius: 20px;
  padding: 6px 12px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 14px;
  cursor: pointer;
}
.origin-filters button.active {
  color: var(--vp-c-white);
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
}
.origin-filters button:focus-visible, select:focus-visible, input:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
.other-filters { margin-top: 14px; gap: 12px; }
.other-filters label { display: flex; flex-direction: column; gap: 4px; font-size: 13px; }
.search-filter { flex: 1; min-width: 160px; }
.other-filters input, .other-filters select {
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 6px 10px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 14px;
}
.other-filters input { width: 100%; }
.vp-doc p.result-count { margin: 10px 0 0; color: var(--vp-c-text-2); font-size: 13px; }
.vp-doc ul.research-list { padding-left: 1.15rem; }
.research-item { margin-bottom: 12px; }
.research-details { display: flex; align-items: baseline; gap: 6px; flex-wrap: wrap; margin-top: 3px; font-size: 13px; color: var(--vp-c-text-2); }
.origin-tag { border-radius: 5px; padding: 1px 7px; white-space: nowrap; font-size: 12px; font-weight: 600; }
.origin-tag.personal { background: var(--vp-c-tip-soft); color: var(--vp-c-tip-1); }
.origin-tag.ai { background: var(--vp-c-default-soft); color: var(--vp-c-text-2); }
.date-basis { font-size: 12px; }
@media (max-width: 480px) {
  .other-filters label { width: 100%; }
}
</style>
