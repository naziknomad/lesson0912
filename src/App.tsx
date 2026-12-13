import { useState } from 'react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'

type HelloResponse = {
  message: string
  runtime: string
  time: string
}

export default function App() {
  const [name, setName] = useState('')
  const [clicks, setClicks] = useState(0)
  const [data, setData] = useState<HelloResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function callWorker() {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`/api/hello?name=${encodeURIComponent(name)}`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setData(await res.json())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="mx-auto flex min-h-svh max-w-3xl flex-col gap-6 px-6 py-10">
      <div className="flex flex-wrap gap-2">
        <Badge>Vite</Badge>
        <Badge variant="secondary">React</Badge>
        <Badge variant="outline">shadcn/ui</Badge>
        <Badge variant="outline">Cloudflare</Badge>
      </div>

      <header className="flex flex-col gap-3">
        <h1 className="text-5xl font-semibold tracking-tight">Demo проект</h1>
        <p className="text-xl text-muted-foreground">
          Vite + React + shadcn/ui, запускается через Cloudflare Vite plugin.
        </p>
      </header>

      <Card className="rounded-3xl">
        <CardHeader>
          <CardTitle className="text-lg">Компоненты shadcn/ui</CardTitle>
          <CardDescription className="text-base">
            Кнопка, input и состояние React
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-start gap-4">
          <Input
            className="h-11 w-full rounded-full px-4"
            placeholder="Ваше имя"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <p>Привет, {name.trim() || 'незнакомец'}!</p>
          <Button size="lg" onClick={() => setClicks((c) => c + 1)}>
            Нажатий: {clicks}
          </Button>
        </CardContent>
      </Card>

      <Card className="rounded-3xl">
        <CardHeader>
          <CardTitle className="text-lg">Cloudflare Worker</CardTitle>
          <CardDescription className="text-base">
            Запрос к <code>/api/hello</code> обрабатывает worker/index.ts
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-start gap-4">
          <Button
            variant="outline"
            size="lg"
            onClick={callWorker}
            disabled={loading}
          >
            {loading ? 'Загрузка…' : 'Вызвать Worker'}
          </Button>
          {error && <p className="text-sm text-destructive">Ошибка: {error}</p>}
          {data && (
            <pre className="w-full rounded-xl bg-muted p-3 text-sm">
              {JSON.stringify(data, null, 2)}
            </pre>
          )}
        </CardContent>
      </Card>
    </main>
  )
}
