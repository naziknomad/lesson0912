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

## Структура

- `src/` — React-приложение; `src/components/dashboard/` — блоки дашборда; `src/components/ui/` — shadcn/ui
- `worker/` — Worker и демо-данные
- `shared/types.ts` — типы, общие для Worker и фронтенда
- `cloudflare.config.ts` — конфигурация Cloudflare (плагин v2 не читает `wrangler.jsonc`)
- `.cloudflare/` — сгенерированные типы и результат сборки (в .gitignore)
