import handler, { createServerEntry } from '@tanstack/react-start/server-entry'

export default createServerEntry({
  async fetch(request, options) {
    if (request.method === 'GET' || request.method === 'HEAD') {
      const { pathname, search } = new URL(request.url)
      // Strip encoded U+2060 only. Other escapes must stay part of the original path.
      const cleanedPath = pathname.replace(/%e2%81%a0/gi, '')
      if (cleanedPath !== pathname) {
        const path = cleanedPath.replace(/([^/])\/$/, '$1')
        const { homePath, servicePages, servicePath } = await import('./data/servicePages')
        const knownPublicPath = (['en', 'ar'] as const).some(
          (language) =>
            homePath(language) === path ||
            servicePages.some(({ page }) => servicePath(language, page.slug) === path),
        )
        if (knownPublicPath) {
          return new Response(null, {
            status: 301,
            headers: { Location: `${path}${search}` },
          })
        }
      }
    }

    return handler.fetch(request, options)
  },
})
