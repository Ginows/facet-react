'use client'
import type { ReactNode, Key } from 'react'
import { useMemo, useState } from 'react'
import { cx, Glyph } from './internal.js'
import { Pagination } from './pagination.js'
import { Table, type TableProps } from './surfaces.js'
import { useValue } from './state.js'

type ColumnKey<Row> = Extract<keyof Row, string>
export interface DataColumn<Row> {
  key: ColumnKey<Row>
  header: ReactNode
  /** Controls sorting. A custom comparator receives the full two rows. */
  sortable?: boolean | ((a: Row, b: Row) => number)
  render?: (row: Row) => ReactNode
  align?: 'start' | 'center' | 'end'
}
export interface TableSort<Row> {
  key: ColumnKey<Row>
  direction: 'ascending' | 'descending'
}
export interface DataTableProps<Row> extends Omit<TableProps, 'children'> {
  rows: readonly Row[]
  columns: readonly DataColumn<Row>[]
  rowKey: ColumnKey<Row> | ((row: Row) => Key)
  caption: ReactNode
  empty?: ReactNode
  /** Leave unset to show all rows. */
  pageSize?: number
  sort?: TableSort<Row> | null
  defaultSort?: TableSort<Row> | null
  onSortChange?: (sort: TableSort<Row> | null) => void
  locale?: string
}
export function DataTable<Row>({
  rows,
  columns,
  rowKey,
  caption,
  empty = 'No results',
  sort,
  defaultSort = null,
  onSortChange,
  pageSize,
  locale = 'en',
  className,
  ...props
}: DataTableProps<Row>) {
  const [order, setOrder] = useValue(sort, defaultSort, onSortChange)
  const [page, setPage] = useState(1)
  const sorted = useMemo(() => {
    const column = columns.find((c) => c.key === order?.key)
    if (!order || !column?.sortable) return rows
    const dir = order.direction === 'ascending' ? 1 : -1
    const compare = new Intl.Collator(locale, { numeric: true, sensitivity: 'base' }).compare
    return [...rows].sort((a, b) => {
      if (typeof column.sortable === 'function') return dir * column.sortable(a, b)
      const left = a[order.key],
        right = b[order.key]
      if (left == null || right == null) return left == null ? (right == null ? 0 : 1) : -1
      if (typeof left === 'number' && typeof right === 'number') return dir * (left - right)
      if (left instanceof Date && right instanceof Date)
        return dir * (left.getTime() - right.getTime())
      return dir * compare(String(left), String(right))
    })
  }, [columns, rows, order, locale])
  const perPage = pageSize && pageSize >= 1 ? Math.floor(pageSize) : Math.max(1, rows.length)
  const total = Math.ceil(rows.length / perPage),
    active = Math.max(1, Math.min(page, total))
  const visible = sorted.slice((active - 1) * perPage, active * perPage)
  return (
    <div className="fc-data">
      <Table {...props} className={cx('fc-data-table', className)}>
        <caption>{caption}</caption>
        <thead>
          <tr>
            {columns.map(({ key, header, sortable, align }) => {
              const direction = order?.key === key ? order.direction : undefined
              return (
                <th scope="col" style={{ textAlign: align }} key={key} aria-sort={direction}>
                  {sortable ? (
                    <button
                      className="fc-reset fc-focus fc-sort"
                      type="button"
                      onClick={() => {
                        setPage(1)
                        setOrder(
                          direction === 'descending'
                            ? null
                            : { key, direction: direction ? 'descending' : 'ascending' },
                        )
                      }}
                    >
                      {header}
                      <Glyph
                        path={
                          direction === 'ascending'
                            ? 'M12 19V5M5 12l7-7 7 7'
                            : direction === 'descending'
                              ? 'M12 5v14m-7-7 7 7 7-7'
                              : 'm8 10 4-5 4 5m-8 4 4 5 4-5'
                        }
                      />
                    </button>
                  ) : (
                    header
                  )}
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {visible.map((row) => (
            <tr key={typeof rowKey === 'function' ? rowKey(row) : String(row[rowKey])}>
              {columns.map(({ key, render, align }) => (
                <td key={key} style={{ textAlign: align }}>
                  {render ? render(row) : String(row[key] ?? '')}
                </td>
              ))}
            </tr>
          ))}
          {!rows.length && (
            <tr>
              <td colSpan={columns.length} className="fc-data-empty">
                {empty}
              </td>
            </tr>
          )}
        </tbody>
      </Table>
      {total > 1 && (
        <Pagination
          className="fc-data-pages"
          count={total}
          value={active}
          onValueChange={setPage}
        />
      )}
    </div>
  )
}
