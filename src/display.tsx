import { forwardRef } from 'react'
import type { ComponentPropsWithoutRef as Props, ReactNode, CSSProperties as CSS } from 'react'
import { cx, Glyph } from './internal.js'
import { Badge, type Tone, type BadgeProps } from './surfaces.js'
import { Grid, type GridProps } from './layout.js'

export interface TextProps extends Props<'span'> {
  as?: 'p' | 'span' | 'div' | 'strong' | 'small'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  tone?: Tone | 'muted'
  weight?: CSS['fontWeight']
  truncate?: boolean
}
export function Text({
  as: Element = 'span',
  tone,
  size = 'md',
  weight,
  truncate,
  style,
  className,
  ...rest
}: TextProps) {
  return (
    <Element
      {...rest}
      className={cx('fc-type fc-text', className)}
      data-size={size}
      data-tone={tone}
      data-truncate={truncate || undefined}
      style={{ fontWeight: weight, ...style }}
    />
  )
}

export interface HeadingProps extends Props<'h2'> {
  level?: 1 | 2 | 3 | 4 | 5 | 6
  size?: 'sm' | 'md' | 'lg' | 'xl'
}
export function Heading({ level = 2, size = 'md', className, ...rest }: HeadingProps) {
  const Element = ('h' + level) as 'h2'
  return <Element {...rest} className={cx('fc-type fc-heading', className)} data-size={size} />
}

export const Link = /* @__PURE__ */ forwardRef<HTMLAnchorElement, Props<'a'>>(function Link(
  { className, ...rest },
  ref,
) {
  return <a ref={ref} {...rest} className={cx('fc-focus fc-link', className)} />
})

export function Kbd({ className, ...props }: Props<'kbd'>) {
  return <kbd className={cx('fc-kbd', className)} {...props} />
}

export interface IndicatorProps extends Props<'span'> {
  count?: number
  /** Counts above this limit display a plus sign. */
  max?: number
  showZero?: boolean
  tone?: Tone
  /** Spoken status for a dot, or a more useful description of the count. */
  label?: string
}
export function Indicator({
  count,
  max = 99,
  showZero = false,
  tone = 'danger',
  label,
  children,
  className,
  ...rest
}: IndicatorProps) {
  const visible = count === undefined || count > 0 || (showZero && count === 0)
  return (
    <span {...rest} className={cx('fc-indicator', className)}>
      {children}
      {visible && (
        <span
          className="fc-type fc-indicator-mark"
          data-tone={tone}
          data-dot={count === undefined || undefined}
          role={label ? 'img' : undefined}
          aria-label={label}
          aria-hidden={(!label && count === undefined) || undefined}
        >
          {count !== undefined && (count > max ? max + '+' : count)}
        </span>
      )}
    </span>
  )
}

export interface TagProps extends BadgeProps {
  onRemove?: () => void
  removeLabel?: string
}
export function Tag({
  children,
  tone = 'neutral',
  onRemove,
  removeLabel,
  className,
  ...rest
}: TagProps) {
  return (
    <Badge {...rest} tone={tone} className={cx('fc-tag', className)}>
      {children}
      {onRemove && (
        <button
          type="button"
          className="fc-reset fc-focus fc-tag-remove"
          onClick={onRemove}
          aria-label={
            removeLabel ?? (typeof children === 'string' ? 'Remove ' + children : 'Remove tag')
          }
        >
          <Glyph path="M6 6l12 12M6 18 18 6" />
        </button>
      )}
    </Badge>
  )
}

export interface ListProps extends Props<'ul'> {
  divided?: boolean
}
export function List({ divided = true, className, ...rest }: ListProps) {
  return (
    <ul
      role="list"
      {...rest}
      className={cx('fc-list fc-type', className)}
      data-divided={divided || undefined}
    />
  )
}
export interface ListItemProps extends Props<'li'> {
  leading?: ReactNode
  trailing?: ReactNode
  description?: ReactNode
}
export function ListItem({
  leading,
  trailing,
  children,
  description,
  className,
  ...rest
}: ListItemProps) {
  return (
    <li {...rest} className={cx('fc-list-item', className)}>
      {leading}
      <div className="fc-list-main">
        {children}
        {description != null && <div className="fc-note">{description}</div>}
      </div>
      {trailing}
    </li>
  )
}

