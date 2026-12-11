export interface OpiniArticle {
  slug: string
  category: string
  title: string
  excerpt: string
  author: string
  date: string
  image: string
  imageAlt: string
}

// Newest first. The first item is shown as "Opini Utama".
export const OPINI_ARTICLES: OpiniArticle[] = []
