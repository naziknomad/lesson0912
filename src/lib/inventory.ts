import type { Product } from '@shared/types'

export type StockStatus = 'out' | 'low' | 'ok'

export const statusLabel: Record<StockStatus, string> = {
  out: 'Нет в наличии',
  low: 'Мало',
  ok: 'В наличии',
}

/** Товар считается залежавшимся, если не продавался столько дней. */
export const STALE_AFTER_DAYS = 60

export const money = new Intl.NumberFormat('ru-KZ', {
  style: 'currency',
  currency: 'KZT',
  maximumFractionDigits: 0,
})

export const num = new Intl.NumberFormat('ru-RU')

export function stockStatus(p: Product): StockStatus {
  if (p.stock === 0) return 'out'
  if (p.stock <= p.minStock) return 'low'
  return 'ok'
}

export function isStale(p: Product) {
  return p.stock > 0 && p.daysSinceLastSale >= STALE_AFTER_DAYS
}

/** Сколько штук дозаказать, чтобы вернуться к запасу в 2 минимума. */
export function reorderQty(p: Product) {
  return Math.max(p.minStock * 2 - p.stock, 0)
}

export function getKpis(products: Product[]) {
  const units = products.reduce((s, p) => s + p.stock, 0)
  const costValue = products.reduce((s, p) => s + p.stock * p.cost, 0)
  const retailValue = products.reduce((s, p) => s + p.stock * p.price, 0)
  const lowCount = products.filter((p) => stockStatus(p) === 'low').length
  const outCount = products.filter((p) => stockStatus(p) === 'out').length
  const stale = products.filter(isStale)
  const staleValue = stale.reduce((s, p) => s + p.stock * p.cost, 0)
  return {
    skuCount: products.length,
    units,
    costValue,
    retailValue,
    lowCount,
    outCount,
    staleCount: stale.length,
    staleValue,
  }
}
