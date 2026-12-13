import { subtitleColor } from './section-card'

export function DashboardHeader({ store, generatedAt }: { store: string; generatedAt: string }) {
  const date = new Date(generatedAt).toLocaleString('ru-RU', {
    dateStyle: 'long',
    timeStyle: 'short',
  })

  return (
    <header className="flex flex-col gap-1">
      <h1 className="text-3xl font-semibold tracking-tight">Склад · {store}</h1>
      <p className={`font-medium ${subtitleColor}`}>Магазин электроники и гаджетов</p>
      <p className="text-sm text-muted-foreground">Данные на {date}</p>
    </header>
  )
}
