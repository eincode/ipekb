export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export class HttpError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

export const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })

export function slugify(title: string): string {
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

export function str(v: unknown, field: string, max: number, required = false): string {
  if (v === undefined || v === null) v = ''
  if (typeof v !== 'string') throw new HttpError(400, `Field "${field}" tidak valid.`)
  const t = v.trim()
  if (required && !t) throw new HttpError(400, `Field "${field}" wajib diisi.`)
  if (t.length > max) throw new HttpError(400, `Field "${field}" terlalu panjang.`)
  return t
}

