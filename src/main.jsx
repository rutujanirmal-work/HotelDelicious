import { startTransition, StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { normalizePath } from './components/common/utils/normalizePath'

const root = document.getElementById('root')
const path = normalizePath(window.location.pathname)
const app = (
  <StrictMode>
    <App path={path} />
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
