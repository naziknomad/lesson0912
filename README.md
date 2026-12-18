# Дашборд склада: магазин электроники «Электромир»

Домашнее задание. Vite + React + TypeScript + Tailwind CSS v4 + shadcn/ui + Cloudflare Workers (`@cloudflare/vite-plugin`).

## Что есть на дашборде

- Карточки KPI: число товаров, стоимость склада, позиции к дозаказу, залежавшиеся товары
- График прихода и расхода за 30 дней (recharts через shadcn `chart`)
- Список «Нужно заказать» с рекомендуемым количеством
- Список залежавшихся товаров (60+ дней без продаж) и размер замороженных денег
- Таблица остатков: поиск, фильтры по категории и статусу

## API (Cloudflare Worker)

- `GET /api/inventory` — список товаров
- `GET /api/movements?days=30` — приход и расход по дням (1–90 дней)

Данные демонстрационные, лежат в `worker/data.ts`.

## Команды

```bash
npm install
npm run dev      # dev-сервер, Worker работает в workerd
npm run build    # сборка клиента и Worker в .cloudflare/output
npm run preview  # предпросмотр сборки
npm run deploy   # деплой через cf (нужна авторизация в Cloudflare)
```

## Дерево компонентов

```
App                                      src/App.tsx
│   загружает данные: useFetch('/api/inventory'), useFetch('/api/movements')
│   показывает «Загрузка…» или ошибку (Message), иначе Dashboard
│
└─ Dashboard                             dashboard/dashboard.tsx
   │   раскладка страницы, получает inventory и movements
   │
   ├─ DashboardHeader                    dashboard/dashboard-header.tsx
   │     название магазина, подзаголовок, дата данных
   │
   ├─ KpiCards                           dashboard/kpi/kpi-cards.tsx
   │  └─ KpiCard ×4                      товаров, стоимость склада, дозаказ, залежавшиеся
   │
   ├─ MovementsChart                     dashboard/chart/movements-chart.tsx
   │  └─ SectionCard
   │     └─ ChartContainer (recharts)    BarChart: приход и расход по дням
   │
   ├─ ReorderList                        dashboard/lists/reorder-list.tsx
   │  └─ SectionCard
   │     └─ ProductList
   │        └─ ProductListItem ×N        название, остаток, Badge «+N шт.»
   │
   ├─ InventoryTable                     dashboard/inventory/inventory-table.tsx
   │  │   хранит фильтры (поиск, категория, статус) и отбирает товары
   │  └─ SectionCard
   │     ├─ InventoryFilters             dashboard/inventory/inventory-filters.tsx
   │     │  ├─ Input                     поиск
   │     │  └─ FilterSelect ×2           категория и статус
   │     └─ StockTable                   dashboard/inventory/stock-table.tsx
   │        └─ StockTableRow ×N          остаток, цена, Badge со статусом
   │
   └─ StaleList                          dashboard/lists/stale-list.tsx
      └─ SectionCard
         └─ ProductList
            └─ ProductListItem ×N        название, дни без продаж, заморожено ₸
```

Общие части:

- `SectionCard` (`dashboard/section-card.tsx`) — карточка с заголовком и цветным подзаголовком, используется в графике, списках и таблице
- `ProductList` и `ProductListItem` (`dashboard/lists/product-list.tsx`) — общие для двух списков
- `FilterSelect`, `KpiCard`, `StockTableRow` — маленькие компоненты внутри файлов своих блоков
- `components/ui/` — компоненты shadcn/ui: Card, Badge, Input, Select, Table, Chart, Button

Поток данных: `App` получает данные от Worker и передаёт их вниз через props. Собственное состояние есть только у `InventoryTable` (фильтры).

## Что такое useState

`useState` — это память компонента, которая сама обновляет экран. Когда значение меняется, React заново рисует компонент.

```tsx
const [search, setSearch] = useState('')
```

- `search` — что сейчас запомнено
- `setSearch` — как это поменять
- `''` — значение в начале (пустая строка)

### Чем отличается от `let`

| | `let` | `useState` |
|---|---|---|
| Значение меняется | да | да |
| Экран обновляется | нет | да |
| Значение сохраняется после перерисовки | нет | да |

### Где используется в проекте

- `src/components/SortedProducts.tsx` — `search` (поиск по названию), `sortBy` (сортировка), `stocks` (остатки всех товаров)
- `src/components/dashboard/inventory/inventory-table.tsx` — фильтры таблицы остатков
- `src/hooks/use-fetch.ts` — состояние запроса: загрузка, ошибка, данные

`SortedProducts` — родитель, `ProductRow` — ребёнок. Остатки хранятся у родителя, чтобы сортировка видела текущие числа: ребёнок получает `stock` через props и вызывает `onStockChange`, когда нажимают кнопку.

### Вопросы и ответы

**Меняется ли код, когда нажимают кнопки на сайте?**
Нет. `useState` хранит значения в памяти браузера, файлы проекта не меняются.

**Что будет, если закрыть страницу и зайти снова?**
Всё вернётся к начальным значениям: остатки как в `worker/data.ts`, поиск пустой, сортировка «По названию». То же самое при обновлении страницы.

**Как сохранить изменения?**
- `localStorage` — сохраняет в браузере этого компьютера, сделать просто
- база данных (например, Cloudflare D1) — изменения видят все, сделать сложнее

В проекте сохранения пока нет.

## Структура

- `src/App.tsx` — загрузка данных и выбор экрана (загрузка, ошибка, дашборд)
- `src/components/dashboard/` — блоки дашборда:
  - `dashboard.tsx` — раскладка страницы; `dashboard-header.tsx`; `section-card.tsx` — общая карточка
  - `kpi/kpi-cards.tsx` — четыре KPI-карточки
  - `chart/movements-chart.tsx` — график прихода и расхода
  - `lists/` — `reorder-list`, `stale-list`, `product-list` (общие строки списков)
  - `inventory/` — `inventory-table` (фильтры и отбор), `inventory-filters`, `stock-table`
- `src/components/ui/` — компоненты shadcn/ui
- `src/hooks/`, `src/lib/` — хук загрузки и расчёты по складу
- `worker/` — Worker и демо-данные
- `shared/types.ts` — типы для Worker и фронтенда (алиас `@shared`)
- `cloudflare.config.ts` — конфигурация Cloudflare (плагин v2 не читает `wrangler.jsonc`)
- `.cloudflare/` — сгенерированные типы и результат сборки (в .gitignore)
