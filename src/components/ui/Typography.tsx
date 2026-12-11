import type { ComponentProps, ElementType } from 'react'
import { cx } from './cx'

type Tone = 'default' | 'muted' | 'navy' | 'gold' | 'inherit'

const tones: Record<Tone, string> = {
  default: 'text-light-on-surface',
  muted: 'text-light-on-surface-variant',
  navy: 'text-brand-navy',
  gold: 'text-brand-gold',
  inherit: '',
}

interface BaseProps {
  as?: ElementType
  tone?: Tone
}

/** Hero display: Wix Madefor 30px -> 44px at md, 800. Default as h1, tone gold. */
export function Display({ as: Tag = 'h1', tone = 'gold', className, ...rest }: BaseProps & ComponentProps<'h1'>) {
  return (
    <Tag
      data-component-id="typography-display"
      {...rest}
      className={cx('font-display text-display-lg-mobile md:text-display-lg text-balance', tones[tone], className)}
    />
  )
}

const headings = {
  lg: 'text-headline-lg-mobile md:text-headline-lg',
  md: 'text-headline-md',
  sm: 'text-headline-sm',
}

/** Headline: lg (24->34px, h1), md (22px, h2), sm (18px, h2). Font Wix Madefor, bold. */
export function Heading({
  level = 'md',
  as,
  tone = 'default',
  className,
  ...rest
}: BaseProps & ComponentProps<'h2'> & { level?: keyof typeof headings }) {
  const Tag: ElementType = as ?? (level === 'lg' ? 'h1' : 'h2')
  return <Tag {...rest} className={cx('font-headline text-balance', headings[level], tones[tone], className)} />
}

const titles = { lg: 'text-title-lg font-headline', md: 'text-title-md font-headline' }

/** Title: lg (18px) / md (16px), semibold Wix Madefor. Default as h3. */
export function Title({
  size = 'lg',
  as: Tag = 'h3',
  tone = 'default',
  className,
  ...rest
}: BaseProps & ComponentProps<'h3'> & { size?: keyof typeof titles }) {
  return <Tag {...rest} className={cx(titles[size], 'text-balance', tones[tone], className)} />
}

const texts = { lg: 'text-body-lg', md: 'text-body-md' }

/** Body text: lg (16px) / md (14px). Instrument Sans. Default as p, tone muted. */
export function Text({
  size = 'md',
  as: Tag = 'p',
  tone = 'muted',
  tabular,
  className,
  ...rest
}: BaseProps & ComponentProps<'p'> & { size?: keyof typeof texts; tabular?: boolean }) {
  return (
    <Tag
      {...rest}
      className={cx('font-body text-pretty', texts[size], tones[tone], tabular && 'tabular-nums', className)}
    />
  )
}

const labels = {
  lg: 'font-headline text-label-lg',
  md: 'font-label text-label-md',
  sm: 'font-body text-label-sm',
}

/** Label: lg (14px bold, Wix Madefor) / md (12px) / sm (11px). `upper` = uppercase tracking-wider. Default as span. */
export function Label({
  size = 'md',
  as: Tag = 'span',
  tone = 'default',
  upper,
  className,
  ...rest
}: BaseProps & ComponentProps<'span'> & { size?: keyof typeof labels; upper?: boolean }) {
  return (
    <Tag {...rest} className={cx(labels[size], tones[tone], upper && 'uppercase tracking-wider', className)} />
  )
}

/** Spline Sans Mono 13px (document codes, file info). Default as span, tone navy. */
export function Mono({ as: Tag = 'span', tone = 'navy', className, ...rest }: BaseProps & ComponentProps<'span'>) {
  return <Tag {...rest} className={cx('font-mono text-mono-md', tones[tone], className)} />
}
