import type { Article, ArticleInput, Category, Status } from '../src/lib/articleTypes'
import { CONTENT_DIR, IMAGE_DIR, IMAGE_URL_PREFIX } from '../src/lib/articleTypes'
import { isAuthorised } from './access'
import type { AccessEnv } from './access'
import { commit, fileExists, readAllArticleTexts, readFile } from './github'
import type { GithubEnv } from './github'

type Env = GithubEnv & AccessEnv & { ASSETS: { fetch: (r: Request) => Promise<Response> } }

const IMAGE_TYPES: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }
const MAX_IMAGE_BYTES = 5 * 1024 * 1024
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

class HttpError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })

function slugify(title: string): string {
  return (
    title
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 80)
      .replace(/-+$/, '') || 'artikel'
  )
}

function str(v: unknown, field: string, max: number, required = false): string {
  if (v === undefined || v === null) v = ''
  if (typeof v !== 'string') throw new HttpError(400, `Field "${field}" tidak valid.`)
  const t = v.trim()
  if (required && !t) throw new HttpError(400, `Field "${field}" wajib diisi.`)
  if (t.length > max) throw new HttpError(400, `Field "${field}" terlalu panjang.`)
  return t
}

function parseInput(body: unknown): ArticleInput & { imageRaw: string } {
  if (!body || typeof body !== 'object') throw new HttpError(400, 'Body tidak valid.')
  const b = body as Record<string, unknown>
  const category = b.category as Category
  const status = b.status as Status
  if (category !== 'Pawarta' && category !== 'Opini') throw new HttpError(400, 'Kategori tidak valid.')
  if (status !== 'Terbit' && status !== 'Draf') throw new HttpError(400, 'Status tidak valid.')
  const date = str(b.date, 'date', 10, true)
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(date)) throw new HttpError(400, 'Tanggal harus berformat DD/MM/YYYY.')
  return {
    title: str(b.title, 'title', 200, true),
    category,
    status,
    date,
    location: str(b.location, 'location', 100),
    author: str(b.author, 'author', 150),
    caption: str(b.caption, 'caption', 300),
    imageAlt: str(b.imageAlt, 'imageAlt', 300),
    content: str(b.content, 'content', 500_000),
    image: '',
    imageRaw: typeof b.image === 'string' ? b.image : '',
  }
}

function decodeDataUrl(url: string): { bytes: Uint8Array; ext: string } {
  const m = /^data:([\w/+.-]+);base64,([A-Za-z0-9+/=]+)$/.exec(url)
  const ext = m && IMAGE_TYPES[m[1]]
  if (!m || !ext) throw new HttpError(400, 'Format gambar tidak didukung. Gunakan JPG, PNG, atau WebP.')
  const bin = atob(m[2])
  if (bin.length > MAX_IMAGE_BYTES) throw new HttpError(400, 'Ukuran gambar melebihi 5 MB.')
  return { bytes: Uint8Array.from(bin, (c) => c.charCodeAt(0)), ext }
}

const sitePathToRepoPath = (p: string) => `public${p}`
const isManagedImage = (p: string) => p.startsWith(IMAGE_URL_PREFIX) && /^[\w.-]+$/.test(p.slice(IMAGE_URL_PREFIX.length))
const encode = (a: Article) => new TextEncoder().encode(`${JSON.stringify(a, null, 2)}\n`)

async function readArticle(env: Env, slug: string): Promise<Article | null> {
  const text = await readFile(env, `${CONTENT_DIR}/${slug}.json`)
  return text ? (JSON.parse(text) as Article) : null
}

/** Resolve the image field into the new site path plus repo file changes. */
function resolveImage(slug: string, raw: string, previous: string) {
  const additions: { path: string; contents: Uint8Array }[] = []
  const deletions: string[] = []
  let image = previous

  if (raw === '') {
    image = ''
  } else if (raw.startsWith('data:')) {
    const { bytes, ext } = decodeDataUrl(raw)
    image = `${IMAGE_URL_PREFIX}${slug}-${Date.now().toString(36)}.${ext}`
    additions.push({ path: `${IMAGE_DIR}/${image.slice(IMAGE_URL_PREFIX.length)}`, contents: bytes })
  } else if (raw !== previous) {
    throw new HttpError(400, 'Gambar tidak valid.')
  }
  if (previous && image !== previous && isManagedImage(previous)) deletions.push(sitePathToRepoPath(previous))
  return { image, additions, deletions }
}

async function handle(req: Request, env: Env, url: URL): Promise<Response> {
  const parts = url.pathname.replace(/^\/api\/articles\/?/, '').split('/').filter(Boolean)
  const slug = parts[0]
  if (slug && !SLUG_RE.test(slug)) throw new HttpError(400, 'Slug tidak valid.')

  // List
  if (req.method === 'GET' && !slug) {
    const articles = (await readAllArticleTexts(env)).map((t) => JSON.parse(t) as Article)
    return json({ articles })
  }

  // Create
  if (req.method === 'POST' && !slug) {
    const { imageRaw, ...input } = parseInput(await req.json())
    const base = slugify(input.title)
    let newSlug = base
    for (let i = 2; await fileExists(env, `${CONTENT_DIR}/${newSlug}.json`); i++) newSlug = `${base}-${i}`
    const img = resolveImage(newSlug, imageRaw === '' ? '' : imageRaw, '')
    const article: Article = { slug: newSlug, ...input, imageAlt: input.imageAlt || input.title, image: img.image }
    await commit(env, `CMS: tambah artikel "${article.title}"`, {
      additions: [{ path: `${CONTENT_DIR}/${newSlug}.json`, contents: encode(article) }, ...img.additions],
      deletions: [],
    })
    return json({ article }, 201)
  }

  // Update
  if (req.method === 'PUT' && slug) {
    const existing = await readArticle(env, slug)
    if (!existing) throw new HttpError(404, 'Artikel tidak ditemukan.')
    const { imageRaw, ...input } = parseInput(await req.json())
    const img = resolveImage(slug, imageRaw, existing.image)
    const article: Article = { slug, ...input, imageAlt: input.imageAlt || input.title, image: img.image }
    await commit(env, `CMS: perbarui artikel "${article.title}"`, {
      additions: [{ path: `${CONTENT_DIR}/${slug}.json`, contents: encode(article) }, ...img.additions],
      deletions: img.deletions,
    })
    return json({ article })
  }

  // Delete
  if (req.method === 'DELETE' && slug) {
    const existing = await readArticle(env, slug)
    if (!existing) throw new HttpError(404, 'Artikel tidak ditemukan.')
    const deletions = [`${CONTENT_DIR}/${slug}.json`]
    if (existing.image && isManagedImage(existing.image)) deletions.push(sitePathToRepoPath(existing.image))
    await commit(env, `CMS: hapus artikel "${existing.title}"`, { additions: [], deletions })
    return json({ ok: true })
  }

  throw new HttpError(405, 'Metode tidak didukung.')
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url)
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(req)
    if (!(await isAuthorised(req, env))) return json({ error: 'Tidak diizinkan.' }, 401)
    if (!url.pathname.startsWith('/api/articles')) return json({ error: 'Tidak ditemukan.' }, 404)
    try {
      return await handle(req, env, url)
    } catch (e) {
      if (e instanceof HttpError) return json({ error: e.message }, e.status)
      console.error(e)
      return json({ error: 'Terjadi kesalahan pada server.' }, 500)
    }
  },
}
