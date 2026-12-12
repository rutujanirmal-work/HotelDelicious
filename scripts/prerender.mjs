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

// Inline the stylesheet. Each version preloads the latin font files its hero
// uses (see FONTS), so its text is drawn in the real font from the first
// paint (no fallback-to-font swap shift).
const cssLink = template.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/)
let css = ''
if (cssLink) {
  css = await readFile(path.join(dist, cssLink[1]), 'utf8')
  template = template.replace(cssLink[0], () => `<!-- font-preloads --><style>${css}</style>`)
}
const fontPreloads = (names) =>
  names
    .map((name) => css.match(new RegExp(`/assets/${name}-[^)"']+\\.woff2`))?.[0])
    .filter(Boolean)
    .map((href) => `<link rel="preload" as="font" type="font/woff2" href="${href}" crossorigin>`)
    .join('')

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

// Route → output file. "/" shows Version 1 for now (see PAGES in App.jsx).
const ROUTES = {
  '/': 'index.html',
  '/v1': 'v1/index.html',
  '/v2': 'v2/index.html',
  '/v3': 'v3/index.html',
}

const V1_FONTS = ['cormorant-latin-wght-normal', 'cormorant-latin-wght-italic', 'jost-latin-wght-normal']
const V2_FONTS = ['fraunces-latin-wght-normal', 'fraunces-latin-wght-italic', 'manrope-latin-wght-normal']
const V3_FONTS = ['playfair-display-latin-wght-normal', 'playfair-display-latin-wght-italic', 'dm-sans-latin-wght-normal']
const FONTS = { '/': V1_FONTS, '/v1': V1_FONTS, '/v2': V2_FONTS, '/v3': V3_FONTS }

// index.html's <!-- route-head --> block (theme colour, description, title,
// hero image preloads) is written for Version 1. Other versions swap it.
// Keep the image srcset/sizes in step with that version's heroContent.js.
const v2Preload = (name, widths, sizes, priority) =>
  `<link rel="preload" as="image" href="/hero-v2/${name}-${widths.at(-1)}.webp" imagesrcset="${widths
    .map((w) => `/hero-v2/${name}-${w}.webp ${w}w`)
    .join(', ')}" imagesizes="${sizes}" fetchpriority="${priority}">`
// Version 3: only the first close-up is preloaded, the 3:4 slice on phones
// and the wide photo elsewhere (see LandingV3/constants/heroContent.js).
const v3Set = (name, suffix, widths) => widths.map((w) => `/hero-v3/${name}${suffix}-${w}.webp ${w}w`).join(', ')
const v3Shot = (name) =>
  `<link rel="preload" as="image" media="(max-width: 767px)" imagesrcset="${v3Set(name, '-tall', [480, 720])}" imagesizes="100vw" fetchpriority="high">` +
  `<link rel="preload" as="image" media="(min-width: 768px)" imagesrcset="${v3Set(name, '', [828, 1280, 1672])}" imagesizes="100vw" fetchpriority="high">`
const HEADS = {
  '/v3': [
    '<meta name="theme-color" content="#ffffff">',
    '<meta name="description" content="Hotel Delicious, Pune: dum biryani, butter chicken, tandoori and more, cooked fresh. Book a table on WhatsApp.">',
    '<title>Hotel Delicious | Food You Can Almost Smell</title>',
    v3Shot('paneer-tikka'),
  ].join(''),
  '/v2': [
    '<meta name="theme-color" content="#fffdf8">',
    '<meta name="description" content="Hotel Delicious: fresh, slow-cooked Indian food in Pune. Book a table, birthday or banquet in seconds on WhatsApp.">',
    '<title>Hotel Delicious | Fresh Indian Kitchen · Book on WhatsApp</title>',
    ...['tomato', 'butter', 'chicken-tikka', 'cream', 'red-chillies'].map((name) =>
      v2Preload(name, [240, 420], '(max-width: 767px) 28vw, 15vw', 'high'),
    ),
  ].join(''),
}

// Each page lists every path that renders the same markup, so a server that
// answers /v1 with index.html (SPA fallback) can still hydrate it.
const rendered = Object.fromEntries(Object.keys(ROUTES).map((url) => [url, render(url)]))

for (const [url, file] of Object.entries(ROUTES)) {
  const paths = Object.keys(ROUTES).filter((other) => rendered[other] === rendered[url])
  let html = template
    .replace('<!-- font-preloads -->', () => fontPreloads(FONTS[url]))
    .replace('<div id="root"></div>', () => `<div id="root" data-paths="${paths.join(',')}">${rendered[url]}</div>`)
  if (HEADS[url]) html = html.replace(/<!-- route-head -->[\s\S]*?<!-- \/route-head -->/, () => HEADS[url])
  const out = path.join(dist, file)
  await mkdir(path.dirname(out), { recursive: true })
  await writeFile(out, html)
  console.log(`prerendered ${url} → dist/${file}`)
}

await rm(serverDir, { recursive: true, force: true })
