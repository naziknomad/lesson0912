import type { Product } from '@shared/types'
import { useState } from 'react'

import { ProductRow } from '@/components/ProductRow'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function SortedProducts({ products }: { products: Product[] }) {
  // Какая сортировка выбрана: по названию или по остатку
  const [sortBy, setSortBy] = useState<'name' | 'stock'>('name')

  // useState со строкой: то, что напечатано в поиске
  const [search, setSearch] = useState('')

  // Остатки всех товаров: артикул -> количество.
  // Они хранятся здесь, у родителя, чтобы сортировка видела текущие числа.
  const [stocks, setStocks] = useState<Record<string, number>>(() =>
    Object.fromEntries(products.map((p) => [p.sku, p.stock])),
  )

  function changeStock(product: Product, next: number) {
    setStocks({ ...stocks, [product.sku]: next })
    console.log(product.name, next)
  }

  // Оставляем товары, в названии которых есть строка поиска
  const found = products.filter((p) => p.name.toLowerCase().includes(search.trim().toLowerCase()))

  // filter уже вернул новый массив, поэтому сортировка не меняет исходный
  const sorted = found.sort((a, b) =>
    sortBy === 'name' ? a.name.localeCompare(b.name) : stocks[a.sku] - stocks[b.sku],
  )

  return (
    <section className="mx-auto max-w-6xl px-6 pt-8">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">Все товары (ProductRow)</h2>
        <div className="flex gap-2">
          <Button
            variant={sortBy === 'name' ? 'default' : 'outline'}
            onClick={() => setSortBy('name')}
          >
            По названию
          </Button>
          <Button
            variant={sortBy === 'stock' ? 'default' : 'outline'}
            onClick={() => setSortBy('stock')}
          >
            По остатку
          </Button>
        </div>
      </div>
      <Input
        className="mb-2"
        placeholder="Поиск по названию"
        aria-label="Поиск по названию"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul className="max-h-96 divide-y overflow-y-auto">
        {sorted.map((product) => (
          <ProductRow
            key={product.sku}
            product={product}
            stock={stocks[product.sku]}
            onStockChange={(next) => changeStock(product, next)}
          />
        ))}
        {sorted.length === 0 && <li className="py-2 text-muted-foreground">Ничего не найдено</li>}
      </ul>
    </section>
  )
}
