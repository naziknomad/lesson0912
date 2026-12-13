# lesson0912

Демо: Vite + React + TypeScript + Tailwind CSS v4 + shadcn/ui + Cloudflare Workers (`@cloudflare/vite-plugin`).

## Команды

```bash
npm install
npm run dev      # dev-сервер, Worker работает в workerd
npm run build    # сборка клиента и Worker в .cloudflare/output
npm run preview  # предпросмотр сборки
npm run deploy   # деплой через cf (нужна авторизация в Cloudflare)
```

## Структура

- `src/` — React-приложение, `src/components/ui/` — компоненты shadcn/ui
- `worker/index.ts` — Worker, эндпоинт `GET /api/hello?name=...`
- `cloudflare.config.ts` — конфигурация Cloudflare (плагин v2 не читает `wrangler.jsonc`)
- `.cloudflare/` — сгенерированные типы и результат сборки (в .gitignore)

Новые компоненты shadcn: `npx shadcn@latest add <name>`.
