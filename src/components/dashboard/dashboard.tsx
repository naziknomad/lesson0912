import type { InventoryResponse, MovementsResponse } from '@shared/types'

import { MovementsChart } from './chart/movements-chart'
import { DashboardHeader } from './dashboard-header'
import { InventoryTable } from './inventory/inventory-table'
import { KpiCards } from './kpi/kpi-cards'
import { ReorderList } from './lists/reorder-list'
import { StaleList } from './lists/stale-list'

/** Раскладка дашборда: шапка, KPI, график со списком заказов, таблица со списком залежавшихся. */
export function Dashboard({
  inventory,
  movements,
}: {
  inventory: InventoryResponse
  movements: MovementsResponse
}) {
  const { store, generatedAt, products } = inventory

  return (
    <main className="mx-auto flex min-h-svh max-w-6xl flex-col gap-6 px-6 py-8">
      <DashboardHeader store={store} generatedAt={generatedAt} />

      <KpiCards products={products} />

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <MovementsChart movements={movements.movements} />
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
