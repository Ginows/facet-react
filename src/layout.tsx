import type { SurfaceVariant } from './variants.js'
import { forwardRef } from 'react'
import type { ComponentPropsWithoutRef as Props, CSSProperties as CSS, ReactNode } from 'react'
import { cx } from './internal.js'

type Block = Props<'div'>
type Space = string | number
type Align = CSS['alignItems']
const length = (size: Space) => (typeof size === 'number' ? size + 'px' : size)

/** A width-limited page or section with responsive inline padding. */
export interface ContainerProps extends Block {
  maxWidth?: Space
  gutter?: Space
}
export const Container = /* @__PURE__ */ forwardRef<HTMLDivElement, ContainerProps>(
  function Container(
    { maxWidth = 1200, gutter = 'clamp(16px,4vw,48px)', className, style, ...rest },
    ref,
  ) {
    return (
      <div
        ref={ref}
        {...rest}
        className={cx('fc-container', className)}
        style={{ maxWidth, paddingInline: gutter, ...style }}
      />
    )
  },
)

export interface BoxProps extends Block {
  as?: 'div' | 'article' | 'section' | 'aside' | 'header' | 'footer' | 'main' | 'nav'
  padding?: Space
  background?: 'surface' | 'wash' | 'bg'
  rounded?: boolean
}
export function Box({
  as: Element = 'div',
  padding,
  background,
  rounded,
  className,
  style,
  ...rest
}: BoxProps) {
  return (
    <Element
      {...rest}
      className={cx('fc-box', className)}
      style={{
        padding,
        background: background && 'var(--facet-' + background + ')',
        borderRadius: rounded ? 'var(--facet-panel-radius)' : undefined,
        ...style,
      }}
    />
  )
}

export interface FlexProps extends Block {
  gap?: Space
  align?: Align
  justify?: CSS['justifyContent']
  wrap?: boolean
  direction?: CSS['flexDirection']
}
export const Flex = /* @__PURE__ */ forwardRef<HTMLDivElement, FlexProps>(function Flex(
  {
    gap = 12,
    align = 'center',
    justify,
    wrap = false,
    direction = 'row',
    style,
    className,
    ...rest
  },
  ref,
) {
  return (
    <div
      ref={ref}
      {...rest}
      className={cx('fc-flex', className)}
      style={{
        gap,
        alignItems: align,
        justifyContent: justify,
        flexDirection: direction,
        flexWrap: wrap ? 'wrap' : 'nowrap',
        ...style,
      }}
    />
  )
})
export const Stack = /* @__PURE__ */ forwardRef<HTMLDivElement, FlexProps>(
  function Stack(props, ref) {
    return <Flex ref={ref} gap={16} direction="column" align="stretch" {...props} />
  },
)

export type ResponsiveCount =
  number | { base: number; sm?: number; md?: number; lg?: number; xl?: number }
function counts(kind: 'cols' | 'span', input: ResponsiveCount): CSS {
  const n = typeof input === 'number' ? { base: input } : input
  const vars: Record<string, number> = {}
  let last = 1
  for (const breakpoint of ['base', 'sm', 'md', 'lg', 'xl'] as const) {
    const next = n[breakpoint]
    if (next !== undefined && Number.isFinite(next)) last = Math.max(1, Math.floor(next))
    vars['--fc-' + kind + '-' + breakpoint] = last
  }
  return vars as CSS
}

export interface GridProps extends Block {
  /** Choose fixed tracks at viewport breakpoints. Omit for a fluid grid. */
  columns?: ResponsiveCount
  /** Minimum width per cell in the fluid grid. Numbers are CSS pixels. */
  min?: Space
  gap?: Space
  align?: Align
}
export const Grid = /* @__PURE__ */ forwardRef<HTMLDivElement, GridProps>(function Grid(
  { columns, min = 240, gap = 16, align, className, style, ...rest },
  ref,
) {
  const tracks =
    columns !== undefined ? counts('cols', columns) : ({ '--fc-cell': length(min) } as CSS)
  return (
    <div
      ref={ref}
      {...rest}
      data-fluid={columns === undefined || undefined}
      className={cx('fc-grid', className)}
      style={{ ...tracks, gap, alignItems: align, ...style }}
    />
  )
})

