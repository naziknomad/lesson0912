import type { Movement, Product } from '../shared/types.ts'

// [sku, name, brand, category, stock, minStock, price, cost, daysSinceLastSale, releaseYear]
// Цены и закупка указаны в тенге (₸).
type Row = [string, string, string, Product['category'], number, number, number, number, number, number]

const rows: Row[] = [
  ['PH-001', 'Galaxy S25', 'Samsung', 'Смартфоны', 24, 10, 539900, 426000, 1, 2025],
  ['PH-002', 'iPhone 16', 'Apple', 'Смартфоны', 8, 12, 599900, 498000, 0, 2024],
  ['PH-003', 'Pixel 9', 'Google', 'Смартфоны', 15, 6, 479900, 372000, 3, 2024],
  ['PH-004', 'Redmi Note 14', 'Xiaomi', 'Смартфоны', 52, 20, 149900, 111000, 0, 2025],
  ['PH-005', 'Galaxy A35', 'Samsung', 'Смартфоны', 31, 12, 197900, 153000, 2, 2024],
  ['PH-006', 'iPhone 13', 'Apple', 'Смартфоны', 14, 4, 329900, 276000, 71, 2021],
  ['PH-007', 'Nothing Phone 2', 'Nothing', 'Смартфоны', 0, 4, 299900, 228000, 9, 2023],
  ['NB-001', 'MacBook Air 13 M3', 'Apple', 'Ноутбуки', 9, 4, 779900, 648000, 2, 2024],
  ['NB-002', 'ThinkPad X1 Carbon', 'Lenovo', 'Ноутбуки', 5, 3, 1019900, 846000, 6, 2024],
  ['NB-003', 'ZenBook 14', 'ASUS', 'Ноутбуки', 11, 4, 599900, 480000, 4, 2024],
  ['NB-004', 'Pavilion 15', 'HP', 'Ноутбуки', 17, 3, 389900, 312000, 88, 2022],
  ['NB-005', 'ROG Strix G16', 'ASUS', 'Ноутбуки', 2, 3, 959900, 780000, 5, 2025],
  ['NB-006', 'IdeaPad 3', 'Lenovo', 'Ноутбуки', 26, 6, 269900, 213000, 1, 2023],
  ['TB-001', 'iPad 10', 'Apple', 'Планшеты', 19, 6, 269900, 219000, 1, 2022],
  ['TB-002', 'Galaxy Tab S9', 'Samsung', 'Планшеты', 7, 4, 479900, 384000, 7, 2023],
  ['TB-003', 'Xiaomi Pad 6', 'Xiaomi', 'Планшеты', 13, 5, 209900, 162000, 3, 2023],
  ['TB-004', 'Fire HD 10', 'Amazon', 'Планшеты', 22, 3, 113900, 81000, 104, 2021],
  ['HP-001', 'AirPods Pro 2', 'Apple', 'Наушники', 36, 15, 149900, 114000, 0, 2023],
  ['HP-002', 'WH-1000XM5', 'Sony', 'Наушники', 12, 8, 191900, 147000, 2, 2022],
  ['HP-003', 'Galaxy Buds3', 'Samsung', 'Наушники', 4, 8, 107900, 78000, 1, 2024],
  ['HP-004', 'QuietComfort Ultra', 'Bose', 'Наушники', 6, 4, 239900, 186000, 5, 2023],
  ['HP-005', 'Freebuds 5', 'Huawei', 'Наушники', 41, 8, 77900, 54000, 96, 2022],
  ['SW-001', 'Apple Watch Series 10', 'Apple', 'Умные часы', 10, 6, 251900, 204000, 2, 2024],
  ['SW-002', 'Galaxy Watch7', 'Samsung', 'Умные часы', 8, 5, 179900, 138000, 4, 2024],
  ['SW-003', 'Pixel Watch 3', 'Google', 'Умные часы', 5, 3, 221900, 174000, 12, 2024],
  ['SW-004', 'Mi Band 9', 'Xiaomi', 'Умные часы', 64, 20, 26900, 18000, 0, 2024],
  ['SW-005', 'Fitbit Charge 5', 'Google', 'Умные часы', 18, 2, 89900, 63000, 132, 2021],
  ['GC-001', 'PlayStation 5 Slim', 'Sony', 'Игровые консоли', 6, 5, 329900, 276000, 0, 2023],
  ['GC-002', 'Xbox Series X', 'Microsoft', 'Игровые консоли', 3, 4, 317900, 270000, 3, 2020],
  ['GC-003', 'Nintendo Switch OLED', 'Nintendo', 'Игровые консоли', 9, 4, 179900, 147000, 2, 2021],
  ['GC-004', 'Steam Deck OLED', 'Valve', 'Игровые консоли', 0, 3, 359900, 294000, 14, 2023],
  ['AC-001', 'Зарядка GaN 65W', 'Anker', 'Аксессуары', 85, 30, 20900, 10800, 0, 2023],
  ['AC-002', 'Кабель USB-C 2 м', 'Baseus', 'Аксессуары', 210, 60, 4700, 1800, 0, 2023],
  ['AC-003', 'Powerbank 20000 мАч', 'Xiaomi', 'Аксессуары', 47, 20, 23900, 14400, 1, 2023],
  ['AC-004', 'Чехол iPhone 16', 'Spigen', 'Аксессуары', 14, 25, 11900, 4200, 1, 2024],
  ['AC-005', 'Защитное стекло S25', 'Hoco', 'Аксессуары', 33, 25, 5900, 1700, 2, 2025],
  ['AC-006', 'Чехол iPhone 12', 'Spigen', 'Аксессуары', 58, 5, 8900, 3000, 148, 2020],
  ['AC-007', 'Мышь MX Master 3S', 'Logitech', 'Аксессуары', 16, 6, 59900, 43200, 5, 2022],
  ['AC-008', 'SSD внешний 1 ТБ', 'Samsung', 'Аксессуары', 11, 5, 53900, 39000, 8, 2022],
]

export const products: Product[] = rows.map(
  ([sku, name, brand, category, stock, minStock, price, cost, daysSinceLastSale, releaseYear]) => ({
    sku,
    name,
    brand,
    category,
    stock,
    minStock,
    price,
    cost,
    daysSinceLastSale,
    releaseYear,
  }),
)

/** Детерминированный генератор, чтобы данные не «прыгали» между запросами. */
function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function buildMovements(days: number, today = new Date()): Movement[] {
  const rand = mulberry32(912)
  const result: Movement[] = []
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() - i))
    const weekend = d.getUTCDay() === 0 || d.getUTCDay() === 6
    const outgoing = Math.round((weekend ? 34 : 24) + rand() * 16)
    // Поставки приходят волнами: пара крупных в неделю, в остальные дни — мало
    const delivery = d.getUTCDay() === 2 || d.getUTCDay() === 5
    const incoming = delivery ? Math.round(45 + rand() * 30) : Math.round(rand() * 8)
    result.push({ date: d.toISOString().slice(0, 10), incoming, outgoing })
  }
  return result
}
