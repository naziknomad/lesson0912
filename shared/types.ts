export type Category =
  | 'Смартфоны'
  | 'Ноутбуки'
  | 'Планшеты'
  | 'Наушники'
  | 'Умные часы'
  | 'Игровые консоли'
  | 'Аксессуары'

export type Product = {
  sku: string
  name: string
  brand: string
  category: Category
  /** Текущий остаток, шт. */
  stock: number
  /** Минимальный остаток, ниже которого нужен дозаказ */
  minStock: number
  /** Розничная цена, ₸ */
  price: number
  /** Закупочная цена, ₸ */
  cost: number
  /** Сколько дней назад был последний продаваемый экземпляр */
  daysSinceLastSale: number
  /** Год выхода модели */
  releaseYear: number
}

export type Movement = {
  /** Дата в формате YYYY-MM-DD */
  date: string
  /** Приход, шт. */
  incoming: number
  /** Расход (продажи), шт. */
  outgoing: number
}

export type InventoryResponse = {
  store: string
  generatedAt: string
  products: Product[]
}

export type MovementsResponse = {
  days: number
  movements: Movement[]
}
