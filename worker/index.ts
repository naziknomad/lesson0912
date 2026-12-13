import type { InventoryResponse, MovementsResponse } from '../shared/types.ts'
import { buildMovements, products } from './data.ts'

const STORE_NAME = 'Электромир'

export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url)

    if (request.method !== 'GET') {
      return Response.json({ error: 'Method not allowed' }, { status: 405 })
    }

    if (url.pathname === '/api/inventory') {
      const body: InventoryResponse = {
        store: STORE_NAME,
        generatedAt: new Date().toISOString(),
        products,
      }
      return Response.json(body)
    }

    if (url.pathname === '/api/movements') {
      const requested = Number(url.searchParams.get('days'))
      const days = Number.isInteger(requested) && requested > 0 ? Math.min(requested, 90) : 30
      const body: MovementsResponse = { days, movements: buildMovements(days) }
      return Response.json(body)
    }

    return Response.json({ error: 'Not found' }, { status: 404 })
  },
} satisfies ExportedHandler
