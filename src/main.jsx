import { startTransition, StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import { normalizePath } from './components/common/utils/normalizePath'

// Each landing version is its own chunk: a visitor on /v2 never downloads
// Version 1 (or its animation library), and the other way round. The server
// render (entry-server.jsx) still imports both through App.jsx.
const PAGES = {
  '/': () => import('./components/LandingV1/LandingV1'),
  '/v1': () => import('./components/LandingV1/LandingV1'),
  '/v2': () => import('./components/LandingV2/LandingV2'),
  '/v3': () => import('./components/LandingV3/LandingV3'),
}

const root = document.getElementById('root')
const path = normalizePath(window.location.pathname)
const { default: Page } = await (PAGES[path] ?? PAGES['/'])()
const app = (
  <StrictMode>
    <Page />
  </StrictMode>
)

// Pages pre-rendered at build time list the paths they were rendered for on
// #root. Hydrate when the visitor is on one of them; otherwise render fresh.
const prerendered = (root.dataset.paths || '').split(',').filter(Boolean).map(normalizePath)
if (prerendered.includes(path)) {
  // As a transition, hydration runs in small slices instead of one long task,
  // so the page stays responsive while React takes over the static HTML.
  startTransition(() => {
    hydrateRoot(root, app)
  })
} else {
  root.textContent = ''
  createRoot(root).render(app)
}
