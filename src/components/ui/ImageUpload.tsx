import { useRef, useState } from 'react'
import type { ChangeEvent, DragEvent } from 'react'
import { cx } from './cx'
import { Button } from './Button'
import { Icon } from './Icon'

const ACCEPT = ['image/jpeg', 'image/png', 'image/webp']

export interface ImageUploadProps {
  /** Image source (data URL or URL). Empty = nothing uploaded. */
  value?: string
  /** Called with a data URL after upload, or undefined when removed. */
  onChange: (value: string | undefined) => void
  label?: string
  /** Max file size in MB (default 5). */
  maxSizeMB?: number
  className?: string
}

/** Single image upload with drag & drop, preview, replace and remove. */
export function ImageUpload({ value, onChange, label = 'Gambar Utama', maxSizeMB = 5, className }: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState<string | null>(null)
  const [dragging, setDragging] = useState(false)

  function handleFile(file: File | undefined) {
    if (!file) return
    if (!ACCEPT.includes(file.type)) {
      setError('Format tidak didukung. Gunakan JPG, PNG, atau WebP.')
      return
    }
    if (file.size > maxSizeMB * 1024 * 1024) {
      setError(`Ukuran gambar melebihi ${maxSizeMB} MB.`)
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      setError(null)
      onChange(String(reader.result))
    }
    reader.onerror = () => setError('Gagal membaca file gambar.')
    reader.readAsDataURL(file)
  }

  function onInputChange(e: ChangeEvent<HTMLInputElement>) {
    handleFile(e.target.files?.[0])
    e.target.value = '' // allow re-selecting the same file
  }

  function onDrop(e: DragEvent<HTMLButtonElement>) {
    e.preventDefault()
    setDragging(false)
    handleFile(e.dataTransfer.files?.[0])
  }

  const open = () => inputRef.current?.click()

  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      <span className="font-label text-label-md text-light-on-surface">{label}</span>

      <input ref={inputRef} type="file" accept={ACCEPT.join(',')} className="hidden" onChange={onInputChange} />

      {value ? (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
          <div className="w-full sm:w-64 shrink-0 aspect-video rounded-sm overflow-hidden border border-light-outline-variant bg-light-surface-container">
            <img src={value} alt="Pratinjau gambar utama" className="w-full h-full object-cover" />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" icon="upload" onClick={open}>
              Ganti Gambar
            </Button>
            <Button variant="danger" size="sm" icon="delete" onClick={() => { setError(null); onChange(undefined) }}>
              Hapus
            </Button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={open}
          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={cx(
            'w-full flex flex-col items-center justify-center gap-2 px-4 py-8 rounded-sm border border-dashed text-center',
            'transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-brand-navy',
            dragging
              ? 'border-brand-navy bg-light-surface-container-high'
              : 'border-light-outline bg-light-surface-container-low hover:bg-light-surface-container',
          )}
        >
          <Icon name="add_photo_alternate" size="xl" className="text-brand-navy" />
          <span className="font-label text-label-md text-light-on-surface">
            Klik untuk mengunggah atau seret gambar ke sini
          </span>
          <span className="font-body text-label-sm text-light-on-surface-variant">
            JPG, PNG, atau WebP • maks. {maxSizeMB} MB
          </span>
        </button>
      )}

      {error && (
        <p role="alert" className="font-body text-label-md text-light-error">
          {error}
        </p>
      )}
    </div>
  )
}
