import { BUILT_BY, SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { FOOTER, VISIT_ADDRESS, VISIT_HOURS, VISIT_HOURS_NOTE } from '../constants/visitContent'

const YEAR = new Date().getFullYear()

const LINKS = [
  { label: 'Occasions', href: `#${SECTION_IDS.occasions}` },
  { label: 'Menu', href: `#${SECTION_IDS.menu}` },
  { label: 'Signature dishes', href: `#${SECTION_IDS.specials}` },
  { label: 'Our story', href: '#story' },
  { label: 'Banquets', href: `#${SECTION_IDS.banquets}` },
  { label: "What's on", href: '#events' },
  { label: 'Reviews', href: `#${SECTION_IDS.reviews}` },
  { label: 'Book a table', href: '#booking' },
]

// A plain white footer: the name, the sections, where and when, and how to
// reach us; then the small print and who built the site.
function V3Footer() {
  return (
    <footer className="border-t border-snow-200 bg-white px-5 pb-8 pt-12 sm:px-8 lg:pt-16">
      <div className="vf-grid mx-auto w-full max-w-[1500px] lg:w-[80vw]">
        <div>
          <p className="font-playfair text-[28px] leading-none text-ink-900">
            Hotel <em className="italic text-chilli-500">Delicious</em>
          </p>
          <p className="mt-3 max-w-[280px] text-[14px] leading-relaxed text-ink-600">{FOOTER.tagline}</p>
          <p className="mt-3 text-[13px] text-ink-600">
            <strong className="text-ink-900">{SITE.rating} ★</strong> on Google
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="vf-title">{FOOTER.explore}</p>
          <ul className="vf-links vf-two">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="vf-title">{FOOTER.visit}</p>
          <ul className="vf-links">
            {VISIT_ADDRESS.lines.map((l) => (
              <li key={l}>{l}</li>
            ))}
            {VISIT_HOURS.map((h) => (
              <li key={h.label}>
                {h.label} {h.text}
              </li>
            ))}
            <li>{VISIT_HOURS_NOTE}</li>
          </ul>
        </div>

        <div>
          <p className="vf-title">{FOOTER.contact}</p>
          <ul className="vf-links">
            <li>
              <a href={SITE.phoneHref}>{SITE.phone}</a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>
              <a href={SITE.mapHref} target="_blank" rel="noopener noreferrer">
                Google Maps
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 flex w-full max-w-[1500px] flex-col items-center justify-between gap-2 border-t border-snow-200 pt-6 text-[12.5px] text-ink-400 sm:flex-row lg:w-[80vw]">
        <p>{FOOTER.rights(YEAR)}</p>
        <p>
          {FOOTER.builtBy}{' '}
          <a href={BUILT_BY.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink-900 hover:text-chilli-700">
            {BUILT_BY.name}
          </a>
        </p>
      </div>
    </footer>
  )
}

export default V3Footer
