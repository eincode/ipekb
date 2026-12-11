import { cx } from './cx'

export interface CarouselIndicatorsProps {
  count: number
  /** Zero-based active index. */
  activeIndex: number
  onSelect?: (index: number) => void
  /** Default positions it absolutely at the bottom center of a `relative` parent. */
  className?: string
}

/** Pill indicators for the hero carousel (active = gold). */
export function CarouselIndicators({ count, activeIndex, onSelect, className }: CarouselIndicatorsProps) {
  return (
    <div
      role="tablist"
      aria-label="Slide sorotan"
      className={cx('absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3', className)}
    >
      {Array.from({ length: count }, (_, i) => {
        const active = i === activeIndex
        return (
          <button
            key={i}
            type="button"
            role="tab"
            aria-label={`Slide ${i + 1}`}
            aria-selected={active}
            onClick={() => onSelect?.(i)}
            className={cx(
              'w-24 h-2.5 rounded-full',
              active
                ? 'bg-brand-gold'
                : 'bg-light-surface/90 hover:bg-light-surface transition-colors duration-state-change',
            )}
          />
        )
      })}
    </div>
  )
}
