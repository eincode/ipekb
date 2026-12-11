import { useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import { cx } from './cx'
import { Button } from './Button'
import { Icon } from './Icon'

export interface FileUploadValue {
  name: string
  /** Data URL of the newly chosen file. */
  dataUrl: string
}

export interface FileUploadProps {
  /** Newly chosen file (not yet saved), if any. */
  value?: FileUploadValue
  /** Name shown when the saved file is kept (editing without choosing a new file). */
  currentName?: string
  onChange: (value: FileUploadValue | undefined) => void
  /** Allowed extensions without dot, e.g. ['pdf']. */
  extensions: readonly string[]
  maxSizeMB?: number
  label?: string
  className?: string
}

/** Single document upload: choose, replace or clear. Reads the file as a data URL. */
export function FileUpload({ value, currentName, onChange, extensions, maxSizeMB = 10, label = 'File Dokumen', className }: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState<string | null>(null)

  function handleFile(file: File | undefined) {
    if (!file) return
    const ext = file.name.split('.').pop()?.toLowerCase() ?? ''
    if (!extensions.includes(ext)) {
      setError(`Format tidak didukung. Gunakan ${extensions.map((e) => e.toUpperCase()).join(', ')}.`)
      return
    }
    if (file.size > maxSizeMB * 1024 * 1024) {
      setError(`Ukuran file melebihi ${maxSizeMB} MB.`)
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      setError(null)
      onChange({ name: file.name, dataUrl: String(reader.result) })
    }
    reader.onerror = () => setError('Gagal membaca file.')
    reader.readAsDataURL(file)
  }

  function onInputChange(e: ChangeEvent<HTMLInputElement>) {
    handleFile(e.target.files?.[0])
    e.target.value = ''
  }

  const shown = value?.name ?? currentName
  const open = () => inputRef.current?.click()

  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      <span className="font-label text-label-md text-light-on-surface">{label}</span>
      <input
        ref={inputRef}
        type="file"
        accept={extensions.map((e) => `.${e}`).join(',')}
        className="hidden"
        onChange={onInputChange}
      />
      <div className="flex flex-wrap items-center gap-3 p-3 rounded-sm border border-light-outline-variant bg-light-surface-container-low">
        <Icon name="description" className="text-brand-navy" />
        <span className="min-w-0 flex-1 truncate font-body text-body-md text-light-on-surface">
          {shown ?? 'Belum ada file dipilih'}
          {value && currentName && <span className="text-light-on-surface-variant"> (akan menggantikan file saat ini)</span>}
        </span>
        <Button variant="outline" size="sm" icon="upload" onClick={open}>
          {shown ? 'Ganti File' : 'Pilih File'}
        </Button>
        {value && (
          <Button variant="neutral" size="sm" onClick={() => { setError(null); onChange(undefined) }}>
            Batal
          </Button>
        )}
      </div>
      <span className="font-body text-label-sm text-light-on-surface-variant">
        {extensions.map((e) => e.toUpperCase()).join(', ')} • maks. {maxSizeMB} MB
      </span>
      {error && (
        <p role="alert" className="font-body text-label-md text-light-error">
          {error}
        </p>
      )}
    </div>
  )
}
