import { useEffect, useRef, useState } from 'react'
import { PhoneIcon, WhatsAppIcon } from '../../common/components/Icons'
import { SITE, whatsappLink } from '../../common/constants/siteInfo'
import { OCCASION_SIZES, OCCASION_STEP_MS, OCCASION_WALL_MS, OCCASIONS, OCCASIONS_INTRO } from '../constants/occasionsContent'

const COUNT = OCCASIONS.length
const WALL = -1 // the step that shows the whole wall, between rounds

// "Celebrated here": on the right a 3 × 3 wall of photos of occasions
// celebrated at the restaurant; on the left the heading, the story of one
// occasion, and a row of nine round photos to pick from. Every few seconds the
// next occasion comes up: its photo grows from its square to fill the wall
// and its story replaces the last one. Each round opens on the whole wall for
// a moment, so the first look is all nine photos.
// Plays while on screen, starting over from the wall each time the section
// comes into view (the first occasion follows a second later).
function OccasionStory() {
  const ref = useRef(null)
  const [step, setStep] = useState(WALL) // opens on the whole wall
  const [live, setLive] = useState(false)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const frame = requestAnimationFrame(() => setLive(true))
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting) setStep(WALL)
      },
      { threshold: 0.4 },
    )
    if (ref.current) io.observe(ref.current)
    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
    }
  }, [])

  const playing = live && inView
  useEffect(() => {
    if (!playing) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => setStep((s) => (s + 1 >= COUNT ? WALL : s + 1)), step === WALL ? OCCASION_WALL_MS : OCCASION_STEP_MS)
    return () => clearTimeout(timer)
  }, [step, playing])

  const item = step === WALL ? null : OCCASIONS[step]

  return (
    <section
      id="occasions"
      ref={ref}
      aria-labelledby="occasions-title"
      className="flex items-center justify-center bg-snow-50 px-5 pb-10 pt-[72px] sm:px-8 lg:min-h-svh lg:pb-10 lg:pt-[88px]"
    >
      <div className="os-layout w-full">
        {/* Heading */}
        <header className="os-head text-center lg:text-left">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-chilli-700">{OCCASIONS_INTRO.eyebrow}</p>
          <h2
            id="occasions-title"
            className="mt-2 font-playfair text-[clamp(1.55rem,2.6vw,2.6rem)] font-medium leading-[1.06] tracking-[-0.015em] text-ink-900 lg:mt-3"
          >
            {OCCASIONS_INTRO.title} <em className="font-normal italic text-chilli-500 lg:block">{OCCASIONS_INTRO.highlight}</em>
          </h2>
        </header>

        {/* The story of the occasion in focus */}
        <div aria-live="polite" className="os-info w-full text-center lg:text-left">
          {item ? (
            <div key={item.id} className="mn-info">
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-ink-900">{item.name}</p>
              {/* What guests celebrated here, then the turn passed to the visitor */}
              <p className="mx-auto mt-2 max-w-[460px] text-[14.5px] leading-relaxed text-ink-600 lg:mx-0 lg:mt-3 lg:text-[17px]">
                <span className="font-semibold text-chilli-700">
                  {item.count} {item.what}
                </span>{' '}
                {item.where} <span className="font-medium text-ink-900">{item.next}</span>
              </p>
              <p className="os-perks mt-2.5 text-[12.5px] text-ink-400 lg:mt-3 lg:text-[13.5px]">
                <span className="font-semibold text-ink-600">
                  {item.guests} {OCCASIONS_INTRO.guests}
                </span>
                <span className="hidden lg:inline"> · {item.perks.join(' · ')}</span>
              </p>
              <div className="mt-5 flex items-center justify-center gap-2.5 lg:mt-7 lg:justify-start">
                <a
                  href={whatsappLink(OCCASIONS_INTRO.message(item.cta))}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex h-12 items-center gap-3 whitespace-nowrap rounded-full bg-ink-900 pl-1.5 pr-5 text-sm sm:pr-6 font-semibold text-white transition-colors hover:bg-ink-600"
                >
                  <span className="grid size-9 place-items-center rounded-full bg-whatsapp">
                    <WhatsAppIcon className="size-[18px]" />
                  </span>
                  {item.cta}
                </a>
                <a
                  href={SITE.phoneHref}
                  aria-label={`Call ${SITE.name}`}
                  className="inline-flex h-12 items-center gap-3 whitespace-nowrap rounded-full bg-snow-100 pl-1.5 pr-1.5 sm:pr-6 text-sm font-semibold text-ink-900 transition-colors hover:bg-snow-200"
                >
                  <span className="grid size-9 place-items-center rounded-full bg-chilli-500 text-white">
                    <PhoneIcon className="size-4" />
                  </span>
                  <span aria-hidden="true" className="hidden sm:inline">
                    {OCCASIONS_INTRO.call}
                  </span>
                </a>
              </div>
            </div>
          ) : (
            <div key="wall" className="mn-info">
              <p className="mx-auto max-w-[480px] text-[13.5px] leading-relaxed text-ink-600 lg:mx-0 lg:text-[15px]">{OCCASIONS_INTRO.line}</p>
              <p className="mt-3 text-[12.5px] text-ink-400 lg:text-[13.5px]">{OCCASIONS_INTRO.gridLine}</p>
            </div>
          )}
        </div>

        {/* Nine round photos to pick an occasion */}
        <ol className="os-dots flex justify-center gap-[clamp(6px,0.8vw,12px)] lg:justify-start" style={{ '--step': `${OCCASION_STEP_MS}ms` }}>
          {OCCASIONS.map((o, i) => {
            const on = i === step
            return (
              <li key={o.id}>
                <button type="button" onClick={() => setStep(i)} aria-label={o.name} aria-pressed={on} className={`os-dot ${on ? 'is-on' : ''}`}>
                  <img src={o.photo.thumb} width="88" height="88" alt="" loading="lazy" decoding="async" className="size-full rounded-full object-cover" />
                  {on && (
                    <svg aria-hidden="true" viewBox="0 0 100 100" className="os-dot-ring">
                      <circle cx="50" cy="50" r="48" pathLength="100" className={playing ? 'is-running' : ''} />
                    </svg>
                  )}
                </button>
              </li>
            )
          })}
        </ol>

        {/* The wall */}
        <div className="os-wall" data-mode={item ? 'focus' : 'wall'}>
          {OCCASIONS.map((o, i) => (
            <button
              key={o.id}
              type="button"
              onClick={() => setStep(i)}
              tabIndex={-1}
              aria-hidden="true"
              style={{ '--col': i % 3, '--row': Math.floor(i / 3) }}
              className={`os-tile ${i === step ? 'is-on' : ''}`}
            >
              <img
                src={o.photo.src}
                srcSet={o.photo.srcSet}
                sizes={OCCASION_SIZES}
                width="560"
                height="560"
                alt=""
                loading="lazy"
                decoding="async"
                className="size-full object-cover"
              />
              <span className="os-tile-name">{o.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default OccasionStory
