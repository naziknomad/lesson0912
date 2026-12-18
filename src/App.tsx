import type { InventoryResponse, MovementsResponse } from '@shared/types'
import type { ReactNode } from 'react'

import { Dashboard } from '@/components/dashboard/dashboard'
import { ProductRow } from '@/components/ProductRow'
import { useFetch } from '@/hooks/use-fetch'

/** Сообщение по центру экрана: загрузка или ошибка. */
function Message({ children, error }: { children: ReactNode; error?: boolean }) {
  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      <p className={error ? 'text-destructive' : 'text-muted-foreground'}>{children}</p>
    </main>
  )
}

export default function App() {
  const inventory = useFetch<InventoryResponse>('/api/inventory')
  const movements = useFetch<MovementsResponse>('/api/movements?days=30')

  if (inventory.status === 'error') {
    return <Message error>Не удалось загрузить данные: {inventory.error}</Message>
  }
  if (movements.status === 'error') {
    return <Message error>Не удалось загрузить данные: {movements.error}</Message>
  }
  if (inventory.status === 'loading' || movements.status === 'loading') {
    return <Message>Загрузка данных склада…</Message>
  }

  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pt-8">
        <h2 className="text-lg font-semibold">Все товары (ProductRow)</h2>
        <ul className="max-h-96 divide-y overflow-y-auto">
          {inventory.data.products.map((product) => (
            <ProductRow key={product.sku} product={product} />
          ))}
        </ul>
      </section>
      <Dashboard inventory={inventory.data} movements={movements.data} />
    </>
  )
}
