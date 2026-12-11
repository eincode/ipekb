import type { Article, ArticleInput } from './articleTypes'
import type { LiteraturDoc, LiteraturInput } from './literaturTypes'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response
  try {
    res = await fetch(path, {
      ...init,
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
    })
  } catch {
    throw new Error('Tidak dapat terhubung ke server.')
  }
  const data = (await res.json().catch(() => null)) as { error?: string } | null
  if (!res.ok) throw new Error(data?.error ?? `Permintaan gagal (${res.status}).`)
  return data as T
}

export const cmsApi = {
  list: () => request<{ articles: Article[] }>('/api/articles').then((r) => r.articles),
  create: (input: ArticleInput) =>
    request<{ article: Article }>('/api/articles', { method: 'POST', body: JSON.stringify(input) }).then((r) => r.article),
  update: (slug: string, input: ArticleInput) =>
    request<{ article: Article }>(`/api/articles/${slug}`, { method: 'PUT', body: JSON.stringify(input) }).then(
      (r) => r.article,
    ),
  remove: (slug: string) => request<{ ok: true }>(`/api/articles/${slug}`, { method: 'DELETE' }),
}

export const literaturApi = {
  list: () => request<{ documents: LiteraturDoc[] }>('/api/literatur').then((r) => r.documents),
  create: (input: LiteraturInput) =>
    request<{ document: LiteraturDoc }>('/api/literatur', { method: 'POST', body: JSON.stringify(input) }).then(
      (r) => r.document,
    ),
  update: (slug: string, input: LiteraturInput) =>
    request<{ document: LiteraturDoc }>(`/api/literatur/${slug}`, { method: 'PUT', body: JSON.stringify(input) }).then(
      (r) => r.document,
    ),
  remove: (slug: string) => request<{ ok: true }>(`/api/literatur/${slug}`, { method: 'DELETE' }),
}
