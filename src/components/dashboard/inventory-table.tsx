import { SearchIcon } from 'lucide-react'
import { useMemo, useState } from 'react'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { num, money, type StockStatus, stockStatus } from '@/lib/inventory'
import type { Product } from '../../../shared/types'
import { subtitleColor } from './styles'

const statusLabel: Record<StockStatus, string> = {
  out: 'Нет в наличии',
  low: 'Мало',
  ok: 'В наличии',
}

const headCls = 'font-semibold text-indigo-700 dark:text-indigo-300'

const stockColor: Record<StockStatus, string> = {
  out: 'font-semibold text-red-600 dark:text-red-400',
  low: 'font-semibold text-amber-600 dark:text-amber-400',
  ok: '',
}

const statusFilterItems = {
  all: 'Любой статус',
  ok: statusLabel.ok,
  low: statusLabel.low,
  out: statusLabel.out,
}

export function InventoryTable({ products }: { products: Product[] }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string>('all')
  const [status, setStatus] = useState<string>('all')

  const categoryItems = useMemo(() => {
    const items: Record<string, string> = { all: 'Все категории' }
    for (const p of products) items[p.category] = p.category
    return items
  }, [products])

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter((p) => {
      if (category !== 'all' && p.category !== category) return false
      if (status !== 'all' && stockStatus(p) !== status) return false
      if (!q) return true
      return [p.name, p.brand, p.sku].some((v) => v.toLowerCase().includes(q))
    })
  }, [products, query, category, status])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Остатки</CardTitle>
        <CardDescription className={subtitleColor}>
          Показано {rows.length} из {products.length} позиций
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              className="pl-9"
              placeholder="Поиск по названию, бренду или артикулу"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <Select items={categoryItems} value={category} onValueChange={(v) => setCategory(v ?? 'all')}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(categoryItems).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select items={statusFilterItems} value={status} onValueChange={(v) => setStatus(v ?? 'all')}>
            <SelectTrigger className="w-full sm:w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(statusFilterItems).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Table>
          <TableHeader className="bg-indigo-50 dark:bg-indigo-950/40">
            <TableRow>
              <TableHead className={headCls}>Артикул</TableHead>
              <TableHead className={headCls}>Товар</TableHead>
              <TableHead className={headCls}>Категория</TableHead>
              <TableHead className={`${headCls} text-right`}>Остаток</TableHead>
              <TableHead className={`${headCls} text-right`}>Цена</TableHead>
              <TableHead className={`${headCls} text-right`}>Стоимость</TableHead>
              <TableHead className={headCls}>Статус</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((p) => {
              const s = stockStatus(p)
              return (
                <TableRow key={p.sku}>
                  <TableCell className="font-mono text-xs text-indigo-600 dark:text-indigo-400">{p.sku}</TableCell>
                  <TableCell>
                    <span className="font-medium">{p.name}</span>
                    <span className="ml-2 text-xs text-muted-foreground">{p.brand}</span>
                  </TableCell>
                  <TableCell>{p.category}</TableCell>
                  <TableCell className={`text-right tabular-nums ${stockColor[s]}`}>
                    {num.format(p.stock)}
                    <span className="text-xs text-muted-foreground"> / {p.minStock}</span>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{money.format(p.price)}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {money.format(p.stock * p.cost)}
                  </TableCell>
                  <TableCell>
                    <Badge variant={s === 'out' ? 'destructive' : s === 'low' ? 'secondary' : 'outline'}>
                      {statusLabel[s]}
                    </Badge>
                  </TableCell>
                </TableRow>
              )
            })}
            {rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="py-8 text-center text-muted-foreground">
                  Ничего не найдено
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
