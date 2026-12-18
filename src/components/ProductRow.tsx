import type { Product } from '@shared/types'

import { Button } from '@/components/ui/button'

export function ProductRow({ product }: { product: Product }) {
  // Учебный пример: остаток лежит в обычной переменной, а не в useState
  let stock = product.stock

  return (
    <li className="flex items-center justify-between gap-3 py-2">
      <div className="min-w-0">
        <p className="truncate font-medium">{product.name}</p>
        <p className="text-xs text-muted-foreground">{product.category}</p>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <span className="tabular-nums">{stock} шт.</span>
        <Button
          variant="outline"
          size="icon-sm"
          aria-label={`Уменьшить остаток: ${product.name}`}
          onClick={() => {
            stock = stock - 1
            console.log(product.name, stock)
          }}
        >
          −
        </Button>
        <Button
          variant="outline"
          size="icon-sm"
          aria-label={`Увеличить остаток: ${product.name}`}
          onClick={() => {
            stock = stock + 1
            console.log(product.name, stock)
          }}
        >
          +
        </Button>
      </div>
    </li>
  )
}
