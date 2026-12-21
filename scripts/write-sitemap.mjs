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

function imageLoc(src) {
  return `${origin}${src}`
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
  const { imagesForRoute, imageRecord } = await vite.ssrLoadModule('/src/data/images.ts')
  const urls = []

  for (const route of prerenderRoutes.filter((item) => !getRouteMeta(item)?.noindex)) {
    const images = imagesForRoute(route)
    const imageXml = images
      .flatMap((src) => {
        const record = imageRecord(src)
        return [record.src, record.webp].filter(Boolean)
      })
      .map(
        (src) => `    <image:image>
      <image:loc>${imageLoc(src)}</image:loc>
    </image:image>`,
      )
      .join('\n')

    urls.push(`  <url>
    <loc>${loc(route)}</loc>
    <lastmod>2026-12-21</lastmod>
    <changefreq>${route === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${route === '/' ? '1.0' : route.startsWith('/products') ? '0.8' : '0.6'}</priority>
${imageXml}
  </url>`)
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`
  await writeFile(path.join(siteRoot, 'dist/sitemap.xml'), xml)
  await writeFile(path.join(siteRoot, 'public/sitemap.xml'), xml)
  console.log('wrote sitemap.xml')
} finally {
  await vite.close()
}
