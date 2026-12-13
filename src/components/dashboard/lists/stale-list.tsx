import type { Product } from '@shared/types'

import { isStale, money } from '@/lib/inventory'
import { SectionCard } from '../section-card'
import { ProductList, ProductListItem } from './product-list'

/** Товары без продаж 60+ дней, по размеру замороженных денег. */
export function StaleList({ products }: { products: Product[] }) {
  const items = products.filter(isStale).sort((a, b) => b.stock * b.cost - a.stock * a.cost)

  return (
    <SectionCard
      title="Залежавшиеся товары"
      description="Не продавались 60+ дней, по размеру замороженных денег"
    >
      <ProductList isEmpty={items.length === 0} emptyText="Залежавшихся товаров нет">
        {items.map((p) => (
          <ProductListItem
            key={p.sku}
            title={p.name}
            subtitle={`${p.stock} шт. · ${p.daysSinceLastSale} дн. без продаж · ${p.releaseYear} г.`}
            aside={money.format(p.stock * p.cost)}
          />
        ))}
      </ProductList>
    </SectionCard>
  )
}