export interface GridItemProps extends Block {
  /** Use "full" to cross every track. Numeric spans are clamped to explicit columns. */
  span?: ResponsiveCount | 'full'
  rows?: number
}
export const GridItem = /* @__PURE__ */ forwardRef<HTMLDivElement, GridItemProps>(function GridItem(
  { span = 1, rows, style, className, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      {...rest}
      className={cx('fc-grid-cell', className)}
      style={{
        ...(span === 'full' ? { gridColumn: '1 / -1' } : counts('span', span)),
        gridRow: rows ? 'span ' + Math.max(1, Math.floor(rows)) : undefined,
        ...style,
      }}
    />
  )
})

export interface AspectRatioProps extends Block {
  /** Width divided by height, for example 16 / 9. */
  ratio?: number
}
export const AspectRatio = /* @__PURE__ */ forwardRef<HTMLDivElement, AspectRatioProps>(
  function AspectRatio({ ratio = 1, className, style, ...rest }, ref) {
    return (
      <div
        {...rest}
        ref={ref}
        className={cx('fc-aspect', className)}
        style={{ aspectRatio: ratio, ...style }}
      />
    )
  },
)

export interface ScrollAreaProps extends Block {
  'aria-label': string
  maxHeight?: Space
  axis?: 'horizontal' | 'vertical' | 'both'
}
export const ScrollArea = /* @__PURE__ */ forwardRef<HTMLDivElement, ScrollAreaProps>(
  function ScrollArea({ maxHeight = 320, axis = 'vertical', style, className, ...rest }, ref) {
    return (
      <div
        role="region"
        tabIndex={0}
        ref={ref}
        {...rest}
        data-axis={axis}
        style={{ maxHeight, ...style }}
        className={cx('fc-scrollarea', className)}
      />
    )
  },
)

export interface SeparatorProps extends Omit<Block, 'children'> {
  orientation?: 'vertical' | 'horizontal'
  decorative?: boolean
}
export function Separator({
  orientation = 'horizontal',
  decorative = false,
  className,
  ...rest
}: SeparatorProps) {
  return (
    <div
      {...rest}
      role={decorative ? 'presentation' : 'separator'}
      aria-orientation={decorative ? undefined : orientation}
      data-axis={orientation}
      className={cx('fc-separator', className)}
    />
  )
}

export interface SurfaceProps extends Block {
  variant?: SurfaceVariant
  elevation?: 'flat' | 'raised' | 'floating'
  padding?: Space
}
export const Surface = /* @__PURE__ */ forwardRef<HTMLDivElement, SurfaceProps>(function Surface(
  { variant = 'solid', elevation = 'flat', padding = 16, style, className, ...rest },
  ref,
) {
  return (
    <div
      {...rest}
      ref={ref}
      data-variant={variant}
      data-elevation={elevation}
      className={cx('fc-surface', className)}
      style={{ padding, ...style }}
    />
  )
})

export interface AppShellProps extends Block {
  header?: ReactNode
  sidebar?: ReactNode
  footer?: ReactNode
  sidebarWidth?: Space
  /** Optionally give a skip link a target on the main landmark. */
  mainId?: string
}
export function AppShell({
  header,
  sidebar,
  footer,
  sidebarWidth = 240,
  mainId,
  className,
  children,
  style,
  ...rest
}: AppShellProps) {
  const sizing = { '--fc-side-width': length(sidebarWidth) } as CSS
  return (
    <div {...rest} className={cx('fc-shell', className)} style={{ ...sizing, ...style }}>
      {header}
      <div className="fc-shell-body">
        {sidebar && <div className="fc-shell-side">{sidebar}</div>}
        <main id={mainId}>{children}</main>
      </div>
      {footer}
    </div>
  )
}

export interface AppBarProps extends Props<'header'> {
  variant?: SurfaceVariant
  actions?: ReactNode
  sticky?: boolean
}
export function AppBar({
  actions,
  children,
  sticky,
  variant = 'solid',
  className,
  ...rest
}: AppBarProps) {
  return (
    <header
      {...rest}
      data-variant={variant}
      data-sticky={sticky || undefined}
      className={cx('fc-appbar', className)}
    >
      {children}
      {actions && <div className="fc-appbar-actions">{actions}</div>}
    </header>
  )
}
