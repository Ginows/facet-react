import { type ControlSize, type StatusVariant } from './variants.js'
import { Optics } from './optics.js'
import { forwardRef } from 'react'
import type {
  ComponentPropsWithoutRef as Props,
  ReactElement,
  ReactNode,
  CSSProperties,
} from 'react'
import { cx } from './internal.js'

export interface ButtonProps extends Props<'button'> {
  /** Glass is also available under the original primary name. */
  variant?: 'primary' | 'glass' | 'solid' | 'secondary' | 'soft' | 'ghost' | 'danger'
  size?: ControlSize
  /** Keep the label visible while preventing duplicate actions. */
  loading?: boolean
  fullWidth?: boolean
}
export const Button = /* @__PURE__ */ forwardRef<HTMLButtonElement, ButtonProps>(function Button(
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
      data-variant={variant === 'glass' ? 'primary' : variant}
      data-size={size}
      className={cx('fc-button', fullWidth && 'fc-wide', className)}
    >
      {(variant === 'primary' || variant === 'glass') && <Optics pointer />}
      {loading && <Spinner aria-hidden="true" />}
      {children}
    </button>
  )
})
export interface IconButtonProps extends Omit<ButtonProps, 'children'> {
  'aria-label': string
  children: ReactNode
}
export const IconButton = /* @__PURE__ */ forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton({ className, variant = 'ghost', children, ...props }, ref) {
    return (
      <Button ref={ref} className={cx('fc-icon', className)} variant={variant} {...props}>
        {!props.loading && children}
      </Button>
    )
  },
)
export function Spinner({ className, ...rest }: Props<'span'>) {
  return (
    <span role="status" aria-label="Loading" {...rest} className={cx('fc-spinner', className)} />
  )
}
export interface GlassBackgroundProps extends Props<'div'> {
  /** CSS background shorthand or a decorative, centered cover video. */
  background: string | ReactElement<Props<'video'>, 'video'>
}
/** Give glass buttons a background they can refract directly on Safari and Firefox. */
export const GlassBackground = /* @__PURE__ */ forwardRef<HTMLDivElement, GlassBackgroundProps>(
  function GlassBackground({ background, children, className, style, ...rest }, ref) {
    const art = typeof background === 'string'
    return (
      <div
        {...rest}
        ref={ref}
        className={cx('fc-glass-background', className)}
        style={art ? ({ ...style, '--fc-art': background } as CSSProperties) : style}
      >
        <span className="fc-art" aria-hidden="true">
          {art ? null : background}
        </span>
        {children}
      </div>
    )
  },
)
export interface CardProps extends Props<'div'> {
  variant?: 'raised' | 'outline' | 'soft' | 'plain' | 'glass'
  padding?: CSSProperties['padding']
}
export const Card = /* @__PURE__ */ forwardRef<HTMLDivElement, CardProps>(function Card(
  { className, variant = 'raised', padding, style, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      {...rest}
      data-variant={variant}
      style={{ padding, ...style }}
      className={cx('fc-card', className)}
    />
  )
})
export type Tone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger'
export interface BadgeProps extends Props<'span'> {
  tone?: Tone
  variant?: StatusVariant
}
export function Badge({ tone = 'neutral', variant = 'soft', className, ...rest }: BadgeProps) {
  return (
    <span {...rest} data-variant={variant} data-tone={tone} className={cx('fc-badge', className)} />
  )
}
export interface AlertProps extends Props<'div'> {
  tone?: Tone
  variant?: StatusVariant
}
export function Alert({ tone = 'accent', variant = 'soft', className, ...rest }: AlertProps) {
  return (
    <div
      role={tone === 'danger' ? 'alert' : 'status'}
      {...rest}
      data-variant={variant}
      data-tone={tone}
      className={cx('fc-alert', className)}
    />
  )
}
export interface AvatarProps extends Props<'span'> {
  name: string
  src?: string
  shape?: 'rounded' | 'circle' | 'square'
  size?: ControlSize
}
export function Avatar({
  name,
  src,
  size = 'md',
  shape = 'rounded',
  className,
  ...rest
}: AvatarProps) {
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
      data-shape={shape}
      data-size={size}
      className={cx('fc-avatar', className)}
    >
      {initials}
      {src && <span aria-hidden style={{ backgroundImage: 'url(' + JSON.stringify(src) + ')' }} />}
    </span>
  )
}
export interface ProgressProps extends Props<'progress'> {
  variant?: 'gradient' | 'solid'
  'aria-label': string
  size?: ControlSize
  tone?: Tone
}
export function Progress({
  variant = 'gradient',
  className,
  size = 'md',
  tone = 'accent',
  max = 100,
  ...rest
}: ProgressProps) {
  return (
    <progress
      data-variant={variant}
      max={max}
      data-tone={tone}
      data-size={size}
      {...rest}
      className={cx('fc-progress', className)}
    />
  )
}
export interface TableProps extends Props<'table'> {
  density?: 'compact' | 'comfortable' | 'spacious'
  variant?: 'lines' | 'striped' | 'plain'
}
export const Table = /* @__PURE__ */ forwardRef<HTMLTableElement, TableProps>(function Table(
  { className, density = 'comfortable', variant = 'lines', ...props },
  ref,
) {
  return (
    <div className="fc-scroll">
      <table
        {...props}
        data-variant={variant}
        data-density={density}
        className={cx('fc-table', className)}
        ref={ref}
      />
    </div>
  )
})
