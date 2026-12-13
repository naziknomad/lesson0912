import { ReorderList, StaleList } from '@/components/dashboard/attention-lists'
import { InventoryTable } from '@/components/dashboard/inventory-table'
import { KpiCards } from '@/components/dashboard/kpi-cards'
import { MovementsChart } from '@/components/dashboard/movements-chart'
import { subtitleColor } from '@/components/dashboard/styles'
import { useFetch } from '@/hooks/use-fetch'
import type { InventoryResponse, MovementsResponse } from '../shared/types'

export default function App() {
  const inventory = useFetch<InventoryResponse>('/api/inventory')
  const movements = useFetch<MovementsResponse>('/api/movements?days=30')

  if (inventory.status === 'error' || movements.status === 'error') {
    const message = inventory.status === 'error' ? inventory.error : movements.status === 'error' ? movements.error : ''
    return (
      <main className="mx-auto flex min-h-svh max-w-6xl items-center justify-center p-6">
        <p className="text-destructive">Не удалось загрузить данные: {message}</p>
      </main>
    )
  }

  if (inventory.status === 'loading' || movements.status === 'loading') {
    return (
      <main className="mx-auto flex min-h-svh max-w-6xl items-center justify-center p-6">
        <p className="text-muted-foreground">Загрузка данных склада…</p>
      </main>
    )
  }

  const { store, generatedAt, products } = inventory.data

  return (
    <main className="mx-auto flex min-h-svh max-w-6xl flex-col gap-6 px-6 py-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-semibold tracking-tight">Склад · {store}</h1>
        <p className={`font-medium ${subtitleColor}`}>Магазин электроники и гаджетов</p>
        <p className="text-sm text-muted-foreground">
          Данные на{' '}
          {new Date(generatedAt).toLocaleString('ru-RU', { dateStyle: 'long', timeStyle: 'short' })}
        </p>
      </header>

      <KpiCards products={products} />

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <MovementsChart movements={movements.data.movements} />
        </div>
        <ReorderList products={products} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <InventoryTable products={products} />
        </div>
        <StaleList products={products} />
      </div>
    </main>
  )
}
