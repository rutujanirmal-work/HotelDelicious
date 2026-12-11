import { useEffect, useState } from 'react'
import { SECTION_IDS, SITE } from '../../common/constants/siteInfo'
import { botLink } from '../constants/botInfo'

const LINKS = [
  { label: 'Menu', href: `#${SECTION_IDS.menu}` },
  { label: 'Occasions', href: `#${SECTION_IDS.occasions}` },
  { label: 'Banquets', href: `#${SECTION_IDS.banquets}` },
  { label: 'Reviews', href: `#${SECTION_IDS.reviews}` },
  { label: 'Contact', href: `#${SECTION_IDS.contact}` },
]

// Transparent over the hero; turns into frosted white once the page scrolls.
function V2Navbar() {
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
        scrolled ? 'border-b border-paper-200 bg-paper-50/85 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-6 lg:px-10">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-full bg-saffron-700 font-fraunces text-base font-semibold italic text-white">
            HD
          </span>
          <span className="whitespace-nowrap font-fraunces text-lg font-semibold tracking-tight text-char-900 sm:text-2xl">
            Hotel <em className="font-normal italic text-saffron-500">Delicious</em>
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-sm font-semibold text-char-600 transition-colors hover:text-saffron-700">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={botLink()}
          target="_blank"
          rel="noreferrer"
          aria-label={`Book a table at ${SITE.name} on WhatsApp`}
          className="whitespace-nowrap rounded-full bg-char-900 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-saffron-500 sm:px-5 sm:text-sm"
        >
          Book<span className="hidden sm:inline"> a Table</span>
        </a>
      </nav>
    </header>
  )
}

export default V2Navbar
