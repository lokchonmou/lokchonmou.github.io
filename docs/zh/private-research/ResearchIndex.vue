<script setup>
import { computed, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { data as articles } from './research-index.data.js'

const origins = [["all","全部"],["personal","個人觀點／寫作"],["ai","AI 整理／參考"]]
const preferredTopics = [["all","全部主題"],["technical","技術與科學探索"],["writing","AI 與寫作"],["education","教育與學習"],["industry","科技與產業"],["history","歷史與國際時事"]]
const topicOptions = computed(() => {
  const names = [...new Set(articles.map(article => article.topic))]
  return [
    ...preferredTopics.filter(([key, name]) => key === 'all' || names.includes(name)),
    ...names.filter(name => !preferredTopics.some(([, label]) => label === name)).map((name, index) => ['extra-' + index, name])
  ]
})
const origin = ref('all')
const topic = ref('all')
const query = ref('')
const ready = ref(false)
onMounted(() => { ready.value = true })

const originKey = article => article.origin === '個人觀點／寫作' ? 'personal' : 'ai'
const groups = computed(() => topicOptions.value.filter(([key]) => key !== 'all').map(([key, name]) => ({
  key, name, articles: articles.filter(article => article.topic === name)
})))
const matches = (article, key) => {
  const q = query.value.trim().toLowerCase()
  return (origin.value === 'all' || origin.value === originKey(article)) &&
    (topic.value === 'all' || topic.value === key) &&
    (!q || [article.title, article.topic, article.origin, article.date].some(value => value.toLowerCase().includes(q)))
}
const count = computed(() => groups.value.reduce((total, group) => total + group.articles.filter(article => matches(article, group.key)).length, 0))
const isApproximateDate = article => article.dateBasis === '舊版 Git 首次提交' || article.dateBasis === '筆記內最晚截圖日期'
</script>

<template>
  <div class="research-index">
    <!-- Native radio controls remain functional via CSS even before Vue hydrates. -->
    <input v-for="[key, label] in origins" :id="'research-origin-' + key" :key="key" v-model="origin" class="filter-radio" type="radio" name="research-origin" :value="key" :aria-label="'文章性質：' + label" />
    <input v-for="[key, label] in topicOptions" :id="'research-topic-' + key" :key="key" v-model="topic" class="filter-radio" type="radio" name="research-topic" :value="key" :aria-label="'主題：' + label" />

    <div class="filters">
      <div class="filter-label">文章性質</div>
      <div class="filter-options" role="group" aria-label="文章性質篩選">
        <label v-for="[key, label] in origins" :key="key" :for="'research-origin-' + key" :class="{ active: ready && origin === key }">{{ label }}</label>
      </div>
      <div class="filter-label topic-label">主題篩選</div>
      <div class="filter-options" role="group" aria-label="主題篩選">
        <label v-for="[key, label] in topicOptions" :key="key" :for="'research-topic-' + key" :class="{ active: ready && topic === key }">{{ label }}</label>
      </div>
      <div v-if="ready" class="search-row">
        <label class="search-filter"><span>搜尋</span><input v-model="query" type="search" placeholder="標題、主題或日期" /></label>
        <p class="result-count" aria-live="polite">顯示 <strong>{{ count }}</strong> / {{ articles.length }} 篇</p>
      </div>
    </div>

    <div class="research-results">
      <p v-if="ready && count === 0" role="status">沒有符合條件的文章。</p>
      <section v-for="group in groups" v-show="group.articles.some(article => matches(article, group.key))" :key="group.key" class="research-group" :data-topic="group.key" :data-personal="group.articles.some(article => originKey(article) === 'personal')" :data-ai="group.articles.some(article => originKey(article) === 'ai')">
        <h2>{{ group.name }}</h2>
        <ul class="research-list">
          <li v-for="article in group.articles" v-show="matches(article, group.key)" :key="article.url" class="research-item" :data-origin="originKey(article)">
            <div class="research-details">
              <strong :class="['origin-tag', originKey(article)]">{{ article.origin }}</strong>
              <time :datetime="article.date">{{ article.date }}</time>
              <span v-if="isApproximateDate(article)" class="date-basis">（{{ article.dateBasis }}）</span>
            </div>
            <a class="article-title" :href="withBase(article.url)">{{ article.title }}</a>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<style scoped>
.filter-radio { position: absolute; width: 1px; height: 1px; margin: -1px; clip-path: inset(50%); overflow: hidden; }
.filters {
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 14px;
  background: var(--vp-c-bg-soft);
  margin: 12px 0 18px;
}
.filter-label { font-size: 14px; font-weight: 700; color: var(--vp-c-text-1); margin-bottom: 6px; }
.topic-label { margin-top: 12px; }
.filter-options { display: flex; flex-wrap: wrap; gap: 6px; }
.filter-options label {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 38px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 5px 10px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.3;
  cursor: pointer;
  touch-action: manipulation;
}
.filter-options label.active,
#research-origin-all:checked ~ .filters label[for="research-origin-all"],
#research-origin-personal:checked ~ .filters label[for="research-origin-personal"],
#research-origin-ai:checked ~ .filters label[for="research-origin-ai"],
#research-topic-all:checked ~ .filters label[for="research-topic-all"],
#research-topic-technical:checked ~ .filters label[for="research-topic-technical"],
#research-topic-writing:checked ~ .filters label[for="research-topic-writing"],
#research-topic-education:checked ~ .filters label[for="research-topic-education"],
#research-topic-industry:checked ~ .filters label[for="research-topic-industry"],
#research-topic-history:checked ~ .filters label[for="research-topic-history"] {
  color: #fff;
  background: #3158ad;
  border-color: #3158ad;
}
#research-origin-all:focus-visible ~ .filters label[for="research-origin-all"],
#research-origin-personal:focus-visible ~ .filters label[for="research-origin-personal"],
#research-origin-ai:focus-visible ~ .filters label[for="research-origin-ai"],
#research-topic-all:focus-visible ~ .filters label[for="research-topic-all"],
#research-topic-technical:focus-visible ~ .filters label[for="research-topic-technical"],
#research-topic-writing:focus-visible ~ .filters label[for="research-topic-writing"],
#research-topic-education:focus-visible ~ .filters label[for="research-topic-education"],
#research-topic-industry:focus-visible ~ .filters label[for="research-topic-industry"],
#research-topic-history:focus-visible ~ .filters label[for="research-topic-history"] {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
/* CSS fallback for existing topics and both origin tags: native radio state hides
   non-matching sections/rows immediately, even if client JS never initializes. */
