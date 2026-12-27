'use client'
import type { ComponentPropsWithoutRef as Props } from 'react'
import { cx, Glyph } from './internal.js'
import { useValue, type Controlled } from './state.js'

export interface PaginationProps
  extends Omit<Props<'nav'>, 'children' | 'defaultValue'>, Controlled<number> {
  /** Total number of pages, starting at 1. */
  count: number
  disabled?: boolean
  getLabel?: (item: 'previous' | 'next' | 'page', page: number) => string
  /** Use native links for server-side pagination. */
  href?: (page: number) => string
}
function pageLabel(item: 'previous' | 'next' | 'page', page: number) {
  if (item === 'previous') return 'Previous page'
  if (item === 'next') return 'Next page'
  return 'Page ' + page
}

export function Pagination({
  count,
  value,
  defaultValue = 1,
  onValueChange,
  disabled,
  getLabel = pageLabel,
  href,
  className,
  ...props
}: PaginationProps) {
  const [selected, select] = useValue(value, defaultValue, onValueChange)
  if (!Number.isFinite(count) || count < 1) return null
  const total = Math.min(Number.MAX_SAFE_INTEGER, Math.floor(count))
  const current = Math.min(total, Math.max(1, Math.floor(selected) || 1))
  // Only allocate the visible pages, even for an unbounded result list.
  const pages: (number | string)[] = []
  const start = Math.min(Math.max(1, current - 1), Math.max(1, total - 2))
  if (start > 1) pages.push(1)
  if (start > 3) pages.push('start')
  if (start === 3) pages.push(2)
  for (let n = start; n <= Math.min(start + 2, total); n++) pages.push(n)
  if (start + 4 === total) pages.push(total - 1)
  if (start + 4 < total) pages.push('end')
  if (start + 2 < total) pages.push(total)
  function item(type: 'previous' | 'next' | 'page', page: number) {
    const inactive = disabled || page < 1 || page > total
    const label = getLabel(type, Math.min(total, Math.max(1, page)))
    const content =
      type === 'page' ? (
        page
      ) : (
        <Glyph path={type === 'previous' ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'} />
      )
    const active = page === current && type === 'page'
    const common = {
      'aria-label': label,
      'aria-current': active ? ('page' as const) : undefined,
      className: 'fc-reset fc-focus fc-page',
    }
    if (href && !inactive)
      return (
        <a key={type + page} {...common} href={href(page)}>
          {content}
        </a>
      )
    return (
      <button
        key={type + page}
        type="button"
        {...common}
        disabled={inactive}
        onClick={() => select(page)}
      >
        {content}
      </button>
    )
  }
  return (
    <nav aria-label="Pagination" {...props} className={cx('fc-type fc-pages', className)}>
      {item('previous', current - 1)}
      {pages.map((page) =>
        typeof page === 'number' ? (
          item('page', page)
        ) : (
          <span key={page} aria-hidden>
            …
          </span>
        ),
      )}
      {item('next', current + 1)}
    </nav>
  )
}
