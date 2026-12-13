import type { ReactNode } from 'react'

/** Прокручиваемый список с разделителями и подписью для пустого состояния. */
export function ProductList({
  children,
  isEmpty,
  emptyText,
}: {
  children: ReactNode
  isEmpty: boolean
  emptyText: string
}) {
  return (
    <ul className="flex max-h-64 flex-col divide-y overflow-y-auto">
      {children}
      {isEmpty && <li className="py-2 text-sm text-muted-foreground">{emptyText}</li>}
    </ul>
  )
}

/** Строка списка: слева название и пояснение, справа значение (`aside`). */
export function ProductListItem({
  title,
  subtitle,
  aside,
}: {
  title: string
  subtitle: string
  aside: ReactNode
}) {
  return (
    <li className="flex items-center justify-between gap-3 py-2 text-sm">
      <div className="min-w-0">
        <p className="truncate font-medium">{title}</p>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </div>
      <div className="shrink-0 tabular-nums">{aside}</div>
    </li>
  )
}
