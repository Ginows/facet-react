import { Optics } from './optics.js'
import { forwardRef } from 'react'
import type { ComponentPropsWithoutRef as Props, ReactNode } from 'react'
import { cx } from './internal.js'

export interface ButtonProps extends Props<'button'> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  /** Keep the label visible while preventing duplicate actions. */
  loading?: boolean
  fullWidth?: boolean
}
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    type = 'button',
    loading = false,
    fullWidth = false,
    disabled,
    className,
    children,
    ...rest
  },
  ref,
) {
  return (
    <button
      {...rest}
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      data-variant={variant}
      data-size={size}
      className={cx('fc-button', fullWidth && 'fc-wide', className)}
    >
      {variant === 'primary' && <Optics pointer />}
      {loading && <Spinner aria-hidden="true" />}
      {children}
    </button>
  )
})
export interface IconButtonProps extends Omit<ButtonProps, 'children'> {
  'aria-label': string
  children: ReactNode
}
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { className, variant = 'ghost', children, ...props },
  ref,
) {
  return (
    <Button ref={ref} className={cx('fc-icon', className)} variant={variant} {...props}>
      {!props.loading && children}
    </Button>
  )
})
export function Spinner({ className, ...rest }: Props<'span'>) {
  return (
    <span role="status" aria-label="Loading" {...rest} className={cx('fc-spinner', className)} />
  )
}
export const Card = forwardRef<HTMLDivElement, Props<'div'>>(function Card(
  { className, ...rest },
  ref,
) {
  return <div ref={ref} {...rest} className={cx('fc-card', className)} />
})
export type Tone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger'
export interface BadgeProps extends Props<'span'> {
  tone?: Tone
}
export function Badge({ tone = 'neutral', className, ...rest }: BadgeProps) {
  return <span {...rest} data-tone={tone} className={cx('fc-badge', className)} />
}
export interface AlertProps extends Props<'div'> {
  tone?: Tone
}
export function Alert({ tone = 'accent', className, ...rest }: AlertProps) {
  return (
    <div
      role={tone === 'danger' ? 'alert' : 'status'}
      {...rest}
      data-tone={tone}
      className={cx('fc-alert', className)}
    />
  )
}
export interface AvatarProps extends Props<'span'> {
  name: string
  src?: string
  size?: 'sm' | 'md' | 'lg'
}
export function Avatar({ name, src, size = 'md', className, ...rest }: AvatarProps) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((s) => Array.from(s)[0])
    .join('')
    .toUpperCase()
  return (
    <span
      role="img"
      aria-label={name}
      {...rest}
      data-size={size}
      className={cx('fc-avatar', className)}
    >
      {initials}
      {src && <span aria-hidden style={{ backgroundImage: 'url(' + JSON.stringify(src) + ')' }} />}
    </span>
  )
}
export interface ProgressProps extends Props<'progress'> {
  'aria-label': string
}
export function Progress({ className, max = 100, ...rest }: ProgressProps) {
  return <progress max={max} {...rest} className={cx('fc-progress', className)} />
}
export const Table = forwardRef<HTMLTableElement, Props<'table'>>(function Table(
  { className, ...props },
  ref,
) {
  return (
    <div className="fc-scroll">
      <table {...props} className={cx('fc-table', className)} ref={ref} />
    </div>
  )
})
