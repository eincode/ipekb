import type { ComponentProps, ElementType } from 'react'
import { cx } from './cx'

export type ContainerSize = 'xl' | '5xl'

const sizes: Record<ContainerSize, string> = {
  // header, footer, home, CMS: max-w-7xl px-6 lg:px-8
  xl: 'max-w-7xl',
  // interior page content: max-w-5xl px-6 lg:px-8
  '5xl': 'max-w-5xl',
}

export interface ContainerProps extends ComponentProps<'div'> {
  size?: ContainerSize
  as?: ElementType
}

export function Container({ size = 'xl', as: Tag = 'div', className, ...rest }: ContainerProps) {
  return <Tag {...rest} className={cx('w-full mx-auto px-6 lg:px-8', sizes[size], className)} />
}
