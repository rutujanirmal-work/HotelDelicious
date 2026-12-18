import '@fontsource-variable/caveat/wght.css'
import { useEffect, useRef, useState } from 'react'
import { PhoneIcon, WhatsAppIcon } from '../../common/components/Icons'
import { SITE, whatsappLink } from '../../common/constants/siteInfo'
import { WHATS_ON, WHATS_ON_ID, WHATS_ON_INTRO, WHATS_ON_STEP_MS } from '../constants/whatsOnContent'

// Little chalk drawings next to each event.
const DOODLES = {
  thali: (
    <>
      <circle cx="24" cy="24" r="18" />
      <circle cx="17" cy="19" r="4.5" />
      <circle cx="30" cy="18" r="4" />
      <circle cx="26" cy="31" r="5" />
    </>
  ),
  music: (
    <>
      <path d="M17 35V13l18-5v22" />
      <circle cx="13" cy="35" r="4" />
      <circle cx="31" cy="30" r="4" />
    </>
  ),
  skewer: (
    <>
      <path d="M7 41L41 7" />
      <path d="M15 29c-3-3 2-8 5-5s-2 8-5 5zM23 21c-3-3 2-8 5-5s-2 8-5 5zM31 13c-3-3 2-8 5-5s-2 8-5 5z" />
      <path d="M10 46c-3-4 3-6 1-11c4 2 7 7 3 11" />
    </>
  ),
  chai: (
    <>
      <path d="M10 20h24v9a10 10 0 0 1-10 10h-4a10 10 0 0 1-10-10z" />
      <path d="M34 23h3a4 4 0 0 1 0 8h-3" />
      <path d="M18 15c-2-3 2-4 0-8M26 15c-2-3 2-4 0-8" />
    </>
  ),
  diya: (
    <>
      <path d="M7 30c5 9 29 9 34 0z" />
      <path d="M24 27c-6-5-1-12 0-17c1 5 6 12 0 17z" />
      <path d="M12 12l2 3M36 12l-2 3M24 4v3" />
    </>
  ),
}

// "What's on": the restaurant's chalkboard, with the week already written on
// it in chalk and a little drawing next to each event. While it is on screen
// one event at a time is circled and its photo, pinned beside the board,
// shows what to expect, with a button to reserve for it.
function WhatsOnBoard() {
  const ref = useRef(null)
  const [live, setLive] = useState(false)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.2 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!live) return
    const id = setTimeout(() => setActive((a) => (a + 1) % WHATS_ON.length), WHATS_ON_STEP_MS)
    return () => clearTimeout(id)
  }, [live, active])

  const item = WHATS_ON[active]

  return (
    <section
      id={WHATS_ON_ID}
      ref={ref}
      aria-labelledby="whats-on-title"
      className="flex items-center justify-center bg-white px-5 pb-12 pt-[72px] sm:px-8 lg:min-h-svh lg:pb-10 lg:pt-[88px]"
    >
      {/* The chalk texture */}
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <filter id="wo-chalk">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="3" result="noise" />
          <feColorMatrix in="noise" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -1.8 0 0 0 1.7" result="grain" />
          <feComposite in="SourceGraphic" in2="grain" operator="in" />
        </filter>
      </svg>

      <div className="wo-layout w-full" data-live={live || undefined}>
        <header className="wo-head text-center lg:text-left">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-chilli-700">{WHATS_ON_INTRO.eyebrow}</p>
          <h2
            id="whats-on-title"
            className="mt-2 font-playfair text-[clamp(1.55rem,2.6vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.015em] text-ink-900 lg:mt-3"
          >
            {WHATS_ON_INTRO.title} <em className="font-normal italic text-chilli-500 lg:block">{WHATS_ON_INTRO.highlight}</em>
          </h2>
        </header>

        {/* The board */}
        <div className="wo-board">
          <div className="wo-slate">
            <div className="wo-writing">
              <p className="wo-chalk wo-title">{WHATS_ON_INTRO.board}</p>
              <svg aria-hidden="true" viewBox="0 0 300 12" preserveAspectRatio="none" className="wo-underline">
                <path d="M2 8c40-6 80 2 120-2s90-5 176 1" />
              </svg>
              <ul className="wo-rows">
                {WHATS_ON.map((e, i) => {
                  return (
                    <li key={e.id}>
                      <button
                        type="button"
                        onClick={() => setActive(i)}
                        aria-pressed={i === active}
                        className={`wo-row ${i === active ? 'is-on' : ''}`}
                      >
                        <span className="wo-cell-day">
                          <span className="wo-chalk wo-day">{e.day}</span>
                          <svg aria-hidden="true" viewBox="0 0 100 40" preserveAspectRatio="none" className="wo-ring">
                            <path d="M8 22C6 8 40 3 62 5s34 8 32 18-30 14-52 13S10 32 8 22c0-6 6-10 14-12" pathLength="1" />
                          </svg>
                        </span>
                        <span className="wo-chalk wo-name">{e.name}</span>
                        <span className="wo-chalk wo-time">{e.time}</span>
                        <svg aria-hidden="true" viewBox="0 0 48 48" className="wo-doodle">
                          {DOODLES[e.doodle]}
                        </svg>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
          {/* The ledge, with a stick of chalk and the duster */}
          <div className="wo-ledge" aria-hidden="true">
            <span className="wo-stick" />
            <span className="wo-duster" />
          </div>
        </div>

        {/* The event circled on the board, pinned beside it */}
        <div className="wo-side">
          <figure className="wo-polaroid">
            <span className="wo-tape" aria-hidden="true" />
            <div className="wo-photo">
              {WHATS_ON.map((e, i) => (
                <img
                  key={e.id}
                  src={e.photo.src}
                  srcSet={e.photo.srcSet}
                  sizes="(min-width: 1024px) 300px, 220px"
                  width="1024"
                  height="1024"
                  alt={i === active ? `${e.name}, ${e.day}` : ''}
                  loading="lazy"
                  decoding="async"
                  className={i === active ? 'is-on' : ''}
                />
              ))}
            </div>
            <figcaption key={item.id} className="wo-caption">
              {item.day} · {item.name}
            </figcaption>
          </figure>
          <div className="wo-detail">
            <p key={item.id} aria-live="polite" className="mn-info text-[14.5px] leading-relaxed text-ink-600 lg:text-[16px]">
              {item.note}
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2.5 lg:justify-start">
              <a
                href={whatsappLink(WHATS_ON_INTRO.message(item))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-3 whitespace-nowrap rounded-full bg-ink-900 pl-1.5 pr-5 text-sm font-semibold text-white transition-colors hover:bg-ink-600 sm:pr-6"
              >
                <span className="grid size-9 place-items-center rounded-full bg-whatsapp">
                  <WhatsAppIcon className="size-5" />
                </span>
                {WHATS_ON_INTRO.reserve}
              </a>
              <a
                href={SITE.phoneHref}
                aria-label={`Call ${SITE.name}`}
                className="inline-flex h-12 items-center gap-3 whitespace-nowrap rounded-full bg-snow-100 pl-1.5 pr-1.5 text-sm font-semibold text-ink-900 transition-colors hover:bg-snow-200 sm:pr-6"
              >
                <span className="grid size-9 place-items-center rounded-full bg-chilli-500 text-white">
                  <PhoneIcon className="size-4" />
                </span>
                <span className="hidden sm:inline">{WHATS_ON_INTRO.call}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhatsOnBoard
