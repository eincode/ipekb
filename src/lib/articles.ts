import DOMPurify from 'dompurify'
import type { Article, Category } from './articleTypes'

const modules = import.meta.glob<Article>('../content/articles/*.json', {
  eager: true,
  import: 'default',
})

function dateValue(d: string): number {
  const [dd, mm, yyyy] = d.split('/').map(Number)
  return new Date(yyyy, (mm || 1) - 1, dd || 1).getTime() || 0
}

/** Published articles, newest first. */
const ALL: Article[] = Object.values(modules)
  .filter((a) => a.status === 'Terbit')
  .sort((a, b) => dateValue(b.date) - dateValue(a.date))

export function getArticles(category: Category): Article[] {
  return ALL.filter((a) => a.category === category)
}

export function getArticle(category: Category, slug: string | undefined): Article | undefined {
  return ALL.find((a) => a.category === category && a.slug === slug)
}

export function htmlToText(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
}

export function excerpt(html: string, max = 180): string {
  const t = htmlToText(html)
  return t.length > max ? `${t.slice(0, max).trimEnd()}…` : t
}

export function sanitize(html: string): string {
  return DOMPurify.sanitize(html)
}
