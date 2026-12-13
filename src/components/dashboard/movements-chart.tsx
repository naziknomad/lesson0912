import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'
import type { Movement } from '../../../shared/types'
import { subtitleColor } from './styles'

const config = {
  incoming: { label: 'Приход', color: 'oklch(0.7 0.15 155)' },
  outgoing: { label: 'Расход', color: 'oklch(0.6 0.16 255)' },
} satisfies ChartConfig

const dayFmt = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short' })

export function MovementsChart({ movements }: { movements: Movement[] }) {
  const incoming = movements.reduce((s, m) => s + m.incoming, 0)
  const outgoing = movements.reduce((s, m) => s + m.outgoing, 0)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Движение товара</CardTitle>
        <CardDescription className={subtitleColor}>
          За {movements.length} дней: приход {incoming} шт., расход {outgoing} шт.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="h-64 w-full">
          <BarChart data={movements} margin={{ left: -12, right: 4 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={24}
              tickFormatter={(v: string) => dayFmt.format(new Date(v))}
            />
            <YAxis tickLine={false} axisLine={false} width={40} />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  labelFormatter={(v) => dayFmt.format(new Date(String(v)))}
                />
              }
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="incoming" fill="var(--color-incoming)" radius={[3, 3, 0, 0]} />
            <Bar dataKey="outgoing" fill="var(--color-outgoing)" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
