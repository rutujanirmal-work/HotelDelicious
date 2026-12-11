import { PhoneIcon, WhatsAppIcon } from '../../common/components/Icons'
import { SECTION_IDS, SITE } from '../../common/constants/siteInfo'
import { botLink } from '../constants/botInfo'
import { BANQUETS_INTRO, TILES } from '../constants/banquetsContent'

const TONES = {
  saffron: 'bg-saffron-700 text-white',
  paper: 'bg-paper-100 text-char-900',
  dark: 'bg-char-900 text-paper-50',
}

// V2 section 5, "Bento gallery". The hall as a wall of photo tiles of
// different sizes, with its numbers set between them like tiles of their
// own. The layout lives in .bento (index.css), one grid-area per tile.
function BanquetBento() {
  return (
    <section id={SECTION_IDS.banquets} aria-labelledby="banquets-title" className="bg-paper-50 py-16 lg:py-14">
      <div className="mx-auto max-w-6xl px-5">
        <header className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.3em] text-saffron-700 sm:text-xs">{BANQUETS_INTRO.eyebrow}</p>
            <h2 id="banquets-title" className="mt-2 font-fraunces text-[1.7rem] font-semibold leading-[1.1] tracking-tight sm:text-[2.1rem]">
              {BANQUETS_INTRO.title} <em className="font-normal italic text-saffron-700">{BANQUETS_INTRO.highlight}</em>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-char-600">{BANQUETS_INTRO.line}</p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-char-900 px-4 py-2.5 text-[0.8rem] font-bold text-white transition-colors hover:bg-saffron-700"
            >
              <PhoneIcon className="size-3.5" />
              {BANQUETS_INTRO.call}
            </a>
            <a
              href={botLink(BANQUETS_INTRO.message)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2.5 text-[0.8rem] font-bold text-white transition-opacity hover:opacity-90"
            >
              <WhatsAppIcon className="size-3.5" />
              {BANQUETS_INTRO.whatsapp}
            </a>
          </div>
        </header>

        <ul className="bento mt-7">
          {TILES.map((t, i) => (
            <li key={t.area} className="bento-tile" style={{ gridArea: t.area, '--i': i }}>
              {t.type === 'photo' ? (
                <figure className="group relative size-full overflow-hidden rounded-[1.25rem] bg-paper-200">
                  {t.photo && (
                    <img
                      src={t.photo.src}
                      srcSet={t.photo.srcSet}
                      sizes={t.sizes}
                      alt={t.label}
                      width="800"
                      height="533"
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  )}
                  <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1.5 text-[0.7rem] font-bold text-char-900 backdrop-blur-sm">
                    {t.label}
                  </figcaption>
                </figure>
              ) : (
                <div className={`flex size-full flex-col justify-end rounded-[1.25rem] p-4 sm:p-5 ${TONES[t.tone]}`}>
                  <p className="font-fraunces text-[2.4rem] font-semibold leading-none tracking-tight sm:text-5xl">{t.value}</p>
                  <p className="mt-1.5 text-xs font-bold leading-snug opacity-80 sm:text-[0.8rem]">{t.label}</p>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default BanquetBento
