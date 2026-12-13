import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { isStale, reorderQty, money, stockStatus } from '@/lib/inventory'
import type { Product } from '../../../shared/types'
import { subtitleColor } from './styles'

export function ReorderList({ products }: { products: Product[] }) {
  const items = products
    .filter((p) => stockStatus(p) !== 'ok')
    .sort((a, b) => a.stock / a.minStock - b.stock / b.minStock)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Нужно заказать</CardTitle>
        <CardDescription className={subtitleColor}>Остаток ниже минимума, сначала самые срочные</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="flex max-h-64 flex-col divide-y overflow-y-auto">
          {items.map((p) => (
            <li key={p.sku} className="flex items-center justify-between gap-3 py-2 text-sm">
              <div className="min-w-0">
                <p className="truncate font-medium">{p.name}</p>
                <p className="text-xs text-muted-foreground">
                  {p.sku} · остаток {p.stock} / мин. {p.minStock}
                </p>
              </div>
              <Badge variant={p.stock === 0 ? 'destructive' : 'secondary'}>
                +{reorderQty(p)} шт.
              </Badge>
            </li>
          ))}
          {items.length === 0 && (
            <li className="py-2 text-sm text-muted-foreground">Всё в порядке</li>
          )}
        </ul>
      </CardContent>
    </Card>
  )
}

export function StaleList({ products }: { products: Product[] }) {
  const items = products
    .filter(isStale)
    .sort((a, b) => b.stock * b.cost - a.stock * a.cost)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Залежавшиеся товары</CardTitle>
        <CardDescription className={subtitleColor}>Не продавались 60+ дней, по размеру замороженных денег</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="flex max-h-64 flex-col divide-y overflow-y-auto">
          {items.map((p) => (
            <li key={p.sku} className="flex items-center justify-between gap-3 py-2 text-sm">
              <div className="min-w-0">
                <p className="truncate font-medium">{p.name}</p>
                <p className="text-xs text-muted-foreground">
                  {p.stock} шт. · {p.daysSinceLastSale} дн. без продаж · {p.releaseYear} г.
                </p>
              </div>
              <span className="shrink-0 tabular-nums">{money.format(p.stock * p.cost)}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
