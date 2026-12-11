export type Category = 'Pawarta' | 'Opini'
export type Status = 'Terbit' | 'Draf'

/** One article = one JSON file in src/content/articles/<slug>.json */
export interface Article {
  slug: string
  title: string
  category: Category
  /** DD/MM/YYYY */
  date: string
  status: Status
  location: string
  author: string
  /** Site path (/images/articles/...) or empty. */
  image: string
  imageAlt: string
  caption: string
  /** Sanitised-on-render HTML from the rich text editor. */
  content: string
}

export const CONTENT_DIR = 'src/content/articles'
export const IMAGE_DIR = 'public/images/articles'
export const IMAGE_URL_PREFIX = '/images/articles/'

/** Fields the CMS may send. `image` is '' | existing path | data URL. */
export type ArticleInput = Omit<Article, 'slug'>
