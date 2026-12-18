import type { Product } from '@shared/types'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export function ProductRow({
  product,
  stock,
  onStockChange,
}: {
  product: Product
  /** Текущий остаток, хранится у родителя */
  stock: number
  onStockChange: (next: number) => void
}) {

  return (
    <li className="flex items-center justify-between gap-3 py-2">
      <div className="min-w-0">
        <p className="truncate font-medium">{product.name}</p>
        <p className="text-xs text-muted-foreground">{product.category}</p>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        {stock < product.minStock && <Badge variant="warning">мало</Badge>}
        <span className="tabular-nums">{stock} шт.</span>
        <Button
          variant="outline"
          size="sm"
          aria-label={`Уменьшить остаток на 1: ${product.name}`}
          disabled={stock === 0}
          onClick={() => onStockChange(stock - 1)}
        >
          −1
        </Button>
        <Button
          variant="outline"
          size="sm"
          aria-label={`Увеличить остаток на 1: ${product.name}`}
          onClick={() => onStockChange(stock + 1)}
        >
          +1
        </Button>
        <Button
          variant="outline"
          size="sm"
          aria-label={`Увеличить остаток на 2: ${product.name}`}
          onClick={() => onStockChange(stock + 2)}
        >
          +2
        </Button>
      </div>
    </li>
  )
}
