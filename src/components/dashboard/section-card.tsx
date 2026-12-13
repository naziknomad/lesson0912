import type { ReactNode } from 'react'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

/** Цвет подзаголовков и описаний. */
export const subtitleColor = 'text-indigo-600 dark:text-indigo-400'

/** Карточка-секция: заголовок, цветной подзаголовок и содержимое. */
export function SectionCard({
  title,
  description,
  children,
}: {
  title: string
  description: ReactNode
  children: ReactNode
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription className={subtitleColor}>{description}</CardDescription>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  )
}
