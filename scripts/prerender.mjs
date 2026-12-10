// Turns the landing routes into static HTML after `vite build`, so the hero
// (table, first dish, title) paints before any JavaScript runs, then React
// hydrates it. Also inlines the CSS so it does not block the first paint.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const serverDir = path.resolve('dist-server')
const { render } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href)

let template = await readFile(path.join(dist, 'index.html'), 'utf8')

// Inline the stylesheet.
const cssLink = template.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/)
if (cssLink) {
  const css = await readFile(path.join(dist, cssLink[1]), 'utf8')
  // Preload the three latin font files the hero uses, so the text is drawn
  // in its real font from the first paint (no fallback-to-font swap shift).
  const fonts = ['cormorant-latin-wght-normal', 'cormorant-latin-wght-italic', 'jost-latin-wght-normal']
    .map((name) => css.match(new RegExp(`/assets/${name}-[^)"']+\\.woff2`))?.[0])
    .filter(Boolean)
  const preloads = fonts
    .map((href) => `<link rel="preload" as="font" type="font/woff2" href="${href}" crossorigin>`)
    .join('')
  template = template.replace(cssLink[0], () => `${preloads}<style>${css}</style>`)
}

// The page is fully pre-rendered, so the app script is only needed for the
// animations. Start it once the page has loaded, so it never competes with
// the hero image and fonts for bandwidth on slow phones.
const appScript = template.match(/<script type="module" crossorigin src="([^"]+)"><\/script>/)
if (appScript) {
  template = template.replace(
    appScript[0],
    () =>
      `<script>(function(){function s(){var e=document.createElement('script');e.type='module';e.src='${appScript[1]}';document.head.appendChild(e)}if(document.readyState==='complete')s();else addEventListener('load',s,{once:true})})()</script>`,
  )
}

// Route → output file. "/" shows Version 1 for now (see HOME in AppRoutes).
const ROUTES = {
  '/': 'index.html',
  '/v1': 'v1/index.html',
}

// Each page lists every path that renders the same markup, so a server that
// answers /v1 with index.html (SPA fallback) can still hydrate it.
const rendered = Object.fromEntries(Object.keys(ROUTES).map((url) => [url, render(url)]))

for (const [url, file] of Object.entries(ROUTES)) {
  const paths = Object.keys(ROUTES).filter((other) => rendered[other] === rendered[url])
  const html = template.replace(
    '<div id="root"></div>',
    () => `<div id="root" data-paths="${paths.join(',')}">${rendered[url]}</div>`,
  )
  const out = path.join(dist, file)
  await mkdir(path.dirname(out), { recursive: true })
  await writeFile(out, html)
  console.log(`prerendered ${url} → dist/${file}`)
}

await rm(serverDir, { recursive: true, force: true })
