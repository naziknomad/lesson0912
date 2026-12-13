import type { Product } from '@shared/types'
import { useMemo, useState } from 'react'

import { stockStatus } from '@/lib/inventory'
import { SectionCard } from '../section-card'
import { InventoryFilters, type InventoryFilterState } from './inventory-filters'
import { StockTable } from './stock-table'

const initialFilters: InventoryFilterState = { query: '', category: 'all', status: 'all' }

function matches(p: Product, { query, category, status }: InventoryFilterState) {
  if (category !== 'all' && p.category !== category) return false
  if (status !== 'all' && stockStatus(p) !== status) return false
  const q = query.trim().toLowerCase()
  if (!q) return true
  return [p.name, p.brand, p.sku].some((v) => v.toLowerCase().includes(q))
}

/** Секция «Остатки»: хранит фильтры, отбирает товары и отдаёт их таблице. */
export function InventoryTable({ products }: { products: Product[] }) {
  const [filters, setFilters] = useState(initialFilters)

  const categoryItems = useMemo(() => {
    const items: Record<string, string> = { all: 'Все категории' }
    for (const p of products) items[p.category] = p.category
    return items
  }, [products])

  const visible = useMemo(() => products.filter((p) => matches(p, filters)), [products, filters])

  return (
    <SectionCard
      title="Остатки"
      description={`Показано ${visible.length} из ${products.length} позиций`}
    >
      <div className="flex flex-col gap-4">
        <InventoryFilters
          filters={filters}
          categoryItems={categoryItems}
          onChange={(patch) => setFilters((f) => ({ ...f, ...patch }))}
        />
        <StockTable products={visible} />
      </div>
    </SectionCard>
  )
}
