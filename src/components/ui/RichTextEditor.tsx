import { useEffect } from 'react'
import { EditorContent, useEditor, useEditorState } from '@tiptap/react'
import type { Editor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { Placeholder } from '@tiptap/extensions'
import { cx } from './cx'
import { Toolbar, ToolbarButton, ToolbarDivider } from './Toolbar'

export interface RichTextEditorProps {
  /** HTML content. Changing it from outside (e.g. switching article) replaces the editor content. */
  value: string
  onChange: (html: string) => void
  placeholder?: string
  /** Accessible label of the editing area. */
  label?: string
  className?: string
}

function useToolbarState(editor: Editor) {
  return useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      bold: e.isActive('bold'),
      italic: e.isActive('italic'),
      underline: e.isActive('underline'),
      strike: e.isActive('strike'),
      heading: e.isActive('heading', { level: 3 }),
      bulletList: e.isActive('bulletList'),
      orderedList: e.isActive('orderedList'),
      blockquote: e.isActive('blockquote'),
      canUndo: e.can().undo(),
      canRedo: e.can().redo(),
    }),
  })
}

function EditorToolbar({ editor }: { editor: Editor }) {
  const s = useToolbarState(editor)
  const run = (fn: () => void) => (e: React.MouseEvent) => {
    e.preventDefault() // keep selection/focus in the editor
    fn()
  }
  const chain = () => editor.chain().focus()

  return (
    <Toolbar>
      <ToolbarButton icon="format_bold" label="Tebal" active={s.bold} onMouseDown={run(() => chain().toggleBold().run())} />
      <ToolbarButton icon="format_italic" label="Miring" active={s.italic} onMouseDown={run(() => chain().toggleItalic().run())} />
      <ToolbarButton icon="format_underlined" label="Garis bawah" active={s.underline} onMouseDown={run(() => chain().toggleUnderline().run())} />
      <ToolbarButton icon="format_strikethrough" label="Coret" active={s.strike} onMouseDown={run(() => chain().toggleStrike().run())} />
      <ToolbarDivider />
      <ToolbarButton icon="title" label="Subjudul" active={s.heading} onMouseDown={run(() => chain().toggleHeading({ level: 3 }).run())} />
      <ToolbarButton icon="format_list_bulleted" label="Daftar poin" active={s.bulletList} onMouseDown={run(() => chain().toggleBulletList().run())} />
      <ToolbarButton icon="format_list_numbered" label="Daftar bernomor" active={s.orderedList} onMouseDown={run(() => chain().toggleOrderedList().run())} />
      <ToolbarButton icon="format_quote" label="Kutipan" active={s.blockquote} onMouseDown={run(() => chain().toggleBlockquote().run())} />
      <ToolbarDivider />
      <ToolbarButton
        icon="format_clear"
        label="Hapus format"
        onMouseDown={run(() => chain().unsetAllMarks().clearNodes().run())}
      />
      <ToolbarDivider />
      <ToolbarButton icon="undo" label="Urungkan" disabled={!s.canUndo} onMouseDown={run(() => chain().undo().run())} />
      <ToolbarButton icon="redo" label="Ulangi" disabled={!s.canRedo} onMouseDown={run(() => chain().redo().run())} />
    </Toolbar>
  )
}

/** Rich text editor (TipTap) with the UIKit toolbar. Outputs HTML. */
export function RichTextEditor({
  value,
  onChange,
  placeholder = 'Tuliskan isi artikel di sini...',
  label = 'Konten artikel',
  className,
}: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [StarterKit, Placeholder.configure({ placeholder })],
    content: value,
    onUpdate: ({ editor: e }) => onChange(e.isEmpty ? '' : e.getHTML()),
    editorProps: {
      attributes: {
        role: 'textbox',
        'aria-multiline': 'true',
        'aria-label': label,
        class: 'rte-content min-h-[260px] p-4 focus:outline-none',
      },
    },
  })

  // Sync external changes (loading another article) into the editor.
  useEffect(() => {
    if (!editor) return
    const current = editor.isEmpty ? '' : editor.getHTML()
    if (value !== current) editor.commands.setContent(value, { emitUpdate: false })
  }, [value, editor])

  return (
    <div className={cx('border border-light-outline-variant rounded-sm overflow-hidden flex flex-col', className)}>
      {editor && <EditorToolbar editor={editor} />}
      <EditorContent
        editor={editor}
        className="bg-light-surface text-light-on-surface font-body text-body-md focus-within:ring-1 focus-within:ring-inset focus-within:ring-brand-navy"
      />
    </div>
  )
}
