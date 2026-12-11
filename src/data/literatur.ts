export const LITERATUR_CATEGORIES = ['Semua', 'Pedoman Teknis', 'Modul Penyuluhan', 'Regulasi'] as const
export type LiteraturCategory = (typeof LITERATUR_CATEGORIES)[number]

export interface LiteraturDoc {
  category: Exclude<LiteraturCategory, 'Semua'>
  /** e.g. "PDF • 2.4 MB • 2025" */
  meta: string
  title: string
  description: string
}

export const LITERATUR_DOCUMENTS: LiteraturDoc[] = []