export interface DescriptionListProps extends Omit<Props<'dl'>, 'children'> {
  items: readonly { label: ReactNode; value: ReactNode }[]
  layout?: 'stacked' | 'inline'
}
export function DescriptionList({
  items,
  layout = 'inline',
  className,
  ...rest
}: DescriptionListProps) {
  return (
    <dl {...rest} data-layout={layout} className={cx('fc-type fc-descriptions', className)}>
      {items.map((item, i) => (
        <div key={i}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}
export interface StatProps extends Omit<Props<'div'>, 'children'> {
  label: ReactNode
  value: ReactNode
  detail?: ReactNode
  tone?: Tone
}
export function Stat({ label, value, detail, tone, className, ...rest }: StatProps) {
  return (
    <div {...rest} className={cx('fc-type fc-stat', className)}>
      <div className="fc-note">{label}</div>
      <div className="fc-stat-value">{value}</div>
      {detail != null && (
        <Text tone={tone ?? 'muted'} size="sm" weight={650}>
          {detail}
        </Text>
      )}
    </div>
  )
}

export interface TimelineProps extends Omit<Props<'ol'>, 'children'> {
  items: readonly { label: ReactNode; time?: ReactNode; detail?: ReactNode; tone?: Tone }[]
}
export function Timeline({ items, className, ...rest }: TimelineProps) {
  return (
    <ol role="list" {...rest} className={cx('fc-type fc-timeline', className)}>
      {items.map(({ label, time, detail, tone = 'accent' }, i) => (
        <li data-tone={tone} key={i}>
          <div className="fc-timeline-head">
            {label}
            {time != null && <span className="fc-note">{time}</span>}
          </div>
          {detail != null && <div className="fc-note">{detail}</div>}
        </li>
      ))}
    </ol>
  )
}

export type ImageGridProps = Omit<GridProps, 'children'> & {
  images: readonly (Props<'img'> & { src: string; alt: string })[]
  ratio?: number
}
export function ImageGrid({ images, ratio = 1, className, ...rest }: ImageGridProps) {
  return (
    <Grid gap={8} min={128} {...rest} className={cx('fc-image-grid', className)}>
      {images.map(({ src, alt, style, ...img }, i) => (
        <img
          key={i}
          alt={alt}
          src={src}
          loading="lazy"
          {...img}
          style={{ aspectRatio: ratio, ...style }}
        />
      ))}
    </Grid>
  )
}

export interface SkeletonProps extends Omit<Props<'span'>, 'children'> {
  width?: CSS['width']
  height?: CSS['height']
  circle?: boolean
  /** Give one skeleton in a group a label. Leave repetitions decorative. */
  label?: string
}
export function Skeleton({
  width = '100%',
  height = '1em',
  label,
  circle,
  className,
  style,
  ...rest
}: SkeletonProps) {
  return (
    <span
      {...rest}
      className={cx('fc-skeleton', className)}
      role={label ? 'status' : undefined}
      aria-hidden={!label || undefined}
      aria-label={label}
      style={{
        width: circle ? height : width,
        height,
        borderRadius: circle ? '50%' : undefined,
        ...style,
      }}
    />
  )
}

export interface BackdropProps extends Omit<Props<'div'>, 'children'> {
  /** Soften the detail behind a temporary layer, or just reduce its brightness. */
  variant?: 'dim' | 'blur'
}
/** Visual dimmer only. Use Dialog for focus management or an interactive modal. */
export function Backdrop({ variant = 'dim', className, ...rest }: BackdropProps) {
  return (
    <div {...rest} aria-hidden data-variant={variant} className={cx('fc-backdrop', className)} />
  )
}

export interface EmptyStateProps extends Omit<Props<'div'>, 'title'> {
  title: ReactNode
  description?: ReactNode
  icon?: ReactNode
}
export function EmptyState({
  title,
  description,
  icon,
  children,
  className,
  ...rest
}: EmptyStateProps) {
  return (
    <div {...rest} className={cx('fc-type fc-empty', className)}>
      {icon && (
        <div className="fc-empty-icon" aria-hidden>
          {icon}
        </div>
      )}
      <strong>{title}</strong>
      {description != null && <div className="fc-empty-description">{description}</div>}
      {children}
    </div>
  )
}

export interface ResultProps extends EmptyStateProps {
  tone?: Exclude<Tone, 'neutral'>
}
const symbols = {
  success: 'M4 13l5 5L20 6',
  danger: 'M6 6l12 12M6 18 18 6',
  warning: 'M12 5v9M12 18v1',
  accent: 'M12 11v7M12 6v.5',
}
export function Result({ tone = 'success', icon, className, ...rest }: ResultProps) {
  return (
    <EmptyState
      role={tone === 'danger' ? 'alert' : 'status'}
      className={cx('fc-result', className)}
      data-tone={tone}
      icon={icon ?? <Glyph path={symbols[tone]} />}
      {...rest}
    />
  )
}
