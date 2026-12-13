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

const stack = ['Vite', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Cloudflare Workers']

export default function App() {
  const [name, setName] = useState('')
  const [data, setData] = useState<HelloResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function callApi(e: React.FormEvent) {
    e.preventDefault()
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
    <main className="mx-auto flex min-h-svh max-w-xl flex-col justify-center gap-6 p-6">
      <div className="flex flex-wrap gap-2">
        {stack.map((item) => (
          <Badge key={item} variant="secondary">
            {item}
          </Badge>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Vite + React + shadcn/ui + Cloudflare</CardTitle>
          <CardDescription>
            Форма вызывает Worker по адресу <code>/api/hello</code>.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <form onSubmit={callApi} className="flex gap-2">
            <Input
              placeholder="Ваше имя"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Button type="submit" disabled={loading}>
              {loading ? 'Загрузка…' : 'Отправить'}
            </Button>
          </form>

          {error && <p className="text-sm text-destructive">Ошибка: {error}</p>}
          {data && (
            <pre className="rounded-md bg-muted p-3 text-sm">
              {JSON.stringify(data, null, 2)}
            </pre>
          )}
        </CardContent>
      </Card>
    </main>
  )
}
