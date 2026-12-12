import { useEffect, useRef, useState } from 'react'
import { PhoneIcon, WhatsAppIcon } from '../../common/components/Icons'
import { SITE, whatsappLink } from '../../common/constants/siteInfo'
import { DISH_TYPES, HERO, PHONE_MEDIA, SHOT_STEP_MS, SHOTS, shotSrc, shotSrcSet, tallSrcSet } from '../constants/heroContent'

const pad = (n) => String(n).padStart(2, '0')

// "Big Food Close-up": a full-screen close shot of a dish inside a white
// frame, slowly pushing in. Every SHOT_STEP_MS the next dish fades and zooms
// in. The white strip below names the dish, shows the progress and holds
// the buttons. The dish bars jump to any dish.
function HeroCloseUp() {
  const [active, setActive] = useState(0)
  const [prev, setPrev] = useState(-1)
  const [live, setLive] = useState(false)
  const [inView, setInView] = useState(true)
  const sectionRef = useRef(null)
  const shot = SHOTS[active]

  const show = (index) => {
    if (index === active) return
    setPrev(active)
    setActive(index)
  }

  // Motion starts after hydration (server HTML and first render match).
  // Autoplay pauses while the hero is off screen.
  useEffect(() => {
    const frame = requestAnimationFrame(() => setLive(true))
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    if (sectionRef.current) io.observe(sectionRef.current)
    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!live || !inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => {
      setPrev(active)
      setActive((active + 1) % SHOTS.length)
    }, SHOT_STEP_MS)
    return () => clearTimeout(timer)
  }, [active, live, inView])

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="Our dishes"
      className={`flex h-svh min-h-[620px] flex-col bg-snow-50 p-2.5 sm:p-4 ${live ? 'cu-live' : ''}`}
      style={{ '--cu-step': `${SHOT_STEP_MS}ms` }}
    >
      {/* The photo frame */}
      <div className="relative flex-1 overflow-hidden rounded-[20px] bg-ink-900 sm:rounded-[28px]">
        {SHOTS.map((item, i) => (
          <div key={item.id} aria-hidden={i !== active} className={`cu-shot absolute inset-0 ${i === active ? 'is-on' : ''} ${i === prev ? 'is-out' : ''}`}>
            {/* Only the first photo is in the page HTML; the rest load once the
                page is up, so they never slow the first paint. */}
            {(i === 0 || live) && (
            <picture>
              <source media={PHONE_MEDIA} srcSet={tallSrcSet(item.id)} sizes="100vw" />
              <img
                src={shotSrc(item.id)}
                srcSet={shotSrcSet(item.id)}
                sizes="100vw"
                width="1672"
                height="941"
                alt={i === active ? item.name : ''}
                fetchPriority={i === 0 ? 'high' : 'low'}
                decoding="async"
                style={{ objectPosition: item.focus }}
                className="cu-zoom size-full object-cover"
              />
            </picture>
            )}
          </div>
        ))}

        {/* Shade so the white headline always reads */}
        <div aria-hidden="true" className="absolute inset-0 z-10 bg-[linear-gradient(to_top,rgb(10_8_6/0.86)_0%,rgb(10_8_6/0.55)_34%,rgb(10_8_6/0.12)_62%,transparent_75%),linear-gradient(to_bottom,rgb(10_8_6/0.45),transparent_22%)]" />

        {/* Everything sits on the photo: headline, the dish on show, buttons, progress */}
        <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-5 sm:px-10 sm:pb-8 lg:px-14 lg:pb-10">
          <p className="cu-copy text-[11px] font-semibold uppercase tracking-[0.32em] text-white/80 sm:text-xs">{HERO.eyebrow}</p>
          <h1 className="cu-copy mt-3 font-playfair text-[clamp(2.7rem,6.6vw,6.6rem)] font-medium leading-[0.95] tracking-[-0.02em] text-white">
            {HERO.title}
            <br />
            <em className="font-normal italic text-[#ffb27a]">{HERO.highlight}</em>
          </h1>

          <div key={shot.id} className="cu-name mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1 sm:mt-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#ffb27a] sm:text-[11px]">{HERO.nowServing}</p>
            <p className="inline-flex items-center gap-1.5 self-center rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm sm:text-[11px]">
              <span className="size-1.5 rounded-full" style={{ backgroundColor: DISH_TYPES[shot.type].color }} />
              {DISH_TYPES[shot.type].label}
            </p>
            <p className="font-playfair text-xl font-medium text-white sm:text-2xl">{shot.name}</p>
            <p className="hidden text-sm text-white/75 md:block">{shot.line}</p>
          </div>

          <div className="mt-5 flex gap-2.5 sm:mt-6 sm:gap-3">
            <a
              href={whatsappLink(HERO.message)}
              target="_blank"
              rel="noreferrer"
              className="btn-shine inline-flex flex-1 items-center justify-center gap-2.5 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 sm:flex-none sm:px-7"
            >
              <WhatsAppIcon className="size-[18px]" />
              {HERO.reserve}
            </a>
            <a
              href={SITE.phoneHref}
              style={{ '--shine': 'rgb(226 84 27 / 0.35)' }}
              className="btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3.5 text-sm font-semibold text-ink-900 transition-transform hover:-translate-y-0.5 sm:px-7"
            >
              <PhoneIcon className="size-4" />
              <span className="hidden sm:inline">{HERO.call}</span>
              <span className="sr-only sm:hidden">{HERO.call}</span>
            </a>
          </div>

          <ol className="mt-6 grid grid-cols-6 gap-2 sm:mt-8 sm:gap-4" aria-label="Dishes">
            {SHOTS.map((item, i) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => show(i)}
                  aria-current={i === active ? 'true' : undefined}
                  aria-label={`${item.name} (${DISH_TYPES[item.type].label})`}
                  className={`cu-dot group block w-full py-2 text-left ${i === active ? 'is-on' : ''} ${i < active ? 'is-done' : ''}`}
                >
                  <span className="relative block h-[3px] overflow-hidden rounded-full bg-white/25">
                    <span className="cu-bar absolute inset-0 rounded-full bg-[#ffb27a]" />
                  </span>
                  <span
                    className={`mt-2 hidden truncate text-xs font-medium transition-colors sm:block ${
                      i === active ? 'text-white' : 'text-white/55 group-hover:text-white/80'
                    }`}
                  >
                    {item.name}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        {/* Dish counter, top right of the photo */}
        <p
          aria-hidden="true"
          className="absolute right-5 top-20 z-10 font-playfair text-sm italic text-white/85 sm:right-10 sm:top-24 lg:right-14"
        >
          <span className="text-2xl not-italic text-white">{pad(active + 1)}</span> / {pad(SHOTS.length)}
        </p>
      </div>

    </section>
  )
}

export default HeroCloseUp
