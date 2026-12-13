import type { Product } from '@shared/types'
import { AlertTriangleIcon, BoxesIcon, HourglassIcon, WalletIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getKpis, money, num } from '@/lib/inventory'

// Цвета карточек: text — для названия, chip — для плашки с иконкой
const tones = {
  sky: {
    text: 'text-sky-600 dark:text-sky-400',
    chip: 'bg-sky-100 text-sky-600 dark:bg-sky-950 dark:text-sky-400',
  },
  emerald: {
    text: 'text-emerald-600 dark:text-emerald-400',
    chip: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400',
  },
  amber: {
    text: 'text-amber-600 dark:text-amber-400',
    chip: 'bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-400',
  },
  violet: {
    text: 'text-violet-600 dark:text-violet-400',
    chip: 'bg-violet-100 text-violet-600 dark:bg-violet-950 dark:text-violet-400',
  },
}

/** Одна карточка с показателем: название с иконкой, крупное значение, пояснение. */
function KpiCard({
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
  tone: keyof typeof tones
}) {
  const { text, chip } = tones[tone]
  return (
    <Card size="sm">
      <CardHeader>
        <CardDescription className={`flex items-center justify-between font-medium ${text}`}>
          {title}
          <span className={`flex size-8 items-center justify-center rounded-lg [&>svg]:size-4 ${chip}`}>
            {icon}
          </span>
        </CardDescription>
        <CardTitle className="text-2xl tabular-nums">{value}</CardTitle>
      </CardHeader>
      <CardContent className="text-xs text-muted-foreground">{hint}</CardContent>
    </Card>
  )
}

/** Ряд из четырёх KPI-карточек. */
export function KpiCards({ products }: { products: Product[] }) {
  const k = getKpis(products)

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <KpiCard
        title="Товаров на складе"
        value={`${num.format(k.units)} шт.`}
        hint={`${k.skuCount} позиций (SKU)`}
        icon={<BoxesIcon />}
        tone="sky"
      />
      <KpiCard
        title="Стоимость склада"
        value={money.format(k.costValue)}
        hint={`В рознице: ${money.format(k.retailValue)}`}
        icon={<WalletIcon />}
        tone="emerald"
      />
      <KpiCard
        title="Нужен дозаказ"
        value={`${k.lowCount + k.outCount} поз.`}
        hint={`${k.outCount} нет в наличии, ${k.lowCount} заканчиваются`}
        icon={<AlertTriangleIcon />}
        tone="amber"
      />
      <KpiCard
        title="Залежавшиеся"
        value={`${k.staleCount} поз.`}
        hint={`${money.format(k.staleValue)} заморожено`}
        icon={<HourglassIcon />}
        tone="violet"
      />
    </div>
  )
}