#research-topic-technical:checked ~ .research-results .research-group:not([data-topic="technical"]),
#research-topic-writing:checked ~ .research-results .research-group:not([data-topic="writing"]),
#research-topic-education:checked ~ .research-results .research-group:not([data-topic="education"]),
#research-topic-industry:checked ~ .research-results .research-group:not([data-topic="industry"]),
#research-topic-history:checked ~ .research-results .research-group:not([data-topic="history"]),
#research-origin-personal:checked ~ .research-results .research-item:not([data-origin="personal"]),
#research-origin-ai:checked ~ .research-results .research-item:not([data-origin="ai"]),
#research-origin-personal:checked ~ .research-results .research-group[data-personal="false"],
#research-origin-ai:checked ~ .research-results .research-group[data-ai="false"] { display: none; }

.search-row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; align-items: end; }
.search-filter { display: flex; flex: 1; min-width: 145px; flex-direction: column; gap: 4px; font-size: 13px; }
.search-filter input {
  width: 100%;
  min-height: 36px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 6px 10px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 16px;
}
.search-filter input:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
.vp-doc p.result-count { margin: 0; font-size: 14px; color: var(--vp-c-text-1); white-space: nowrap; }
.vp-doc .research-group h2 { margin-top: 22px; padding-top: 16px; }
.vp-doc ul.research-list { list-style: none; padding-left: 0; margin: 0; }
.vp-doc li.research-item { margin: 0; padding: 12px 0; border-bottom: 1px solid var(--vp-c-divider); }
.research-details { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-bottom: 5px; font-size: 14px; color: var(--vp-c-text-1); }
.origin-tag { display: inline-block; border-radius: 6px; padding: 3px 8px; white-space: nowrap; font-size: 14px; font-weight: 700; line-height: 1.35; }
.origin-tag.personal { background: #d6f7e5; color: #0a4730; border: 1px solid #9bd9b6; }
.origin-tag.ai { background: #dce9ff; color: #173d80; border: 1px solid #adcbff; }
.article-title { display: block; font-size: 16px; line-height: 1.6; overflow-wrap: anywhere; }
.date-basis { font-size: 12px; }
@media (max-width: 480px) {
  .filters { padding: 10px; }
  .filter-options label { min-height: 42px; padding: 7px 9px; }
  .origin-tag { font-size: 14px; }
}
</style>
