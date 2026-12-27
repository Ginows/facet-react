'use client'
import { useRef, useState } from 'react'
import type { ReactNode, KeyboardEvent, ComponentPropsWithoutRef as Props } from 'react'
import { useDirection } from '@radix-ui/react-direction'
import { useValue, type Controlled } from './state.js'
import { cx, Glyph } from './internal.js'
export interface TreeNode {
  value: string
  label: string
  icon?: ReactNode
  disabled?: boolean
  children?: readonly TreeNode[]
}
export interface TreeProps
  extends Omit<Props<'ul'>, 'defaultValue' | 'children' | 'dir'>, Controlled<string> {
  'aria-label': string
  items: readonly TreeNode[]
  expanded?: string[]
  defaultExpanded?: string[]
  onExpandedChange?: (keys: string[]) => void
  dir?: 'ltr' | 'rtl'
}
interface Row {
  node: TreeNode
  parent?: string
  depth: number
  index: number
  total: number
}
function flatten(
  items: readonly TreeNode[],
  open: Set<string>,
  rows: Row[] = [],
  parent?: string,
  depth = 1,
) {
  for (const [i, node] of items.entries()) {
    rows.push({ node, parent, depth, index: i + 1, total: items.length })
    if (node.children && open.has(node.value))
      flatten(node.children, open, rows, node.value, depth + 1)
  }
  return rows
}

/** Single selection with independent expansion and roving keyboard focus. */
export function Tree({
  value,
  defaultValue,
  onValueChange,
  items,
  expanded,
  defaultExpanded = [],
  onExpandedChange,
  dir,
  className,
  ...rest
}: TreeProps) {
  const direction = useDirection(dir)
  const [selected, select] = useValue<string | undefined>(value, defaultValue, (next) => {
    if (next !== undefined) onValueChange?.(next)
  })
  const [opened, expand] = useValue(expanded, defaultExpanded, onExpandedChange)
  const open = new Set(opened)
  const rows = flatten(items, open)
  const elements = useRef(new Map<string, HTMLLIElement>())
  const [focused, remember] = useState<string>()
  const search = useRef({ keys: '', at: 0 })
  const anchor = [focused, selected, rows[0]?.node.value].find((id) =>
    rows.some((row) => row.node.value === id),
  )
  function toggle(key: string) {
    expand(open.has(key) ? opened.filter((v) => v !== key) : [...opened, key])
  }
  function focus(key?: string) {
    if (key !== undefined) elements.current.get(key)?.focus()
  }
  function handle(event: KeyboardEvent, key: string) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.defaultPrevented) return
    const index = rows.findIndex((row) => row.node.value === key)
    const { node, parent } = rows[index]
    const opening = direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
    const closing = direction === 'rtl' ? 'ArrowRight' : 'ArrowLeft'
    switch (event.key) {
      case 'Home':
        focus(rows[0]?.node.value)
        break
      case 'End':
        focus(rows[rows.length - 1]?.node.value)
        break
      case 'ArrowDown':
        focus(rows[index + 1]?.node.value)
        break
      case 'ArrowUp':
        focus(rows[index - 1]?.node.value)
        break
      case opening:
        if (node.children?.length) {
          if (open.has(key)) focus(node.children[0].value)
          else toggle(key)
        }
        break
      case closing:
        if (open.has(key) && node.children?.length) toggle(key)
        else focus(parent)
        break
      case '*':
        expand(
          Array.from(
            new Set([
              ...opened,
              ...rows
                .filter((row) => row.parent === parent && row.node.children?.length)
                .map((row) => row.node.value),
            ]),
          ),
        )
        break
      case 'Enter':
      case ' ':
        if (!node.disabled) select(key)
        if (event.key === 'Enter' && node.children?.length) toggle(key)
        break
      default: {
        if (event.key.length !== 1 || event.nativeEvent.isComposing) return
        const now = event.timeStamp,
          last = search.current
        const letter = event.key.toLocaleLowerCase()
        const keys = now - last.at < 650 && last.keys !== letter ? last.keys + letter : letter
        search.current = { at: now, keys }
        const found = [...rows.slice(index + 1), ...rows.slice(0, index + 1)].find((row) =>
          row.node.label.toLocaleLowerCase().startsWith(keys),
        )
        if (found) focus(found.node.value)
      }
    }
    event.preventDefault()
    event.stopPropagation()
  }
  function render() {
    return rows.map(
      ({ node: { value: key, label, disabled, children, icon }, depth, index, total }) => {
        const branch = !!children?.length
        const isOpen = branch && open.has(key)
        return (
          <li
            key={key}
            role="treeitem"
            aria-level={depth}
            aria-posinset={index}
            aria-setsize={total}
            aria-selected={disabled ? undefined : key === selected}
            aria-disabled={disabled || undefined}
            aria-expanded={branch ? isOpen : undefined}
            ref={(el) => {
              if (el) elements.current.set(key, el)
              else elements.current.delete(key)
            }}
            tabIndex={key === anchor ? 0 : -1}
            onKeyDown={(event) => {
              if (event.target === event.currentTarget) handle(event, key)
            }}
            onFocus={(event) => {
              if (event.target === event.currentTarget) remember(key)
            }}
          >
            <div
              className="fc-tree-row"
              style={{ paddingInlineStart: 8 + (depth - 1) * 18 }}
              onClick={(event) => {
                focus(key)
                if (!disabled && !(event.target as Element).closest('[data-expand]')) select(key)
                if (branch) toggle(key)
              }}
            >
              <span aria-hidden className="fc-tree-arrow" data-expand={branch || undefined}>
                {branch && <Glyph path="m9 6 6 6-6 6" />}
              </span>
              {icon}
              <span>{label}</span>
            </div>
          </li>
        )
      },
    )
  }
  return (
    <ul {...rest} className={cx('fc-type fc-tree', className)} role="tree" dir={direction}>
      {render()}
    </ul>
  )
}
