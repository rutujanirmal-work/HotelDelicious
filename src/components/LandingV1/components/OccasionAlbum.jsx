import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m, useInView, useReducedMotion } from 'motion/react'
import { SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import { DEFAULT_OCCASION, OCCASIONS, OCCASIONS_INTRO, PHOTO_SIZES } from '../constants/occasionsContent'

const N = OCCASIONS.length
const EASE = [0.22, 1, 0.36, 1]
const STEP_MS = 5000

// Small tilt of each thumbnail print in the index, so the row looks hand-laid
const TILTS = [-4, 3, -2, 4, -3, 2]

// How each print lies in the pile, by its place from the top (0) down
const PILE = [
  { x: 0, y: 0, rotate: -2, scale: 1 },
  { x: 14, y: -10, rotate: 4, scale: 0.985 },
  { x: -16, y: -6, rotate: -6, scale: 0.97 },
  { x: 22, y: -16, rotate: 8, scale: 0.955 },
  { x: -24, y: -14, rotate: -9, scale: 0.94 },
  { x: 6, y: -22, rotate: 11, scale: 0.925 },
]

// V1 section 2: a photo album of moments celebrated at the restaurant. Like
// leafing through prints in your hands, the top photo is lifted, looked at,
// and slipped under the pile, bringing up the next moment and its story.
function OccasionAlbum() {
  const start = OCCASIONS.findIndex((o) => o.id === DEFAULT_OCCASION)
  const [{ active, prev }, setTurn] = useState({ active: start, prev: null })
  const section = useRef(null)
  const inView = useInView(section, { amount: 0.5 })
  const reduce = useReducedMotion()
  const item = OCCASIONS[active]

  const go = (i) => setTurn((t) => (i === t.active ? t : { active: i, prev: t.active }))
  const next = () => go((active + 1) % N)

  // Leaf to the next print on a timer while the album is in view (a click
  // on a print or a name restarts the timer from that moment)
  const playing = inView && !reduce
  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => setTurn((t) => ({ active: (t.active + 1) % N, prev: t.active })), STEP_MS)
    return () => clearTimeout(timer)
  }, [playing, active])

  return (
    <section
      id={SECTION_IDS.occasions}
      ref={section}
      aria-labelledby="occasions-title"
      className="relative overflow-hidden bg-ivory-50 text-ink-900 lg:h-svh lg:min-h-[620px] lg:max-h-[1000px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-10%] top-1/2 size-[64rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(201_154_75/0.2),transparent_62%)]"
      />

      <div className="relative mx-auto grid h-full grid-cols-[minmax(0,1fr)] items-center gap-16 px-4 pb-20 pt-24 sm:px-6 lg:w-[80%] lg:max-w-[1400px] lg:grid-cols-12 lg:gap-12 lg:px-0 lg:pb-10 lg:pt-28 short:lg:pt-24">
        {/* The album: a pile of prints */}
        <div className="flex min-w-0 justify-center lg:col-span-5 lg:justify-start">
          <button
            type="button"
            onClick={next}
            aria-label="Next moment"
            className="relative aspect-[3/4.35] w-[min(72vw,20rem)] cursor-pointer lg:h-[min(70svh,620px)] lg:w-auto"
          >
            {OCCASIONS.map((o, i) => {
              const pos = (i - active + N) % N
              const rest = PILE[pos]
              const z = N - pos
              const putUnder = i === prev && !reduce
              return (
                <m.figure
                  key={o.id}
                  aria-hidden={pos !== 0}
                  initial={false}
                  animate={
                    putUnder
                      ? {
                          x: [PILE[0].x, -260, -260, rest.x],
                          y: [PILE[0].y, -36, -36, rest.y],
                          rotate: [PILE[0].rotate, -12, -12, rest.rotate],
                          scale: [1, 1.03, 0.96, rest.scale],
                          zIndex: [N + 1, N + 1, z, z],
                        }
                      : { ...rest, zIndex: z }
                  }
                  transition={putUnder ? { duration: 1.5, times: [0, 0.38, 0.52, 1], ease: EASE } : { duration: 0.9, ease: EASE }}
                  className="absolute inset-0 flex flex-col bg-white p-2.5 pb-0 text-left shadow-[0_24px_50px_-24px_rgb(42_18_22/0.55)] sm:p-3 sm:pb-0"
                >
                  <span className="relative min-h-0 flex-1 overflow-hidden bg-ivory-100">
                    <img
                      src={o.src}
                      srcSet={o.srcSet}
                      sizes={PHOTO_SIZES}
                      alt={pos === 0 ? o.alt : ''}
                      width="800"
                      height="1067"
                      loading="lazy"
                      decoding="async"
                      draggable="false"
                      className="absolute inset-0 size-full object-cover"
                    />
                  </span>
                  <span className="flex h-12 items-center justify-center font-display text-base italic text-ink-600 sm:h-14 sm:text-lg">
                    {o.caption}
                  </span>
                  {pos === 0 && o.badge && (
                    <span className="absolute -right-3 -top-3 rounded-full bg-brass-500 px-3.5 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink-900 shadow-md">
                      ★ {o.badge}
                    </span>
                  )}
                </m.figure>
              )
            })}
          </button>
        </div>

        {/* The story of the moment on top */}
        <div className="min-w-0 lg:col-span-7">
          <p className="flex items-center gap-3 text-[0.65rem] font-medium uppercase tracking-label text-brass-700 sm:text-xs">
            <span className="h-px w-8 bg-brass-700/60" />
            {OCCASIONS_INTRO.eyebrow}
          </p>
          <h2 id="occasions-title" className="mt-4 font-display text-4xl font-medium leading-[1.05] sm:text-5xl">
            {OCCASIONS_INTRO.title} <em className="font-normal italic text-wine-600">{OCCASIONS_INTRO.highlight}</em>
          </h2>

          <div className="relative mt-10 min-h-[15rem] sm:min-h-[16rem] short:lg:mt-7">
            <AnimatePresence mode="wait" initial={false}>
              <m.figure
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.35, ease: EASE } }}
                exit={{ opacity: 0, y: -10, transition: { duration: 0.3 } }}
              >
                <p className="text-[0.65rem] font-medium uppercase tracking-label text-wine-600">
                  {String(active + 1).padStart(2, '0')} — {item.occasion}
                </p>
                <blockquote className="relative mt-4 max-w-xl">
                  <span
                    aria-hidden="true"
                    className="absolute -left-2 -top-8 font-display text-8xl leading-none text-brass-500/40 sm:-left-8"
                  >
                    “
                  </span>
                  <p className="relative font-display text-[1.9rem] leading-[1.15] text-ink-900 sm:text-[clamp(2rem,min(2.9vw,5.4svh),2.9rem)]">
                    {item.quote}
                  </p>
                </blockquote>
                <figcaption className="mt-5 text-sm text-ink-600">
                  <span className="font-medium text-ink-900">{item.by}</span> · {item.detail}
                </figcaption>

                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5 short:lg:mt-6">
                  <a
                    href={whatsappLink(item.message)}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-4 rounded-full bg-ink-900 py-2 pl-6 pr-2 text-sm font-medium tracking-wide text-cream-50 transition-colors hover:bg-wine-800"
                  >
                    {item.cta}
                    <span
                      aria-hidden="true"
                      className="grid size-9 place-items-center rounded-full bg-brass-500 text-ink-900 transition-transform duration-500 ease-luxe group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </a>
                  <p className="text-[0.65rem] font-medium uppercase tracking-[0.24em] text-brass-700">{item.specs}</p>
                </div>
              </m.figure>
            </AnimatePresence>
          </div>

          {/* Album index: a row of tiny prints. The current one is lifted
              and straightened, with the timer line under its name. */}
          <ol className="no-scrollbar -mx-4 mt-10 flex gap-5 overflow-x-auto px-4 pb-2 pt-3 sm:-mx-6 sm:gap-7 sm:px-6 lg:mx-0 lg:mt-10 lg:overflow-visible lg:px-0 short:lg:mt-6">
            {OCCASIONS.map((o, i) => {
              const on = i === active
              return (
                <li key={o.id} className="shrink-0">
                  <button type="button" onClick={() => go(i)} aria-pressed={on} className="group flex flex-col items-center">
                    <span
                      style={{ '--tilt': `${TILTS[i % TILTS.length]}deg` }}
                      className={`block bg-white p-1 pb-2.5 transition-[transform,box-shadow] duration-500 ease-luxe ${
                        on
                          ? '-translate-y-1.5 scale-110 shadow-[0_12px_22px_-10px_rgb(42_18_22/0.55)]'
                          : 'rotate-[var(--tilt)] shadow-[0_6px_14px_-8px_rgb(42_18_22/0.4)] group-hover:-translate-y-1 group-hover:rotate-0'
                      }`}
                    >
                      <img
                        src={o.src}
                        srcSet={o.srcSet}
                        sizes="56px"
                        alt=""
                        width="800"
                        height="1067"
                        loading="lazy"
                        decoding="async"
                        className={`block h-[3.6rem] w-[2.7rem] object-cover transition-[filter] duration-500 sm:h-[4.4rem] sm:w-[3.3rem] ${
                          on ? '' : 'grayscale-[0.5] group-hover:grayscale-0'
                        }`}
                      />
                    </span>
                    <span
                      className={`mt-3 whitespace-nowrap font-display text-base italic transition-colors ${
                        on ? 'text-wine-600' : 'text-ink-600/70 group-hover:text-ink-900'
                      }`}
                    >
                      {o.who}
                    </span>
                    <span className="relative mt-1.5 block h-px w-10 overflow-hidden">
                      {on && (
                        <span
                          key={`${o.id}-${playing}`}
                          className={`absolute inset-y-0 left-0 bg-wine-600 ${playing ? 'occasion-timer' : 'w-full'}`}
                          style={{ animationDuration: `${STEP_MS}ms` }}
                        />
                      )}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default OccasionAlbum
