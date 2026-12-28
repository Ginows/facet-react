'use client'
import type { SurfaceVariant } from './variants.js'
import type { ComponentPropsWithoutRef as Props, ReactNode } from 'react'
import * as M from '@radix-ui/react-dropdown-menu'
import { usePortalTheme } from './theme.js'
import { cx, Glyph } from './internal.js'
import type { NavLink } from './navigation.js'
export interface NavigationMenuProps extends Omit<Props<'nav'>, 'children'> {
  variant?: SurfaceVariant
  'aria-label': string
  current?: string
  items: readonly (NavLink | { label: string; icon?: ReactNode; links: readonly NavLink[] })[]
}
export function NavigationMenu({
  items,
  current,
  variant = 'glass',
  className,
  ...props
}: NavigationMenuProps) {
  const theme = usePortalTheme()
  function link({ href, label, icon, className, ...anchor }: NavLink) {
    return (
      <a
        key={href}
        className={cx('fc-focus', className)}
        aria-current={current === href ? 'page' : undefined}
        href={href}
        {...anchor}
      >
        {icon}
        {label}
      </a>
    )
  }
  return (
    <nav {...props} className={cx('fc-type fc-links fc-navigation', className)}>
      {items.map((item) =>
        'links' in item ? (
          <M.Root key={item.label}>
            <M.Trigger
              className="fc-focus fc-reset"
              data-current={item.links.some((l) => l.href === current) || undefined}
            >
              {item.icon}
              {item.label}
              <Glyph path="m6 9 6 6 6-6" />
            </M.Trigger>
            <M.Portal>
              <M.Content
                className="fc-menu"
                data-variant={variant}
                {...theme}
                sideOffset={6}
                collisionPadding={8}
                align="start"
              >
                {item.links.map((l) => (
                  <M.Item key={l.href} asChild className="fc-item">
                    {link(l)}
                  </M.Item>
                ))}
              </M.Content>
            </M.Portal>
          </M.Root>
        ) : (
          link(item)
        ),
      )}
    </nav>
  )
}
