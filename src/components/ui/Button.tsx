import type { ComponentProps, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { LinkProps } from 'react-router-dom'
import { cx } from './cx'
import { Icon } from './Icon'

export type ButtonVariant = 'primary' | 'outline' | 'neutral' | 'danger' | 'link'
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center transition-opacity duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'

const variants: Record<ButtonVariant, string> = {
  primary:
    'rounded-sm bg-light-secondary-container text-light-on-secondary-container font-headline text-label-lg hover:opacity-90 focus-visible:outline-light-secondary-container',
  outline:
    'rounded-sm border border-light-outline-variant bg-light-surface text-brand-navy font-headline text-label-lg hover:bg-light-surface-container-low transition-colors focus-visible:outline-light-primary',
  neutral:
    'rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-headline text-label-lg hover:bg-light-surface-container-low transition-colors focus-visible:outline-light-primary',
  danger:
    'rounded-sm border border-light-error bg-light-surface text-light-error font-headline text-label-lg hover:bg-light-error-container transition-colors focus-visible:outline-light-error',
  link: 'font-headline text-label-lg text-brand-navy hover:underline focus-visible:outline-light-primary',
}

// Padding per size (ignored for the `link` variant).
const sizes: Record<ButtonSize, string> = {
  xs: 'px-3.5 py-1.5 gap-1.5',
  sm: 'px-4 py-2 gap-2',
  md: 'px-5 py-2.5 gap-2',
  lg: 'px-7 py-3 gap-2',
}

interface ButtonCommon {
  variant?: ButtonVariant
  size?: ButtonSize
  /** Material Symbols name rendered before the label. */
  icon?: string
  /** Material Symbols name rendered after the label. */
  trailingIcon?: string
  className?: string
  children?: ReactNode
}

type AsButton = ButtonCommon &
  Omit<ComponentProps<'button'>, keyof ButtonCommon> & { to?: undefined }
type AsLink = ButtonCommon & Omit<LinkProps, keyof ButtonCommon> & { to: LinkProps['to'] }

export type ButtonProps = AsButton | AsLink

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', icon, trailingIcon, className, children, ...rest } = props
  const cls = cx(base, variants[variant], variant !== 'link' && sizes[size], className)
  const content = (
    <>
      {icon && <Icon name={icon} />}
      {children}
      {trailingIcon && <Icon name={trailingIcon} />}
    </>
  )
  if (rest.to !== undefined) {
    return (
      <Link {...rest} className={cls}>
        {content}
      </Link>
    )
  }
  const { to: _to, type = 'button', ...buttonRest } = rest
  void _to
  return (
    <button type={type} {...buttonRest} className={cls}>
      {content}
    </button>
  )
}
