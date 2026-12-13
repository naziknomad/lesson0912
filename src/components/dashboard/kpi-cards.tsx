import { AlertTriangleIcon, BoxesIcon, HourglassIcon, WalletIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getKpis, num, money } from '@/lib/inventory'
import type { Product } from '../../../shared/types'

function Kpi({
  title,
  value,
  hint,
  icon,
  tone,
}: {
  title: string
  value: string
  hint: string
  icon: ReactNode
  /** Классы цвета для названия и иконки */
  tone: { text: string; chip: string }
}) {
  return (
    <Card size="sm">
      <CardHeader>
        <CardDescription className={`flex items-center justify-between font-medium ${tone.text}`}>
          {title}
          <span className={`flex size-8 items-center justify-center rounded-lg [&>svg]:size-4 ${tone.chip}`}>
            {icon}
          </span>
        </CardDescription>
        <CardTitle className="text-2xl tabular-nums">{value}</CardTitle>
      </CardHeader>
      <CardContent className="text-xs text-muted-foreground">{hint}</CardContent>
    </Card>
  )
}

export function KpiCards({ products }: { products: Product[] }) {
  const k = getKpis(products)
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Kpi
        title="Товаров на складе"
        value={`${num.format(k.units)} шт.`}
        hint={`${k.skuCount} позиций (SKU)`}
        icon={<BoxesIcon />}
        tone={{ text: 'text-sky-600 dark:text-sky-400', chip: 'bg-sky-100 text-sky-600 dark:bg-sky-950 dark:text-sky-400' }}
      />
      <Kpi
        title="Стоимость склада"
        value={money.format(k.costValue)}
        hint={`В рознице: ${money.format(k.retailValue)}`}
        icon={<WalletIcon />}
        tone={{ text: 'text-emerald-600 dark:text-emerald-400', chip: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400' }}
      />
      <Kpi
        title="Нужен дозаказ"
        value={`${k.lowCount + k.outCount} поз.`}
        hint={`${k.outCount} нет в наличии, ${k.lowCount} заканчиваются`}
        icon={<AlertTriangleIcon />}
        tone={{ text: 'text-amber-600 dark:text-amber-400', chip: 'bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-400' }}
      />
      <Kpi
        title="Залежавшиеся"
        value={`${k.staleCount} поз.`}
        hint={`${money.format(k.staleValue)} заморожено`}
        icon={<HourglassIcon />}
        tone={{ text: 'text-violet-600 dark:text-violet-400', chip: 'bg-violet-100 text-violet-600 dark:bg-violet-950 dark:text-violet-400' }}
      />
    </div>
  )
}
