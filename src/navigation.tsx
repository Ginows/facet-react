import type { SurfaceVariant } from './variants.js'
import type { ComponentPropsWithoutRef as Props, ReactNode } from 'react'
import { cx, Glyph } from './internal.js'

export interface NavLink extends Omit<Props<'a'>, 'children'> {
  label: ReactNode
  href: string
  icon?: ReactNode
}
export interface NavProps extends Omit<Props<'nav'>, 'children'> {
  variant?: SurfaceVariant
  'aria-label': string
  items: readonly NavLink[]
  /** Href of the active link. */
  current?: string
}
function Nav({ items, current, variant = 'solid', className, ...rest }: NavProps) {
  return (
    <nav {...rest} data-variant={variant} className={cx('fc-links fc-type', className)}>
      {items.map(({ label, href, icon, className, ...link }) => (
        <a
          key={href}
          href={href}
          aria-current={href === current ? 'page' : undefined}
          className={cx('fc-focus', className)}
          {...link}
        >
          {icon}
          {label}
        </a>
      ))}
    </nav>
  )
}
export function Sidebar({ className, ...props }: NavProps) {
  return <Nav {...props} className={cx('fc-sidebar', className)} />
}
export function BottomNavigation({ className, ...props }: NavProps) {
  return <Nav {...props} className={cx('fc-bottom-nav', className)} />
}

export interface BreadcrumbsProps extends Omit<Props<'nav'>, 'children'> {
  items: readonly { label: ReactNode; href?: string }[]
  separator?: ReactNode
}
export function Breadcrumbs({
  items,
  separator = <Glyph path="m9 6 6 6-6 6" />,
  className,
  ...rest
}: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" {...rest} className={cx('fc-type fc-crumbs', className)}>
      <ol>
        {items.map(({ label, href }, i) => {
          const current = i === items.length - 1 ? 'page' : undefined
          return (
            <li key={i}>
              {i > 0 && (
                <span className="fc-crumb-divider" aria-hidden>
                  {separator}
                </span>
              )}
              {href ? (
                <a href={href} className="fc-focus" aria-current={current}>
                  {label}
                </a>
              ) : (
                <span aria-current={current}>{label}</span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export interface StepperProps extends Omit<Props<'ol'>, 'children'> {
  /** Zero-based current step. Set it to the length to mark all steps complete. */
  current: number
  steps: readonly { label: ReactNode; description?: ReactNode; href?: string }[]
  orientation?: 'horizontal' | 'vertical'
  completedLabel?: string
}
export function Stepper({
  steps,
  current,
  orientation = 'horizontal',
  completedLabel = 'Completed',
  className,
  ...rest
}: StepperProps) {
  return (
    <ol
      role="list"
      aria-label="Steps"
      {...rest}
      className={cx('fc-steps fc-type', className)}
      data-axis={orientation}
    >
      {steps.map(({ label, description, href }, i) => {
        const done = i < current
        return (
          <li
            key={i}
            data-done={done || undefined}
            aria-current={i === current ? 'step' : undefined}
          >
            <span className="fc-step-index">
              {done ? (
                <>
                  <Glyph path="m5 12 4 4L19 6" />
                  <span className="fc-sr">{completedLabel}</span>
                </>
              ) : (
                i + 1
              )}
            </span>
            <div>
              {href ? (
                <a href={href} className="fc-focus fc-link">
                  {label}
                </a>
              ) : (
                label
              )}
              {description != null && <div className="fc-note">{description}</div>}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
