export const LITERATUR_CATEGORIES = ['Pedoman Teknis', 'Modul Penyuluhan', 'Regulasi'] as const
export type LiteraturCategory = (typeof LITERATUR_CATEGORIES)[number]

/** One document = one JSON file in src/content/literatur/<slug>.json + the file in public/files/literatur/ */
export interface LiteraturDoc {
  slug: string
  title: string
  category: LiteraturCategory
  description: string
  year: string
  /** Site path of the uploaded file, e.g. /files/literatur/<slug>-<id>.pdf */
  file: string
  /** Original file name, used for the download. */
  fileName: string
  /** Bytes. */
  size: number
}

/** `file` is '' (keep current, update only) or a data URL; `fileName` is the original name. */
export type LiteraturInput = Omit<LiteraturDoc, 'slug' | 'size' | 'file'> & { file: string }

export const LITERATUR_CONTENT_DIR = 'src/content/literatur'
export const LITERATUR_FILE_DIR = 'public/files/literatur'
export const LITERATUR_FILE_URL_PREFIX = '/files/literatur/'

/** Allowed extensions and their leading bytes ("magic numbers"). */
export const LITERATUR_EXTENSIONS = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx'] as const
export const LITERATUR_MAX_MB = 10

export function formatSize(bytes: number): string {
  return bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`
}

export function fileExt(name: string): string {
  return name.split('.').pop()?.toLowerCase() ?? ''
}
