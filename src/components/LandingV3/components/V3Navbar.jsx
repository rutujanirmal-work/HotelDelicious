import { useEffect, useState } from 'react'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'

const LINKS = [
  { label: 'Occasions', href: `#${SECTION_IDS.occasions}` },
  { label: 'Menu', href: `#${SECTION_IDS.menu}` },
  { label: 'Signature', href: `#${SECTION_IDS.specials}` },
  { label: 'Banquets', href: `#${SECTION_IDS.banquets}` },
  { label: 'Reviews', href: `#${SECTION_IDS.reviews}` },
  { label: 'Visit', href: `#${SECTION_IDS.contact}` },
]

// White text floating over the hero photo; once the page scrolls it turns
// into a white bar with dark text.
function V3Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const ink = scrolled ? 'text-ink-900' : 'text-white'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-500 ${
        scrolled ? 'bg-snow-50/90 shadow-[0_1px_0_var(--color-snow-200)] backdrop-blur-md' : 'p-2.5 sm:p-4'
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 items-center justify-between px-5 sm:h-20 sm:px-10 lg:px-14">
        <a href="#top" className={`whitespace-nowrap font-playfair text-xl font-semibold tracking-tight transition-colors duration-500 sm:text-2xl ${ink}`}>
          Hotel <em className={`font-normal italic ${scrolled ? 'text-chilli-500' : 'text-[#ffb27a]'}`}>Delicious</em>
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`text-sm font-medium transition-colors duration-500 ${
                  scrolled ? 'text-ink-600 hover:text-ink-900' : 'text-white/85 hover:text-white'
                }`}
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
          aria-label={`Book a table at ${SITE.name} on WhatsApp`}
          className="btn-shine whitespace-nowrap rounded-full bg-whatsapp px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
        >
          Book a table
        </a>
      </nav>
    </header>
  )
}

export default V3Navbar
