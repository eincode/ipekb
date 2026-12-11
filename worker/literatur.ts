import { LITERATUR_CATEGORIES, LITERATUR_CONTENT_DIR, LITERATUR_EXTENSIONS, LITERATUR_FILE_DIR, LITERATUR_FILE_URL_PREFIX, LITERATUR_MAX_MB, fileExt } from '../src/lib/literaturTypes'
import type { LiteraturCategory, LiteraturDoc } from '../src/lib/literaturTypes'
import { commit, fileExists, readAllTexts, readFile } from './github'
import type { GithubEnv } from './github'
import { HttpError, SLUG_RE, json, slugify, str } from './http'

const encode = (d: LiteraturDoc) => new TextEncoder().encode(`${JSON.stringify(d, null, 2)}\n`)
const isManagedFile = (p: string) =>
  p.startsWith(LITERATUR_FILE_URL_PREFIX) && /^[\w.-]+$/.test(p.slice(LITERATUR_FILE_URL_PREFIX.length))
const repoPath = (sitePath: string) => `public${sitePath}`

function startsWith(b: Uint8Array, sig: number[]) {
  return sig.every((v, i) => b[i] === v)
}

/** Check the bytes really look like the claimed type. */
function magicOk(ext: string, b: Uint8Array): boolean {
  if (ext === 'pdf') return startsWith(b, [0x25, 0x50, 0x44, 0x46]) // %PDF
  if (ext === 'docx' || ext === 'xlsx' || ext === 'pptx') return startsWith(b, [0x50, 0x4b]) // zip
  return startsWith(b, [0xd0, 0xcf, 0x11, 0xe0]) // legacy Office
}

function decodeFile(dataUrl: string, fileName: string): { bytes: Uint8Array; ext: string } {
  const ext = fileExt(fileName)
  if (!(LITERATUR_EXTENSIONS as readonly string[]).includes(ext))
    throw new HttpError(400, 'Format file tidak didukung. Gunakan PDF, Word, Excel, atau PowerPoint.')
  const m = /^data:[^;,]*;base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl)
  if (!m) throw new HttpError(400, 'File tidak valid.')
  const bin = atob(m[1])
  if (bin.length > LITERATUR_MAX_MB * 1024 * 1024) throw new HttpError(400, `Ukuran file melebihi ${LITERATUR_MAX_MB} MB.`)
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0))
  if (!magicOk(ext, bytes)) throw new HttpError(400, 'Isi file tidak sesuai dengan ekstensinya.')
  return { bytes, ext }
}

function parseInput(body: unknown) {
  if (!body || typeof body !== 'object') throw new HttpError(400, 'Body tidak valid.')
  const b = body as Record<string, unknown>
  const category = b.category as LiteraturCategory
  if (!LITERATUR_CATEGORIES.includes(category)) throw new HttpError(400, 'Kategori tidak valid.')
  const year = str(b.year, 'year', 4, true)
  if (!/^\d{4}$/.test(year)) throw new HttpError(400, 'Tahun harus 4 digit.')
  return {
    title: str(b.title, 'title', 200, true),
    category,
    description: str(b.description, 'description', 600),
    year,
    fileName: str(b.fileName, 'fileName', 200),
    file: typeof b.file === 'string' ? b.file : '',
  }
}

async function readDoc(env: GithubEnv, slug: string): Promise<LiteraturDoc | null> {
  const t = await readFile(env, `${LITERATUR_CONTENT_DIR}/${slug}.json`)
  return t ? (JSON.parse(t) as LiteraturDoc) : null
}

export async function handleLiteratur(req: Request, env: GithubEnv, url: URL): Promise<Response> {
  const slug = url.pathname.replace(/^\/api\/literatur\/?/, '').split('/').filter(Boolean)[0]
  if (slug && !SLUG_RE.test(slug)) throw new HttpError(400, 'Slug tidak valid.')

  if (req.method === 'GET' && !slug) {
    const documents = (await readAllTexts(env, LITERATUR_CONTENT_DIR)).map((t) => JSON.parse(t) as LiteraturDoc)
    return json({ documents })
  }

  if (req.method === 'POST' && !slug) {
    const input = parseInput(await req.json())
    if (!input.file) throw new HttpError(400, 'File wajib diunggah.')
    const { bytes, ext } = decodeFile(input.file, input.fileName)
    const base = slugify(input.title)
    let newSlug = base
    for (let i = 2; await fileExists(env, `${LITERATUR_CONTENT_DIR}/${newSlug}.json`); i++) newSlug = `${base}-${i}`
    const fileName = `${newSlug}-${Date.now().toString(36)}.${ext}`
    const doc: LiteraturDoc = { slug: newSlug, ...input, file: `${LITERATUR_FILE_URL_PREFIX}${fileName}`, size: bytes.length }
    await commit(env, `CMS: tambah literatur "${doc.title}"`, {
      additions: [
        { path: `${LITERATUR_CONTENT_DIR}/${newSlug}.json`, contents: encode(doc) },
        { path: `${LITERATUR_FILE_DIR}/${fileName}`, contents: bytes },
      ],
      deletions: [],
    })
    return json({ document: doc }, 201)
  }

  if (req.method === 'PUT' && slug) {
    const existing = await readDoc(env, slug)
    if (!existing) throw new HttpError(404, 'Dokumen tidak ditemukan.')
    const input = parseInput(await req.json())
    const additions = []
    const deletions: string[] = []
    let { file, size, fileName } = existing
    if (input.file) {
      const { bytes, ext } = decodeFile(input.file, input.fileName)
      const stored = `${slug}-${Date.now().toString(36)}.${ext}`
      file = `${LITERATUR_FILE_URL_PREFIX}${stored}`
      size = bytes.length
      fileName = input.fileName
      additions.push({ path: `${LITERATUR_FILE_DIR}/${stored}`, contents: bytes })
      if (isManagedFile(existing.file)) deletions.push(repoPath(existing.file))
    }
    const doc: LiteraturDoc = { slug, ...input, fileName, file, size }
    await commit(env, `CMS: perbarui literatur "${doc.title}"`, {
      additions: [{ path: `${LITERATUR_CONTENT_DIR}/${slug}.json`, contents: encode(doc) }, ...additions],
      deletions,
    })
    return json({ document: doc })
  }

  if (req.method === 'DELETE' && slug) {
    const existing = await readDoc(env, slug)
    if (!existing) throw new HttpError(404, 'Dokumen tidak ditemukan.')
    const deletions = [`${LITERATUR_CONTENT_DIR}/${slug}.json`]
    if (isManagedFile(existing.file)) deletions.push(repoPath(existing.file))
    await commit(env, `CMS: hapus literatur "${existing.title}"`, { additions: [], deletions })
    return json({ ok: true })
  }

  throw new HttpError(405, 'Metode tidak didukung.')
}
