import { useRef, useState } from 'react'
import { m, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { ArrowDownIcon, StarIcon, WhatsAppIcon } from '../../common/components/Icons'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { DISHES, HERO } from '../constants/heroContent'
import { tableTurn } from '../constants/tableTimeline'
import DishStory from './DishStory'
import TurningTable from './TurningTable'

const N = DISHES.length

// Version 1 hero, "The Turning Table". The stage stays pinned while you
// scroll through this tall section; the table in the bottom-right turns and
// brings each signature dish into the spotlight, with its name and price
// pinned right beside the plate. The left side stays still: who we are, a
// few facts and the buttons. Scroll is the only control.
function HeroTurningTable() {
  const section = useRef(null)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const turn = useTransform(scrollYProgress, (p) => tableTurn(p, N))

  const [front, setFront] = useState(0)
  const frontRef = useRef(0)
  useMotionValueEvent(turn, 'change', (t) => {
    const f = Math.round(t)
    if (f !== frontRef.current) {
      frontRef.current = f
      setFront(f)
    }
  })

  return (
    <section id="top" ref={section} aria-label={`${SITE.name} signature dishes`} className="relative h-[560svh]">
      <div className="turning-stage sticky top-0 h-svh overflow-hidden">
        {/* Wine glow behind the text */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-56 top-[10%] size-[56rem] rounded-full bg-[radial-gradient(circle,rgb(140_34_48/0.46),transparent_65%)]"
        />

        <TurningTable turn={turn} />
        <DishStory front={front} />

        <div className="relative mx-auto flex h-full max-w-7xl flex-col px-4 pt-20 sm:px-6 sm:pt-24 lg:justify-center lg:px-10 lg:pb-14 lg:pt-20">
          <div className="turning-text">
            <p className="text-[0.65rem] font-medium uppercase tracking-label text-brass-500 sm:text-xs">{HERO.eyebrow}</p>

            <h1 className="mt-3 font-display text-5xl font-medium leading-[0.95] text-cream-50 sm:mt-4 sm:text-[clamp(3.5rem,min(7.5vw,11vh,5vw),6.5rem)]">
              Hotel <em className="font-normal italic text-brass-300">Delicious</em>
            </h1>

            <p className="mt-3 font-display text-xl italic text-cream-50 sm:mt-4 sm:text-2xl">{HERO.tagline}</p>
            <p className="mt-2 hidden max-w-md text-[0.95rem] font-light leading-relaxed text-cream-300 sm:block short:hidden">
              {HERO.intro}
            </p>

            <div className="my-5 h-px w-24 bg-gradient-to-r from-brass-500/70 to-transparent sm:my-7 short:sm:my-4" />

            <ul className="grid max-w-md grid-cols-3 gap-3 sm:gap-5 max-sm:short:hidden">
              {HERO.facts.map((f) => (
                <li key={f.value} className="border-l border-brass-500/40 pl-3">
                  <p className="font-display text-lg leading-tight text-brass-300 sm:text-[1.35rem]">{f.value}</p>
                  <p className="mt-0.5 text-[0.6rem] uppercase tracking-[0.16em] text-cream-500 sm:text-[0.65rem]">{f.label}</p>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 short:sm:mt-5">
              <a
                href={whatsappLink(`Hi ${SITE.name}, I'd like to reserve a table.`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brass-500 px-5 py-3 text-sm font-medium tracking-wide text-night-950 shadow-[0_12px_40px_-12px_rgb(201_154_75/0.7)] transition-colors hover:bg-brass-300 sm:px-7"
              >
                <WhatsAppIcon className="size-4" />
                Reserve a Table
              </a>
              <a
                href={`#${SECTION_IDS.menu}`}
                className="rounded-full border border-brass-500/50 bg-night-950/80 px-5 py-3 text-sm font-medium tracking-wide text-brass-300 transition-colors hover:border-brass-300 hover:text-brass-100 sm:px-7"
              >
                View Menu
              </a>
            </div>
          </div>
        </div>

        {/* Bottom-left: rating and scroll progress */}
        <div className="pointer-events-none absolute bottom-6 left-0 right-0 mx-auto hidden max-w-7xl items-end justify-between px-6 sm:flex lg:px-10 short:bottom-4">
          <div className="flex items-center gap-6">
            <p className="flex items-center gap-2 text-sm text-cream-300 short:hidden">
              <StarIcon className="size-4 text-brass-500" />
              <span className="font-medium text-cream-50">{SITE.rating}</span>
              <span className="text-cream-500">· {SITE.reviews.toLocaleString('en-IN')} Google reviews</span>
            </p>
            <ol className="flex gap-1.5" aria-label="Dish progress">
              {DISHES.map((item, i) => (
                <ProgressDash key={item.id} turn={turn} index={i} />
              ))}
            </ol>
          </div>
          <m.p
            style={{ opacity: useTransform(scrollYProgress, [0, 0.06], [1, 0]) }}
            className="flex items-center gap-2 text-[0.65rem] uppercase tracking-label text-cream-500"
          >
            {HERO.scrollHint}
            <ArrowDownIcon className="size-4 animate-bounce text-brass-500 [animation-delay:1.2s] [animation-iteration-count:3]" />
          </m.p>
        </div>
      </div>
    </section>
  )
}

// One progress dash: fills while the table turns toward that dish.
function ProgressDash({ turn, index }) {
  const fill = useTransform(turn, (t) => Math.min(Math.max(t - index + 1, 0), 1))
  return (
    <li className="h-0.5 w-6 overflow-hidden rounded-full bg-night-700">
      <m.span className="block h-full origin-left bg-brass-500" style={{ scaleX: fill }} />
    </li>
  )
}

export default HeroTurningTable
