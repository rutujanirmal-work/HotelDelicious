import { useEffect, useState } from 'react'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'

const LINKS = [
  { label: 'Menu', href: `#${SECTION_IDS.menu}` },
  { label: 'Occasions', href: `#${SECTION_IDS.occasions}` },
  { label: 'Banquets', href: `#${SECTION_IDS.banquets}` },
  { label: 'Reviews', href: `#${SECTION_IDS.reviews}` },
  { label: 'Contact', href: `#${SECTION_IDS.contact}` },
]

// Transparent over the hero; turns into dark glass once the page scrolls.
function V1Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled ? 'border-b border-night-700/70 bg-night-950/90 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-10">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-full border border-brass-500/60 font-display text-lg italic text-brass-300">
            HD
          </span>
          <span className="font-display text-xl font-medium tracking-wide text-cream-50 sm:text-2xl">
            Hotel <em className="italic text-brass-300">Delicious</em>
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs font-medium uppercase tracking-[0.22em] text-cream-300 transition-colors hover:text-brass-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={whatsappLink()}
          target="_blank"
          rel="noreferrer"
          aria-label={`Reserve a table at ${SITE.name} on WhatsApp`}
          className="rounded-full border border-brass-500/60 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-brass-300 transition-colors hover:bg-brass-500 hover:text-night-950 sm:px-5"
        >
          Reserve
        </a>
      </nav>
    </header>
  )
}

export default V1Navbar
