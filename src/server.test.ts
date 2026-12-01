// @vitest-environment node
import { readFileSync } from 'node:fs'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import handler from '@tanstack/react-start/server-entry'
import server from './server'

vi.mock('@tanstack/react-start/server-entry', () => ({
  default: { fetch: vi.fn(() => new Response(null, { status: 404 })) },
  createServerEntry: (entry: unknown) => entry,
}))

const origin = 'https://starcleaningkw.com'
const sitemap = readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8')
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
  ([, url]) => new URL(url).pathname,
)
const query = '?gclid=example%2Bclick&utm_source=example&tag=%E2%81%A0&tag=second&empty='

beforeEach(() => vi.clearAllMocks())

describe('public URL normalization', () => {
  it.each(paths)('redirects an invisible suffix on %s and keeps the exact query', async (path) => {
    const response = await server.fetch(new Request(`${origin}${path}\u2060${query}`))

    expect(response.status).toBe(301)
    expect(response.headers.get('location')).toBe(`${path}${query}`)
    expect(response.body).toBeNull()
    expect(handler.fetch).not.toHaveBeenCalled()
  })

  it.each([
    ['/a%e2%81%a0r/diwaniya%E2%81%A0-cleaning', '/ar/diwaniya-cleaning'],
    ['/ar/%E2%81%A0', '/ar'],
    ['/diwaniya-cleaning%E2%81%A0/', '/diwaniya-cleaning'],
  ])('normalizes a known route from %s for HEAD', async (requestPath, canonicalPath) => {
    const response = await server.fetch(new Request(origin + requestPath, { method: 'HEAD' }))

    expect(response.status).toBe(301)
    expect(response.headers.get('location')).toBe(canonicalPath)
    expect(response.body).toBeNull()
  })

  it.each([
    ['GET', '/services/house-cleaning/'],
    ['GET', '/ar?note=%E2%81%A0'],
    ['GET', '/ar/services/unknown%E2%81%A0'],
    ['GET', '/services/diwaniya-cleaning%E2%81%A0'],
    ['GET', '/services/house-cleaning%25E2%2581%25A0'],
    ['GET', '/services/house-cleaning%E2%80%8B%E2%81%A0'],
    ['GET', '/%E2%81%A0/review'],
    ['GET', '/%E2%81%A0/services/house-cleaning'],
    ['POST', '/ar/diwaniya-cleaning%E2%81%A0'],
    ['POST', '/__forms.html'],
  ])('passes %s %s to the original handler', async (method, path) => {
    const request = new Request(origin + path, { method })
    const response = await server.fetch(request)

    expect(handler.fetch).toHaveBeenCalledExactlyOnceWith(request, undefined)
    expect(response.status).toBe(404)
    expect(response.headers.has('location')).toBe(false)
  })
})
