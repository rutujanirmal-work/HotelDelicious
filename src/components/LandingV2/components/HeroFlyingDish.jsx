import { Fragment, useEffect, useRef, useState } from 'react'
import { StarIcon, WhatsAppIcon } from '../../common/components/Icons'
import { SECTION_IDS, SITE } from '../../common/constants/siteInfo'
import { botLink } from '../constants/botInfo'
import { activeDish, START_U, STEP_MS } from '../constants/flyTimeline'
import { DISHES, HERO } from '../constants/heroContent'
import DishCard from './DishCard'
import FlyingStage from './FlyingStage'

const N = DISHES.length
const START_DELAY_MS = 900

// Version 2 hero, "Hawa me banti dish". Everything is centred and plays on
// its own, one screen tall: ingredients fly in
// from all four edges of the screen and fall into the middle, the plated
// dish rises from below to catch them (its name huge and faint behind it),
// then carries on out through the top as the next ingredients arrive.
function HeroFlyingDish() {
  const section = useRef(null)
  const stage = useRef(null)
  const progressDots = useRef([])
  const [active, setActive] = useState(0)

  // Autoplay: a single requestAnimationFrame loop moves `u` forward in time
  // and loops through the dishes forever (no scrolling needed). It starts a
  // moment after load (or at the first touch), pauses while the hero is off
  // screen, and stays on the first plated dish for reduced-motion visitors.
  useEffect(() => {
    let frame = 0
    let last = 0
    let u = START_U
    let current = 0
    let visible = true
    let started = false
    const draw = () => {
      stage.current?.render(u)
      const a = activeDish(u)
      progressDots.current.forEach((dot, i) => {
        if (dot) dot.style.transform = `scaleY(${i === a ? 1 : 0})`
      })
      if (a !== current) {
        current = a
        setActive(a)
      }
    }
    const tick = (now) => {
      frame = 0
      if (last) u = (u + (now - last) / STEP_MS) % N
      last = now
      draw()
      if (visible) frame = requestAnimationFrame(tick)
    }
    const play = () => {
      if (!frame && visible && started) {
        last = 0
        frame = requestAnimationFrame(tick)
      }
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      u = 0.6
      draw()
      return undefined
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) play()
      else {
        cancelAnimationFrame(frame)
        frame = 0
      }
    })
    observer.observe(section.current)
    const start = () => {
      if (started) return
      started = true
      window.clearTimeout(timer)
      play()
    }
    const timer = window.setTimeout(start, START_DELAY_MS)
    window.addEventListener('pointerdown', start, { once: true, passive: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('pointerdown', start)
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [])

  return (
    <section id="top" ref={section} aria-label={`${SITE.name} signature dishes`} className="relative h-svh">
      <div className="fly-scene relative h-svh overflow-hidden">
        <FlyingStage ref={stage} />

        {/* Top: the promise */}
        <div className="relative z-10 px-5 pt-20 text-center sm:pt-24 short:sm:pt-20">
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.3em] text-saffron-700 sm:text-xs">{HERO.eyebrow}</p>
          <h1 className="mx-auto mt-2 max-w-[22rem] font-fraunces text-[1.9rem] font-semibold leading-[1.05] tracking-tight text-char-900 sm:max-w-none sm:text-[clamp(2.2rem,min(3.6vw,6vh),3.6rem)]">
            {HERO.title.map((part) => (
              <Fragment key={part}>
                <span className="whitespace-nowrap">{part}</span>{' '}
              </Fragment>
            ))}
            <em className="font-normal italic text-saffron-700">{HERO.highlight}</em>
          </h1>
        </div>

        {/* Bottom: the dish in the middle, and the way to book it */}
        <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-6 sm:pb-8 short:sm:pb-5">
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <DishCard active={active} />
            <div className="mt-3 flex items-center gap-2 sm:mt-5 sm:gap-2.5">
              <a
                href={botLink()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-saffron-700 px-4 py-3 text-[0.8rem] font-bold text-white shadow-[0_14px_34px_-14px_rgb(224_118_31/0.9)] transition-colors hover:bg-char-900 sm:px-6 sm:text-sm"
              >
                <WhatsAppIcon className="size-4" />
                Book on WhatsApp
              </a>
              <a
                href={`#${SECTION_IDS.menu}`}
                className="hidden whitespace-nowrap rounded-full border border-char-900/15 bg-paper-50/80 px-4 py-3 text-[0.8rem] font-bold text-char-900 transition-colors hover:border-saffron-500 hover:text-saffron-700 sm:inline-block sm:px-6 sm:text-sm"
              >
                See the Menu
              </a>
            </div>
          </div>
        </div>

        {/* Left: rating. Right: one bar per dish, lit while it is on the plate. */}
        <p className="absolute bottom-9 left-6 hidden items-center gap-1.5 text-sm text-char-600 lg:left-10 lg:flex short:hidden">
          <StarIcon className="size-4 text-saffron-500" />
          <span className="font-bold text-char-900">{SITE.rating}</span>
          <span>· {SITE.reviews.toLocaleString('en-IN')} Google reviews</span>
        </p>
        <ol className="absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col gap-2 md:flex lg:right-10" aria-label="Dish progress">
          {DISHES.map((dish, i) => (
            <li key={dish.id} className="h-7 w-1 overflow-hidden rounded-full bg-paper-200" title={dish.highlight}>
              <span
                ref={(el) => (progressDots.current[i] = el)}
                className="block size-full origin-top rounded-full bg-saffron-500"
                style={{ transform: `scaleY(${i === 0 ? 1 : 0})` }}
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default HeroFlyingDish
