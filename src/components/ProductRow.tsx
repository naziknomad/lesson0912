import type { Product } from '@shared/types'
import { useState } from 'react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export function ProductRow({ product }: { product: Product }) {
  // useState запоминает остаток и перерисовывает строку при изменении
  const [stock, setStock] = useState(product.stock)

  function changeStock(next: number) {
    setStock(next)
    console.log(product.name, next)
  }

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
          size="icon-sm"
          aria-label={`Уменьшить остаток: ${product.name}`}
          disabled={stock === 0}
          onClick={() => changeStock(stock - 1)}
        >
          −
        </Button>
        <Button
          variant="outline"
          size="icon-sm"
          aria-label={`Увеличить остаток: ${product.name}`}
          onClick={() => changeStock(stock + 1)}
        >
          +
        </Button>
      </div>
    </li>
  )
}
