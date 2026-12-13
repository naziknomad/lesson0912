import { SearchIcon } from 'lucide-react'

import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { statusLabel } from '@/lib/inventory'

export type InventoryFilterState = {
  query: string
  category: string
  status: string
}

const statusItems: Record<string, string> = { all: 'Любой статус', ...statusLabel }

/** Выпадающий список: `items` — значение -> подпись. */
function FilterSelect({
  items,
  value,
  onChange,
  className,
}: {
  items: Record<string, string>
  value: string
  onChange: (value: string) => void
  className: string
}) {
  return (
    <Select items={items} value={value} onValueChange={(v) => onChange(v ?? 'all')}>
      <SelectTrigger className={className}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(items).map(([val, label]) => (
          <SelectItem key={val} value={val}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

/** Панель фильтров: поиск, категория, статус. */
export function InventoryFilters({
  filters,
  categoryItems,
  onChange,
}: {
  filters: InventoryFilterState
  categoryItems: Record<string, string>
  onChange: (patch: Partial<InventoryFilterState>) => void
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row">
      <div className="relative flex-1">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          className="pl-9"
          placeholder="Поиск по названию, бренду или артикулу"
          value={filters.query}
          onChange={(e) => onChange({ query: e.target.value })}
        />
      </div>
      <FilterSelect
        items={categoryItems}
        value={filters.category}
        onChange={(category) => onChange({ category })}
        className="w-full sm:w-48"
      />
      <FilterSelect
        items={statusItems}
        value={filters.status}
        onChange={(status) => onChange({ status })}
        className="w-full sm:w-44"
      />
    </div>
  )
}
