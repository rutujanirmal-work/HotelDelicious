import { useState } from 'react'
import DietMark from '../../common/components/DietMark'
import { PhoneIcon, WhatsAppIcon } from '../../common/components/Icons'
import { SECTION_IDS, SITE } from '../../common/constants/siteInfo'
import { botLink } from '../constants/botInfo'
import { CATEGORIES, MENU_INTRO, PLATE_SIZES } from '../constants/menuContent'

// V2 section 3, the menu. Category tabs over a grid of dish cards; each plate
// sits half out of its card, with Call and WhatsApp buttons under it.
function MenuShowcase() {
  const [category, setCategory] = useState(CATEGORIES[0].id)
  const { dishes } = CATEGORIES.find((c) => c.id === category)

  return (
    <section id={SECTION_IDS.menu} aria-labelledby="menu-title" className="bg-paper-50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.3em] text-saffron-700 sm:text-xs">{MENU_INTRO.eyebrow}</p>
          <h2 id="menu-title" className="mt-3 font-fraunces text-[1.85rem] font-semibold leading-[1.05] tracking-tight sm:text-[2.5rem] lg:text-[2.75rem]">
            {MENU_INTRO.title} <em className="font-normal italic text-saffron-700">{MENU_INTRO.highlight}</em>
          </h2>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-char-600">{MENU_INTRO.line}</p>
        </header>

        <div className="mt-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Menu categories">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={category === c.id}
              onClick={() => setCategory(c.id)}
              className={`rounded-full border px-4 py-2 text-xs font-bold transition-colors sm:px-5 sm:text-sm ${
                category === c.id
                  ? 'border-char-900 bg-char-900 text-white'
                  : 'border-char-900/10 bg-white text-char-600 hover:border-saffron-300 hover:text-saffron-700'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <ul key={category} className="mt-20 grid grid-cols-2 gap-x-3 gap-y-20 sm:mt-24 sm:gap-x-5 lg:grid-cols-4 lg:gap-y-24">
          {dishes.map((d, i) => (
            <li key={d.id} className="menu-card group" style={{ '--i': i }}>
              <article className="relative flex h-full flex-col items-center rounded-[1.75rem] border border-char-900/6 bg-white px-3 pb-4 pt-[calc(var(--plate-w)*0.62)] text-center shadow-[0_24px_50px_-36px_rgb(28_26_23/0.5)] sm:px-5 sm:pb-5">
                {d.photo && (
                  <img
                    src={d.photo.src}
                    srcSet={d.photo.srcSet}
                    sizes={PLATE_SIZES}
                    alt={d.name}
                    width="480"
                    height="480"
                    loading="lazy"
                    decoding="async"
                    className="menu-plate"
                  />
                )}
                <p className="flex items-center gap-1.5 text-[0.58rem] font-bold uppercase tracking-[0.2em] text-leaf-700 sm:text-[0.62rem]">
                  <DietMark nonVeg={d.nonVeg} />
                  {d.nonVeg ? 'Non-veg' : 'Veg'}
                </p>
                <h3 className="mt-1.5 font-fraunces text-[1.05rem] font-medium leading-tight tracking-tight sm:text-xl">{d.name}</h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-char-600 sm:text-sm">{d.line}</p>

                <div className="mt-auto grid w-full grid-cols-1 gap-1.5 pt-4 sm:grid-cols-2">
                  <a
                    href={SITE.phoneHref}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-char-900 px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-saffron-700"
                  >
                    <PhoneIcon className="size-3.5" />
                    {MENU_INTRO.call}
                  </a>
                  <a
                    href={botLink(MENU_INTRO.message(d.name))}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-whatsapp px-3 py-2.5 text-xs font-bold text-white transition-opacity hover:opacity-90"
                  >
                    <WhatsAppIcon className="size-3.5" />
                    {MENU_INTRO.whatsapp}
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default MenuShowcase
