import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import netlify from '@netlify/vite-plugin-tanstack-start'

// The checked-in sitemap enumerates the public marketing pages. Leave review
// pages and request-dependent endpoints on the server.
const sitemap = readFileSync(new URL('./public/sitemap.xml', import.meta.url), 'utf8')
const marketingPages = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => ({
  path: new URL(url).pathname,
}))

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    netlify(),
    tanstackStart({
      // Deliver first-paint styles with the prerendered document.
      server: { build: { inlineCss: true } },
      pages: marketingPages,
      sitemap: { enabled: false },
      prerender: {
        enabled: true,
        autoStaticPathsDiscovery: false,
        autoSubfolderIndex: false,
        crawlLinks: false,
        failOnError: true,
        concurrency: 4,
      },
    }),
    viteReact(),
  ],
})

export default config
