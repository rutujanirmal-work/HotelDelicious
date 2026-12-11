import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from '../../common/components/Icons'
import { BUILT_BY, SECTION_IDS, SITE } from '../../common/constants/siteInfo'
import { botLink } from '../constants/botInfo'
import { CLOSING, FOOTER, NIGHT_PHOTO } from '../constants/contactContent'

// V2 section 7, "Closing banner". A full-width night photo of the restaurant
// with one big line and every way to reach us, then the footer.
function ClosingBanner() {
  return (
    <>
      <section id={SECTION_IDS.contact} aria-labelledby="contact-title" className="relative isolate overflow-hidden bg-char-900 text-paper-50">
        {NIGHT_PHOTO && (
          <img
            src={NIGHT_PHOTO.src}
            srcSet={NIGHT_PHOTO.srcSet}
            sizes="100vw"
            alt={NIGHT_PHOTO.alt}
            width="1600"
            height="1067"
            loading="lazy"
            decoding="async"
            className="closing-photo absolute inset-0 -z-10 size-full object-cover object-[70%_center]"
          />
        )}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-char-900/95 via-char-900/70 to-char-900/10" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-char-900/80 via-transparent to-transparent sm:hidden" />

        <div className="mx-auto flex min-h-[min(640px,85svh)] max-w-6xl flex-col justify-center px-5 py-20">
          <div className="closing-copy max-w-xl">
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.3em] text-saffron-300 sm:text-xs">{CLOSING.eyebrow}</p>
            <h2 id="contact-title" className="mt-3 font-fraunces text-[3.2rem] font-semibold leading-[0.95] tracking-tight sm:text-7xl lg:text-[5.5rem]">
              {CLOSING.title} <em className="font-normal italic text-saffron-300">{CLOSING.highlight}</em>
            </h2>
            <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-paper-50/75">{CLOSING.line}</p>
            <p className="mt-3 flex items-center gap-2 text-xs font-bold text-paper-50/60">
              <ClockIcon className="size-4" />
              {CLOSING.hours}
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5">
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-paper-50 px-5 py-3 text-sm font-bold text-char-900 transition-colors hover:bg-saffron-300"
              >
                <PhoneIcon className="size-4" />
                {CLOSING.call}
              </a>
              <a
                href={botLink(CLOSING.whatsappMessage)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
              >
                <WhatsAppIcon className="size-4" />
                {CLOSING.whatsapp}
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-paper-50/30 px-5 py-3 text-sm font-bold text-paper-50 transition-colors hover:border-paper-50 hover:bg-paper-50/10"
              >
                <MailIcon className="size-4" />
                {CLOSING.mail}
              </a>
              <a
                href={SITE.mapHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-paper-50/30 px-5 py-3 text-sm font-bold text-paper-50 transition-colors hover:border-paper-50 hover:bg-paper-50/10"
              >
                <PinIcon className="size-4" />
                {CLOSING.directions}
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-paper-50 text-char-900">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-full bg-saffron-700 font-fraunces text-base font-semibold italic text-white">HD</span>
              <span className="font-fraunces text-xl font-semibold tracking-tight">
                Hotel <em className="font-normal italic text-saffron-700">Delicious</em>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-char-600">{FOOTER.line}</p>
          </div>

          <div>
            <FooterTitle>Contact</FooterTitle>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={SITE.phoneHref} className="inline-flex items-center gap-2 text-char-600 transition-colors hover:text-saffron-700">
                  <PhoneIcon className="size-4 shrink-0" />
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a href={botLink(CLOSING.whatsappMessage)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-char-600 transition-colors hover:text-saffron-700">
                  <WhatsAppIcon className="size-4 shrink-0" />
                  {CLOSING.whatsapp}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 break-all text-char-600 transition-colors hover:text-saffron-700">
                  <MailIcon className="size-4 shrink-0" />
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <FooterTitle>Visit</FooterTitle>
            <a href={SITE.mapHref} target="_blank" rel="noreferrer" className="flex gap-2 text-sm leading-relaxed text-char-600 transition-colors hover:text-saffron-700">
              <PinIcon className="mt-0.5 size-4 shrink-0" />
              <span>
                {FOOTER.address.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </span>
            </a>
            <dl className="mt-4 space-y-1 text-sm">
              {FOOTER.hours.map((h) => (
                <div key={h.days} className="flex gap-3">
                  <dt className="w-20 font-bold">{h.days}</dt>
                  <dd className="text-char-600">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <FooterTitle>Explore</FooterTitle>
            <ul className="space-y-2 text-sm">
              {FOOTER.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-char-600 transition-colors hover:text-saffron-700">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-paper-200">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-char-400 sm:flex-row sm:justify-between">
            <p>{FOOTER.copyright}</p>
            <p>
              {FOOTER.builtBy}{' '}
              <a href={BUILT_BY.href} target="_blank" rel="noreferrer" className="font-bold text-char-600 transition-colors hover:text-saffron-700">
                {BUILT_BY.name}
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}

function FooterTitle({ children }) {
  return <h3 className="mb-4 text-[0.62rem] font-bold uppercase tracking-[0.25em] text-char-400">{children}</h3>
}

export default ClosingBanner
