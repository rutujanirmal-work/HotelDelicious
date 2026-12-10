import LandingV1 from './components/LandingV1/LandingV1'
import { normalizePath } from './components/common/utils/normalizePath'

// Landing-page versions (design proposals for the client), opened by URL:
//   /v1  Royal Ember: dark, cinematic
// "/" shows Version 1 for now; when the client picks a version, point "/"
// at it here and in scripts/prerender.mjs. Each version is its own page
// (full page loads between them), so no router library ships with the site.
const PAGES = {
  '/': LandingV1,
  '/v1': LandingV1,
}


function App({ path }) {
  const Page = PAGES[normalizePath(path)] ?? LandingV1
  return <Page />
}

export default App
