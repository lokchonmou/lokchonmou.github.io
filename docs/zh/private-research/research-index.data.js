import { createContentLoader } from 'vitepress'

// Article frontmatter is the source of truth. The only non-Markdown entry is
// the standalone interactive page below (its <meta> tags mirror this record).
const interactive = {
  "title": "🕒 時間的追逐",
  "date": "2025-10-29",
  "topic": "技術與科學探索",
  "origin": "AI 整理／參考",
  "dateBasis": "舊版 Git 首次提交",
  "url": "/interactive/time-journey/index.html"
}
const validOrigins = new Set(['個人觀點／寫作', 'AI 整理／參考'])

export default createContentLoader('zh/private-research/**/*.md', {
  transform(rawData) {
    const articles = rawData
      .filter(({ frontmatter: fm }) => fm.researchTitle && fm.researchDate && fm.researchTopic && validOrigins.has(fm.researchOrigin))
      .map(({ url, frontmatter: fm }) => ({
        title: fm.researchTitle,
        date: String(fm.researchDate),
        origin: fm.researchOrigin,
        topic: fm.researchTopic,
        dateBasis: fm.researchDateBasis || '原文日期',
        url
      }))
    return [...articles, interactive].sort((a, b) =>
      b.date.localeCompare(a.date) || a.title.localeCompare(b.title, 'zh-Hant')
    )
  }
})
