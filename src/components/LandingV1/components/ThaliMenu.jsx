import { useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import DietMark from '../../common/components/DietMark'
import { WhatsAppIcon } from '../../common/components/Icons'
import { SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import { MENU_INTRO, THALI_SIZES, THALIS } from '../constants/menuContent'

const EASE = [0.22, 1, 0.36, 1]
const DIETS = ['veg', 'nonveg']

// V1 section 3: the Hotel Delicious special thalis. A switch swaps the veg
// and non-veg thali (they never mix); the right side lists what is served on it.
function ThaliMenu() {
  const [diet, setDiet] = useState('veg')
  const thali = THALIS[diet]

  return (
    <section
      id={SECTION_IDS.menu}
      aria-labelledby="menu-title"
      className="relative overflow-hidden bg-night-950 text-cream-50 lg:h-svh lg:min-h-[640px] lg:max-h-[1000px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-8%] top-1/2 size-[60rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(201_154_75/0.14),transparent_60%)]"
      />

      <div className="relative mx-auto grid h-full grid-cols-[minmax(0,1fr)] items-center gap-12 px-4 pb-20 pt-24 sm:px-6 lg:w-[80%] lg:max-w-[1400px] lg:grid-cols-12 lg:gap-14 lg:px-0 lg:pb-8 lg:pt-24">
        {/* The thali */}
        <div className="flex min-w-0 justify-center lg:col-span-6">
          <div className="relative aspect-square w-[min(88vw,30rem)] lg:h-[min(76svh,620px)] lg:w-auto">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={diet}
                initial={{ rotate: 120, scale: 0.86, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: -120, scale: 0.86, opacity: 0 }}
                transition={{ duration: 0.75, ease: EASE }}
                className="absolute inset-0"
              >
                <img
                  src={thali.src}
                  srcSet={thali.srcSet}
                  sizes={THALI_SIZES}
                  alt={thali.alt}
                  width="1200"
                  height="1200"
                  loading="lazy"
                  decoding="async"
                  className="size-full drop-shadow-[0_40px_50px_rgb(0_0_0/0.45)]"
                />
              </m.div>
            </AnimatePresence>

          </div>
        </div>

        {/* The menu card */}
        <div className="min-w-0 lg:col-span-6">
          <p className="flex items-center gap-3 text-[0.65rem] font-medium uppercase tracking-label text-brass-500 sm:text-xs">
            <span className="h-px w-8 bg-brass-500/60" />
            {MENU_INTRO.eyebrow}
          </p>
          <h2 id="menu-title" className="mt-4 font-display text-4xl font-medium leading-[1.05] sm:text-5xl">
            {MENU_INTRO.title}{' '}
            <AnimatePresence mode="wait" initial={false}>
              <m.em
                key={diet}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="inline-block font-normal italic text-brass-300"
              >
                {thali.name}
              </m.em>
            </AnimatePresence>
          </h2>
          <p className="mt-3 max-w-md text-sm font-light leading-relaxed text-cream-300 sm:text-base short:lg:text-sm">{thali.line}</p>

          {/* Veg / Non-veg: two separate thalis */}
          <div role="group" aria-label="Choose your thali" className="mt-6 inline-flex rounded-full border border-cream-500/30 p-1 short:lg:mt-4">
            {DIETS.map((d) => {
              const on = d === diet
              return (
                <button
                  key={d}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setDiet(d)}
                  className={`flex items-center gap-2.5 rounded-full px-5 py-2 text-sm font-medium transition-colors duration-300 ${
                    on ? 'bg-cream-50 text-ink-900' : 'text-cream-300 hover:text-cream-50'
                  }`}
                >
                  <DietMark nonVeg={d === 'nonveg'} />
                  {THALIS[d].label}
                </button>
              )
            })}
          </div>

          {/* What is served on the thali */}
          <p className="mt-7 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-cream-500 short:lg:mt-4">
            On the thali
          </p>
          <AnimatePresence mode="wait" initial={false}>
            <m.ul
              key={diet}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              variants={{ show: { transition: { staggerChildren: 0.035 } } }}
              className="mt-3 grid grid-cols-1 gap-x-8 border-t border-cream-500/15 sm:grid-cols-2"
            >
              {thali.items.map((item) => (
                <m.li
                  key={item}
                  variants={{
                    hidden: { opacity: 0, y: 8 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
                  }}
                  className="flex items-center gap-3 border-b border-cream-500/15 py-2 font-display text-lg text-cream-50 short:lg:py-[0.3rem] short:lg:text-[1.05rem]"
                >
                  <span aria-hidden="true" className="size-1.5 shrink-0 rotate-45 bg-brass-500" />
                  {item}
                </m.li>
              ))}
            </m.ul>
          </AnimatePresence>

          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 short:lg:mt-4">
            <a
              href={whatsappLink(thali.message)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brass-500 px-6 py-3 text-sm font-medium tracking-wide text-night-950 shadow-[0_12px_40px_-12px_rgb(201_154_75/0.7)] transition-colors hover:bg-brass-300"
            >
              <WhatsAppIcon className="size-4" />
              {MENU_INTRO.cta}
            </a>
            <a
              href={whatsappLink(MENU_INTRO.moreMessage)}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-brass-300 underline decoration-brass-500/50 underline-offset-4 transition-colors hover:text-brass-100"
            >
              {MENU_INTRO.more} →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ThaliMenu
