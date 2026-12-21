import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const rootDir = path.dirname(fileURLToPath(import.meta.url))
const siteRoot = path.resolve(rootDir, '..')
const distDir = path.join(siteRoot, 'dist')
const origin = 'https://botwelding.com'

function outPathForRoute(route) {
  if (route === '/') return path.join(distDir, 'index.html')
  return path.join(distDir, route.slice(1), 'index.html')
}

function absoluteUrl(pathOrUrl = '/') {
  if (pathOrUrl.startsWith('http')) return pathOrUrl
  let normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`
  if (normalized === '/') return `${origin}/`
  if (/\.[a-zA-Z0-9]+$/.test(normalized)) return `${origin}${normalized}`
  if (!normalized.endsWith('/')) normalized += '/'
  return `${origin}${normalized}`
}

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function escapeAttr(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function applyHead(html, meta, imageMeta, route) {
  if (!meta) return html
  const url = absoluteUrl(meta.path)
  const imagePath = meta.image || '/images/collaborative-welding-robot-gcr10-1300-station.jpg'
  const image = absoluteUrl(imagePath)
  const record = imageMeta(imagePath)
  const webp = record.webp || imagePath.replace(/\.jpe?g$/i, '.webp')
  const preloadLcp =
    route === '/' ||
    route.startsWith('/products/') ||
    route.startsWith('/blog/') ||
    route === '/contact' ||
    route.startsWith('/lp/')
  let next = html
  next = next.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`)
  next = next.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
  )
  next = next.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/, `<link rel="canonical" href="${escapeAttr(url)}" />`)
  next = next.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escapeAttr(meta.title)}" />`)
  next = next.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
  )
  next = next.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/, `<meta property="og:url" content="${escapeAttr(url)}" />`)
  next = next.replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/, `<meta property="og:image" content="${escapeAttr(image)}" />`)
  next = next.replace(/<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/>/, `<meta property="og:image:alt" content="${escapeAttr(record.alt)}" />`)
  next = next.replace(/<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/>/, `<meta property="og:image:width" content="${record.width}" />`)
  next = next.replace(/<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/>/, `<meta property="og:image:height" content="${record.height}" />`)
  next = next.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`)
  next = next.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
  )
  next = next.replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/, `<meta name="twitter:image" content="${escapeAttr(image)}" />`)
  next = next.replace(/<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/>/, `<meta name="twitter:image:alt" content="${escapeAttr(record.alt)}" />`)
  if (preloadLcp) {
    next = next.replace(
      /<link\s+rel="preload"\s+as="image"\s+href="[^"]*"\s+type="image\/webp"\s*\/>/,
      `<link rel="preload" as="image" href="${escapeAttr(webp)}" type="image/webp" />`,
    )
  } else {
    next = next.replace(/\s*<link\s+rel="preload"\s+as="image"\s+href="[^"]*"\s+type="image\/webp"\s*\/>/, '')
  }
  if (meta.noindex) {
    next = next.replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
      `<meta name="robots" content="noindex, nofollow" />`,
    )
  }
  return next
}

const vite = await createServer({
  root: siteRoot,
  server: { middlewareMode: true },
  appType: 'custom',
  configFile: path.join(siteRoot, 'vite.config.ts'),
})

try {
  const template = await readFile(path.join(distDir, 'index.html'), 'utf8')
  const [{ render }, { getRouteMeta }, { prerenderRoutes }, { imageRecord }] = await Promise.all([
    vite.ssrLoadModule('/src/entry-server.tsx'),
    vite.ssrLoadModule('/src/data/pageMeta.ts'),
    vite.ssrLoadModule('/src/data/routes.ts'),
    vite.ssrLoadModule('/src/data/images.ts'),
  ])

  for (const route of prerenderRoutes) {
    const appHtml = render(route)
    const meta = getRouteMeta(route)
    let html = template.replace(/<div id="root"><\/div>/, `<div id="root">${appHtml}</div>`)
    html = applyHead(html, meta, imageRecord, route)
    const outFile = outPathForRoute(route)
    await mkdir(path.dirname(outFile), { recursive: true })
    await writeFile(outFile, html, 'utf8')
    console.log(`prerendered ${route}`)
  }
} finally {
  await vite.close()
}
