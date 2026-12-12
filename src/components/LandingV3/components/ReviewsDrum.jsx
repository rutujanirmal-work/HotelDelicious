import { useEffect, useRef, useState } from 'react'
import { WhatsAppIcon } from '../../common/components/Icons'
import { SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import { REVIEWS, REVIEWS_INTRO, REVIEWS_STEP_DEG_PER_S } from '../constants/reviewsContent'

const COUNT = REVIEWS.length
const STEP = 360 / COUNT // degrees between two cards
const RESUME_MS = 1800 // after a drag or an arrow, the drum waits this long before turning again

const initials = (name) =>
  name
    .split(/\s|&/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')

function Stars({ n }) {
  return (
    <span className="rv-stars" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" aria-hidden="true" className={i < n ? 'is-on' : ''}>
          <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z" />
        </svg>
      ))}
    </span>
  )
}

// "Reviews": the guests' reviews on a 3D drum. The cards stand round a
// cylinder that turns slowly on its own while the section is on screen; the
// card facing the visitor is bright, the ones turning away fade. Drag (or
// swipe) to spin it, with a little momentum, or step with the arrows.
function ReviewsDrum() {
  const sectionRef = useRef(null)
  const ringRef = useRef(null)
  const cardsRef = useRef([])
  const angle = useRef(0) // the drum's turn, in degrees
  const target = useRef(null) // where an arrow press is easing the drum to
  const velocity = useRef(0) // degrees per frame left over from a drag
  const drag = useRef(null)
  const resumeAt = useRef(0)
  const [front, setFront] = useState(0)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let last = 0
    let shownFront = -1

    const draw = () => {
      const a = angle.current
      ringRef.current?.style.setProperty('--a', a.toFixed(2))
      let best = 0
      let bestCos = -2
      cardsRef.current.forEach((card, i) => {
        if (!card) return
        const cos = Math.cos(((i * STEP + a) * Math.PI) / 180)
        // The cards turning away fade into the white page.
        card.style.setProperty('--shade', (0.82 * (1 - Math.max(0, cos) ** 1.4)).toFixed(3))
        if (cos > bestCos) {
          bestCos = cos
          best = i
        }
      })
      if (best !== shownFront) {
        shownFront = best
        setFront(best)
      }
    }

    const tick = (now) => {
      const dt = last ? Math.min(now - last, 50) : 16
      last = now
      if (!drag.current) {
        if (target.current !== null) {
          const d = target.current - angle.current
          angle.current += d * Math.min(1, dt / 120)
          if (Math.abs(d) < 0.05) {
            angle.current = target.current
            target.current = null
          }
        } else if (Math.abs(velocity.current) > 0.02) {
          angle.current += velocity.current
          velocity.current *= 0.94
        } else if (!reduced && now > resumeAt.current) {
          angle.current -= (REVIEWS_STEP_DEG_PER_S * dt) / 1000
        }
      }
      draw()
      frame = requestAnimationFrame(tick)
    }

    draw()
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame)
      last = 0
      if (e.isIntersecting) frame = requestAnimationFrame(tick)
    })
    io.observe(sectionRef.current)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  const onDown = (e) => {
    if (e.button !== 0) return
    drag.current = {
      x: e.clientX,
      y: e.clientY,
      a: angle.current,
      lastX: e.clientX,
      moved: false,
      id: e.pointerId,
    }
    target.current = null
    velocity.current = 0
  }
  const onMove = (e) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    if (!d.moved) {
      // A mostly vertical swipe is a page scroll, not a spin.
      if (Math.abs(e.clientY - d.y) > Math.abs(e.clientX - d.x) && Math.abs(e.clientY - d.y) > 6) {
        drag.current = null
        return
      }
      if (Math.abs(e.clientX - d.x) < 6) return
      d.moved = true
      e.currentTarget.setPointerCapture(e.pointerId)
    }
    const width = e.currentTarget.clientWidth || 800
    const perPx = 260 / width
    velocity.current = Math.max(-3, Math.min(3, (e.clientX - d.lastX) * perPx)) // a fling, kept gentle
    d.lastX = e.clientX
    angle.current = d.a + (e.clientX - d.x) * perPx
  }
  const onUp = () => {
    if (!drag.current) return
    drag.current = null
    resumeAt.current = performance.now() + RESUME_MS
  }

  // Step one card: settle on the nearest card position in that direction.
  const step = (dir) => {
    const from = target.current ?? angle.current
    const snapped = Math.round(from / STEP) * STEP
    target.current = snapped - dir * STEP
    velocity.current = 0
    resumeAt.current = performance.now() + RESUME_MS
  }

  return (
    <section
      id={SECTION_IDS.reviews}
      ref={sectionRef}
      aria-labelledby="reviews-title"
      className="flex flex-col items-center justify-center overflow-hidden bg-white px-5 pb-12 pt-[72px] sm:px-8 lg:min-h-svh lg:pb-8 lg:pt-[88px]"
    >
      <header className="text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-chilli-700">{REVIEWS_INTRO.eyebrow}</p>
        <h2
          id="reviews-title"
          className="mt-2 font-playfair text-[clamp(1.55rem,2.6vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.015em] text-ink-900"
        >
          {REVIEWS_INTRO.title} <em className="font-normal italic text-chilli-500">{REVIEWS_INTRO.highlight}</em>
        </h2>
        {/* Two lines on phones, one line with a divider on wider screens */}
        <p className="mt-3 text-[13.5px] text-ink-600 lg:text-[15px]">
          <span className="block sm:inline">
            <strong className="text-ink-900">{REVIEWS_INTRO.rating} ★</strong> {REVIEWS_INTRO.ratingLabel}
          </span>
          <span aria-hidden="true" className="mx-2 hidden text-snow-200 sm:inline">
            |
          </span>
          <span className="block sm:inline">
            <strong className="text-ink-900">{REVIEWS_INTRO.count}</strong> {REVIEWS_INTRO.countLabel}
          </span>
        </p>
      </header>

      {/* The drum */}
      <div
        className="rv-stage"
        role="group"
        aria-roledescription="carousel"
        aria-label="Guest reviews"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <div ref={ringRef} className="rv-ring">
          {REVIEWS.map((r, i) => (
            <article
              key={r.id}
              ref={(el) => (cardsRef.current[i] = el)}
              style={{ '--i': i, '--step': `${STEP}deg` }}
              aria-hidden={i !== front}
              className={`rv-card ${i === front ? 'is-front' : ''}`}
            >
              <div className="rv-face">
                <div className="rv-photo">
                  <img src={r.photo} alt="" width="360" height="360" loading="lazy" decoding="async" draggable="false" />
                  <span className="rv-tag">{r.occasion}</span>
                </div>
                <div className="rv-body">
                  <Stars n={r.stars} />
                  <p className="rv-text">“{r.text}”</p>
                  <p className="rv-who">
                    <span className="rv-avatar" aria-hidden="true">
                      {initials(r.name)}
                    </span>
                    <span>
                      <span className="block font-semibold text-ink-900">{r.name}</span>
                      <span className="block text-ink-400">{r.city}</span>
                    </span>
                  </p>
                </div>
              </div>
              {/* What the drum shows from behind */}
              <div className="rv-back" aria-hidden="true">
                <span className="font-playfair">
                  Hotel <em className="italic text-chilli-500">Delicious</em>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Controls, then the button (beside them on wide screens) */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-3 lg:mt-1">
        <button type="button" onClick={() => step(-1)} aria-label={REVIEWS_INTRO.prev} className="rv-arrow">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <p className="w-[110px] text-center text-[12px] font-semibold uppercase tracking-[0.18em] text-ink-400" aria-live="polite">
          <span className="sr-only">{`${REVIEWS[front].name}: `}</span>
          {front + 1} / {COUNT}
        </p>
        <button type="button" onClick={() => step(1)} aria-label={REVIEWS_INTRO.next} className="rv-arrow">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
        <div className="mt-2 flex basis-full justify-center lg:ml-6 lg:mt-0 lg:basis-auto">
          <a
            href={whatsappLink(REVIEWS_INTRO.message)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-3 whitespace-nowrap rounded-full bg-ink-900 pl-1.5 pr-6 text-sm font-semibold text-white transition-colors hover:bg-ink-600"
          >
            <span className="grid size-9 place-items-center rounded-full bg-whatsapp">
              <WhatsAppIcon className="size-5" />
            </span>
            {REVIEWS_INTRO.cta}
          </a>
        </div>
      </div>
    </section>
  )
}

export default ReviewsDrum
