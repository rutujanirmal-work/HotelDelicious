import '@fontsource-variable/caveat/wght.css'
import { useEffect, useRef, useState } from 'react'
import { WhatsAppIcon } from '../../common/components/Icons'
import { SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import { REVIEWS, REVIEWS_INTRO } from '../constants/reviewsContent'

const COUNT = REVIEWS.length
const SAG = 34 // how far the line dips in the middle, px
const ROPE_TOP = 14 // where the line is tied at both ends, px
const TILTS = [-4, 3, -2, 4, -3, 2, -4, 3, -2] // each polaroid hangs a little crooked

// How many polaroids fit: 4 on wide screens, 2 on tablets, 1 on phones.
const fitCount = () => (window.matchMedia('(min-width: 1024px)').matches ? 4 : window.matchMedia('(min-width: 640px)').matches ? 2 : 1)

function Stars({ n }) {
  return (
    <span className="hl-stars" aria-label={`${n} out of 5 stars`}>
      {'★★★★★'.slice(0, n)}
      <span aria-hidden="true">{'★★★★★'.slice(n)}</span>
    </span>
  )
}

// "Reviews": the guests' reviews as polaroids pegged on a line that sags
// across the section. Four hang at a time (fewer on smaller screens); the
// arrows slide the next ones along the line. Every polaroid sways on its
// own, swings when tugged sideways, and opens into a full card when
// clicked.
function ReviewsLine() {
  const [start, setStart] = useState(0)
  const [fit, setFit] = useState(4) // the prerendered page assumes a wide screen
  const [open, setOpen] = useState(null)
  const dialogRef = useRef(null)
  const tug = useRef(null)

  useEffect(() => {
    const update = () => setFit(fitCount())
    const first = setTimeout(update, 0)
    window.addEventListener('resize', update)
    return () => {
      clearTimeout(first)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (open !== null && !dialog.open) dialog.showModal()
    if (open === null && dialog.open) dialog.close()
  }, [open])

  const last = Math.max(0, COUNT - fit)
  const from = Math.min(start, last)
  const move = (dir) => setStart(Math.min(last, Math.max(0, from + dir * fit)))

  // Tug: drag a polaroid sideways and it swings, then springs back on
  // release. A press without a drag opens it.
  const onDown = (i) => (e) => {
    if (e.button !== 0) return
    tug.current = { i, x: e.clientX, moved: false, el: e.currentTarget }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onMove = (e) => {
    const t = tug.current
    if (!t) return
    const dx = e.clientX - t.x
    if (Math.abs(dx) > 6) t.moved = true
    t.el.style.setProperty('--tug', `${Math.max(-22, Math.min(22, dx * 0.18)).toFixed(1)}deg`)
    t.el.classList.add('is-tugged')
  }
  const onUp = () => {
    const t = tug.current
    if (!t) return
    tug.current = null
    t.el.classList.remove('is-tugged')
    t.el.style.setProperty('--tug', '0deg')
    if (!t.moved) setOpen(t.i)
  }

  const item = open === null ? null : REVIEWS[open]

  return (
    <section
      id={SECTION_IDS.reviews}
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
        <p className="mt-1.5 text-[12.5px] text-ink-400">{REVIEWS_INTRO.hint}</p>
      </header>

      {/* The line and the polaroids */}
      <div className="hl-stage" style={{ '--fit': fit }}>
        <svg className="hl-rope" viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true">
          <path d={`M0 ${ROPE_TOP} Q500 ${ROPE_TOP + 2 * SAG} 1000 ${ROPE_TOP}`} vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="hl-nail hl-nail-l" aria-hidden="true" />
        <span className="hl-nail hl-nail-r" aria-hidden="true" />

        <ul className="hl-track">
          {REVIEWS.map((r, i) => {
            const slot = i - from
            const shown = slot >= 0 && slot < fit
            // Where the line passes this slot: deepest in the middle.
            const f = (slot + 0.5) / fit
            const dip = ROPE_TOP + SAG * 4 * f * (1 - f)
            return (
              <li
                key={r.id}
                className={`hl-slot ${shown ? 'is-shown' : ''}`}
                style={{ '--slot': slot, '--dip': `${dip.toFixed(1)}px`, '--tilt': `${TILTS[i % TILTS.length]}deg`, '--i': i }}
                aria-hidden={!shown}
              >
                <div className="hl-swing">
                  <button
                    type="button"
                    tabIndex={shown ? 0 : -1}
                    aria-label={`${REVIEWS_INTRO.open} ${r.name}`}
                    className="hl-card"
                    onPointerDown={onDown(i)}
                    onPointerMove={onMove}
                    onPointerUp={onUp}
                    onPointerCancel={onUp}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setOpen(i))}
                  >
                    <span className="hl-peg" aria-hidden="true" />
                    <span className="hl-photo">
                      <img src={r.photo} alt="" width="360" height="360" loading="lazy" decoding="async" draggable="false" />
                    </span>
                    <span className="hl-quote">{r.text}</span>
                    <span className="hl-name">{r.name}</span>
                    <span className="hl-role">
                      {r.occasion} · {r.city}
                    </span>
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Arrows, then the button */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-3 lg:mt-4">
        <button type="button" onClick={() => move(-1)} disabled={from === 0} aria-label={REVIEWS_INTRO.prev} className="hl-arrow">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <p className="w-[92px] text-center text-[12px] font-semibold uppercase tracking-[0.16em] text-ink-400" aria-live="polite">
          {from + 1}
          {fit > 1 ? `–${Math.min(COUNT, from + fit)}` : ''} / {COUNT}
        </p>
        <button type="button" onClick={() => move(1)} disabled={from >= last} aria-label={REVIEWS_INTRO.next} className="hl-arrow">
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

      {/* The polaroid opened into a full card */}
      <dialog
        ref={dialogRef}
        className="hl-dialog"
        aria-label={item ? `${item.name}, ${item.occasion}` : undefined}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
      >
        {item && (
          <div key={item.id} className="hl-full">
            <span className="hl-peg" aria-hidden="true" />
            <img src={item.photo} alt={`${item.occasion} at Hotel Delicious`} width="360" height="360" className="hl-full-photo" />
            <div className="hl-full-body">
              <Stars n={item.stars} />
              <p className="hl-full-quote">“{item.text}”</p>
              <p className="mt-4 text-[15px] font-semibold text-ink-900">{item.name}</p>
              <p className="text-[13px] text-ink-400">
                {item.occasion} · {item.city}
              </p>
            </div>
            <button type="button" onClick={() => setOpen(null)} className="hl-close" aria-label={REVIEWS_INTRO.close}>
              ×
            </button>
          </div>
        )}
      </dialog>
    </section>
  )
}

export default ReviewsLine
