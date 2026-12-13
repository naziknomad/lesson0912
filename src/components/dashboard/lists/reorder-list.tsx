import type { Product } from '@shared/types'

import { Badge } from '@/components/ui/badge'
import { reorderQty, stockStatus } from '@/lib/inventory'
import { SectionCard } from '../section-card'
import { ProductList, ProductListItem } from './product-list'

/** Товары ниже минимального остатка, самые срочные сверху. */
export function ReorderList({ products }: { products: Product[] }) {
  const items = products
    .filter((p) => stockStatus(p) !== 'ok')
    .sort((a, b) => a.stock / a.minStock - b.stock / b.minStock)

  return (
    <SectionCard title="Нужно заказать" description="Остаток ниже минимума, сначала самые срочные">
      <ProductList isEmpty={items.length === 0} emptyText="Всё в порядке">
        {items.map((p) => (
          <ProductListItem
            key={p.sku}
            title={p.name}
            subtitle={`${p.sku} · остаток ${p.stock} / мин. ${p.minStock}`}
            aside={
              <Badge variant={p.stock === 0 ? 'destructive' : 'secondary'}>+{reorderQty(p)} шт.</Badge>
            }
          />
        ))}
      </ProductList>
    </SectionCard>
  )
}
