import { writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const siteRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const origin = 'https://botwelding.com'

function loc(route) {
  if (route === '/') return `${origin}/`
  return `${origin}${route.endsWith('/') ? route : `${route}/`}`
}

const vite = await createServer({
  root: siteRoot,
  server: { middlewareMode: true },
  appType: 'custom',
  configFile: path.join(siteRoot, 'vite.config.ts'),
})

try {
  const { prerenderRoutes } = await vite.ssrLoadModule('/src/data/routes.ts')
  const { getRouteMeta } = await vite.ssrLoadModule('/src/data/pageMeta.ts')
  const urls = prerenderRoutes
    .filter((route) => !getRouteMeta(route)?.noindex)
    .map(
      (route) => `  <url>
    <loc>${loc(route)}</loc>
    <changefreq>${route === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${route === '/' ? '1.0' : route.startsWith('/products') ? '0.8' : '0.6'}</priority>
  </url>`,
    )
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
  await writeFile(path.join(siteRoot, 'dist/sitemap.xml'), xml)
  await writeFile(path.join(siteRoot, 'public/sitemap.xml'), xml)
  console.log('wrote sitemap.xml')
} finally {
  await vite.close()
}
