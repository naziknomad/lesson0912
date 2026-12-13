import { defineConfig } from 'cf/config'
import * as entrypoint from './worker/index.ts' with { type: 'cf-worker' }

export default defineConfig({
  worker: {
    name: 'lesson0912',
    compatibilityDate: '2026-12-08',
    entrypoint,
    observability: { enabled: true },
    assets: { notFoundHandling: 'single-page-application' },
  },
})
