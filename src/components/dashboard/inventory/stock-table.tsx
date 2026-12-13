import type { Product } from '@shared/types'

import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { money, num, type StockStatus, statusLabel, stockStatus } from '@/lib/inventory'

const badgeVariant = { out: 'destructive', low: 'secondary', ok: 'outline' } as const

// Цвет числа остатка: красный — нет, оранжевый — мало
const stockColor: Record<StockStatus, string> = {
  out: 'font-semibold text-red-600 dark:text-red-400',
  low: 'font-semibold text-amber-600 dark:text-amber-400',
  ok: '',
}

const head = 'font-semibold text-indigo-700 dark:text-indigo-300'

/** Строка таблицы: один товар. */
function StockTableRow({ product: p }: { product: Product }) {
  const status = stockStatus(p)

  return (
    <TableRow>
      <TableCell className="font-mono text-xs text-indigo-600 dark:text-indigo-400">{p.sku}</TableCell>
      <TableCell>
        <span className="font-medium">{p.name}</span>
        <span className="ml-2 text-xs text-muted-foreground">{p.brand}</span>
      </TableCell>
      <TableCell>{p.category}</TableCell>
      <TableCell className={`text-right tabular-nums ${stockColor[status]}`}>
        {num.format(p.stock)}
        <span className="text-xs text-muted-foreground"> / {p.minStock}</span>
      </TableCell>
      <TableCell className="text-right tabular-nums">{money.format(p.price)}</TableCell>
      <TableCell className="text-right tabular-nums">{money.format(p.stock * p.cost)}</TableCell>
      <TableCell>
        <Badge variant={badgeVariant[status]}>{statusLabel[status]}</Badge>
      </TableCell>
    </TableRow>
  )
}

/** Таблица остатков: шапка, строки и пустое состояние. */
export function StockTable({ products }: { products: Product[] }) {
  return (
    <Table>
      <TableHeader className="bg-indigo-50 dark:bg-indigo-950/40">
        <TableRow>
          <TableHead className={head}>Артикул</TableHead>
          <TableHead className={head}>Товар</TableHead>
          <TableHead className={head}>Категория</TableHead>
          <TableHead className={`${head} text-right`}>Остаток</TableHead>
          <TableHead className={`${head} text-right`}>Цена</TableHead>
          <TableHead className={`${head} text-right`}>Стоимость</TableHead>
          <TableHead className={head}>Статус</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {products.map((p) => (
          <StockTableRow key={p.sku} product={p} />
        ))}
        {products.length === 0 && (
          <TableRow>
            <TableCell colSpan={7} className="py-8 text-center text-muted-foreground">
              Ничего не найдено
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  )
}
