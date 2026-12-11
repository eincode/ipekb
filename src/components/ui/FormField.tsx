import type { ComponentProps, ReactNode } from 'react'
import { cx } from './cx'

export interface FormFieldProps extends Omit<ComponentProps<'label'>, 'children'> {
  label: ReactNode
  /** The control: <Input/>, <Select/>, <Textarea/>, <IconInput/> ... (wrapped by the label). */
  children: ReactNode
}

/** <label> wrapping a label caption and its control. */
export function FormField({ label, children, className, ...rest }: FormFieldProps) {
  return (
    <label {...rest} className={cx('w-full flex flex-col gap-1.5', className)}>
      <span className="font-label text-label-md text-light-on-surface">{label}</span>
      {children}
    </label>
  )
}
