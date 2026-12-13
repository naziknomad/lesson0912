export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url)

    if (url.pathname === '/api/hello') {
      const name = url.searchParams.get('name')?.trim() || 'World'
      return Response.json({
        message: `Hello, ${name}!`,
        runtime: 'Cloudflare Workers',
        time: new Date().toISOString(),
      })
    }

    return Response.json({ error: 'Not found' }, { status: 404 })
  },
} satisfies ExportedHandler
