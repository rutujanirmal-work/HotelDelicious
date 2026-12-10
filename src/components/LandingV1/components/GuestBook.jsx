import '@fontsource-variable/caveat/wght.css'
import { useEffect, useRef, useState } from 'react'
import { m, useInView, useReducedMotion } from 'motion/react'
import { StarIcon } from '../../common/components/Icons'
import { SECTION_IDS, SITE } from '../../common/constants/siteInfo'
import { ENTRIES, RATING_SPLIT, REVIEWS_INTRO } from '../constants/reviewsContent'

const STEP_MS = 3000
const FLIP_S = 1.1
const PAPER = '#fbf5ea'

// Leather of the boards and the cover
const BOARD = 'absolute bg-[linear-gradient(135deg,#5a1a24,#3a0f17)] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]'
const LEATHER = {
  backgroundImage:
    'radial-gradient(ellipse at 30% 20%, rgb(255 255 255 / 0.07), transparent 55%), radial-gradient(rgb(0 0 0 / 0.12) 1px, transparent 1.2px), linear-gradient(135deg, #6e2230, #4a1520 55%, #300b12)',
  backgroundSize: 'auto, 5px 5px, auto',
}
// Gold foil lettering
const FOIL = 'bg-[linear-gradient(180deg,#f6e3ad,#d4ad62_55%,#9c7534)] bg-clip-text text-transparent'
// Endpaper: deep wine paper with a small gold pattern
const ENDPAPER = {
  backgroundColor: '#4a1520',
  backgroundImage:
    'radial-gradient(circle at 50% 50%, rgb(232 196 126 / 0.22) 1.2px, transparent 1.6px), radial-gradient(circle at 0 0, rgb(232 196 126 / 0.12) 1px, transparent 1.4px)',
  backgroundSize: '18px 18px, 18px 18px',
}

// Ruled lines of the guest book, 32px apart, like the handwriting's line height
const RULED = {
  backgroundImage: 'repeating-linear-gradient(to bottom, transparent 0 31px, rgb(122 31 43 / 0.1) 31px 32px)',
  backgroundPosition: '0 6px',
}

// The book: a title page with the hotel's name, the guests' entries, and a
// last page left blank for the next guest's review
const PAGES = [{ id: 'title', kind: 'title' }, ...ENTRIES, { id: 'yours', kind: 'yours' }]
// Open on a desk the first spread is the inside of the front cover and the
// title page; the last one ends on the inside of the back cover
const SPREAD_PAGES = [{ id: 'front', kind: 'endpaper', plate: true }, ...PAGES, { id: 'back', kind: 'endpaper' }]
const COVER_S = 1.6
const TURN_TO_FACE_S = 1.1
const THICKNESS = 34 // px, depth of the closed book

// Below `lg` the book shows one page at a time
function usePerView() {
  const [perView, setPerView] = useState(2)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const update = () => setPerView(mq.matches ? 2 : 1)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return perView
}

// V1 section 6: the guest book. On the left an open leather-bound book of
// Hotel Delicious: a title page, handwritten reviews signed by the guests,
// and a blank last page waiting for the visitor's own review. On the right
// the restaurant's Google rating. The page turns on its own every few
// seconds while the book is on screen (a click turns it at once and
// restarts the timer).
function GuestBook() {
  const section = useRef(null)
  const inView = useInView(section, { amount: 0.5 })
  const reduce = useReducedMotion()
  const perView = usePerView()
  const book = perView === 2 ? SPREAD_PAGES : PAGES
  const pages = Math.ceil(book.length / perView)

  const [phase, setPhase] = useState('closed') // the cover: closed → opening → open
  const cover = reduce ? 'open' : phase
  const [spread, setSpread] = useState(0)
  const [turn, setTurn] = useState(null) // { to, dir } while a page is turning
  const current = Math.min(spread, pages - 1)

  const go = (dir) => {
    if (cover === 'closed' && dir > 0) setPhase('opening')
    if (turn || cover !== 'open') return
    const to = (current + dir + pages) % pages
    if (reduce) setSpread(to)
    else setTurn({ to, dir })
  }
  const finish = () => {
    setSpread(turn.to)
    setTurn(null)
  }

  // The cover opens shortly after the book comes on screen
  useEffect(() => {
    if (!inView || cover !== 'closed') return
    const t = setTimeout(() => setPhase('opening'), 1800)
    return () => clearTimeout(t)
  }, [inView, cover])

  // Then the pages turn on their own while the book is on screen
  useEffect(() => {
    if (!inView || turn || cover !== 'open') return
    const t = setTimeout(() => go(1), STEP_MS)
    return () => clearTimeout(t)
  })

  const at = (s, k) => book[s * perView + k] ?? null
  const pageNo = (s, k) => s * perView + k + 1

  return (
    <section
      ref={section}
      id={SECTION_IDS.reviews}
      aria-labelledby="reviews-title"
      className="relative overflow-hidden bg-night-900 text-cream-50 lg:h-svh lg:min-h-[640px] lg:max-h-[1000px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-1/2 size-[50rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(232_196_126/0.14),transparent_62%)]"
      />

      <div className="relative mx-auto grid h-full grid-cols-[minmax(0,1fr)] items-center gap-12 px-4 pb-20 pt-24 sm:px-6 lg:w-[80%] lg:max-w-[1400px] lg:grid-cols-12 lg:gap-12 lg:px-0 lg:pb-8 lg:pt-24">
        {/* The rating */}
        <div className="min-w-0 lg:order-2 lg:col-span-4">
          <p className="flex items-center gap-3 text-[0.65rem] font-medium uppercase tracking-label text-brass-500 sm:text-xs">
            <span className="h-px w-8 bg-brass-500/60" />
            {REVIEWS_INTRO.eyebrow}
          </p>
          <h2 id="reviews-title" className="mt-4 font-display text-4xl font-medium leading-[1.05] sm:text-5xl short:lg:text-[2.6rem]">
            {REVIEWS_INTRO.title} <em className="font-normal italic text-brass-300">{REVIEWS_INTRO.highlight}</em>
          </h2>
          <p className="mt-3 max-w-sm text-sm font-light leading-relaxed text-cream-300">{REVIEWS_INTRO.line}</p>

          <div className="mt-7 flex items-end gap-4 short:lg:mt-5">
            <p className="font-display text-7xl leading-[0.8] text-brass-100">{SITE.rating}</p>
            <div>
              <Stars count={5} className="text-brass-300" />
              <p className="mt-1.5 text-xs text-cream-300">{REVIEWS_INTRO.ratingLabel}</p>
            </div>
          </div>

          <ul className="mt-5 max-w-xs space-y-1.5" aria-label="Rating breakdown">
            {RATING_SPLIT.map((share, i) => (
              <li key={i} className="flex items-center gap-3 text-xs text-cream-300">
                <span className="w-6 tabular-nums">{5 - i} ★</span>
                <span className="h-1 flex-1 overflow-hidden rounded-full bg-cream-50/10">
                  <m.span
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: share / 100 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
                    className="block h-full origin-left rounded-full bg-brass-300"
                  />
                </span>
                <span className="w-8 text-right tabular-nums">{share}%</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 short:lg:mt-5">
            <a
              href={REVIEWS_INTRO.googleHref}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-brass-500/60 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-brass-100 transition-colors hover:border-brass-300 hover:bg-brass-300 hover:text-ink-900"
            >
              {REVIEWS_INTRO.write}
            </a>
            <a
              href={REVIEWS_INTRO.googleHref}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-medium uppercase tracking-[0.18em] text-cream-300 underline decoration-cream-300/40 underline-offset-4 hover:text-cream-50"
            >
              {REVIEWS_INTRO.read} ↗
            </a>
          </div>
        </div>

        {/* The book */}
        <div className="min-w-0 [perspective:1800px] lg:order-1 lg:col-span-8">
          {/* Closed, the book lies at an angle so its thickness and gilt page
              edges show; opening, it turns to face the visitor and slides
              to the centre of the spread */}
          <m.div
            initial={false}
            animate={
              cover === 'closed'
                ? { x: perView === 2 ? '-25%' : '0%', rotateY: -24, rotateX: -9 }
                : { x: '0%', rotateY: 0, rotateX: 0 }
            }
            transition={{ duration: TURN_TO_FACE_S, ease: [0.45, 0.05, 0.25, 1] }}
            className="relative mx-auto w-full max-w-[24rem] [transform-style:preserve-3d] lg:max-w-[50rem]"
          >
            {/* Leather boards under the pages, a little larger than them */}
            {perView === 2 ? (
              <>
                <div aria-hidden="true" className={`${BOARD} -inset-y-3 -right-3 left-1/2 rounded-r-lg sm:-inset-y-4 sm:-right-4`} />
                {cover === 'open' && <div aria-hidden="true" className={`${BOARD} -inset-y-3 -left-3 right-1/2 rounded-l-lg sm:-inset-y-4 sm:-left-4`} />}
              </>
            ) : (
              <div aria-hidden="true" className={`${BOARD} -inset-3 rounded-lg sm:-inset-4`} />
            )}

            <div
              className={`relative h-[min(64svh,30rem)] min-h-[26rem] short:lg:h-[min(62svh,26rem)] short:lg:min-h-[23rem] ${
                cover === 'open' ? '[perspective:2400px]' : '[transform-style:preserve-3d]'
              }`}
            >
              {perView === 2 ? (
                <>
                  {/* Static pages under the turning leaf */}
                  {cover === 'open' && (
                    <div className="absolute inset-y-0 left-0 w-1/2">
                      <Page entry={turn?.dir < 0 ? at(turn.to, 0) : at(current, 0)} no={pageNo(turn?.dir < 0 ? turn.to : current, 0)} side="left" />
                    </div>
                  )}
                  <div className="absolute inset-y-0 right-0 w-1/2">
                    <Page entry={turn?.dir > 0 ? at(turn.to, 1) : at(current, 1)} no={pageNo(turn?.dir > 0 ? turn.to : current, 1)} side="right" />
                  </div>
                  {turn && (
                    <Leaf
                      key={`${current}-${turn.to}`}
                      dir={turn.dir}
                      className={turn.dir > 0 ? 'right-0 w-1/2 origin-left' : 'left-0 w-1/2 origin-right'}
                      front={<Page entry={at(current, turn.dir > 0 ? 1 : 0)} no={pageNo(current, turn.dir > 0 ? 1 : 0)} side={turn.dir > 0 ? 'right' : 'left'} />}
                      back={<Page entry={at(turn.to, turn.dir > 0 ? 0 : 1)} no={pageNo(turn.to, turn.dir > 0 ? 0 : 1)} side={turn.dir > 0 ? 'left' : 'right'} />}
                      onDone={finish}
                    />
                  )}
                  {/* The spine */}
                  {cover === 'open' && <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-px -translate-x-1/2 bg-ink-900/25" />}
                  {cover !== 'open' && (
                    <>
                      <BookBody className="-inset-y-3 -right-3 left-1/2 sm:-inset-y-4 sm:-right-4" />
                      <CoverLeaf opening={cover === 'opening'} className="-inset-y-3 -right-3 left-1/2 sm:-inset-y-4 sm:-right-4" onDone={() => setPhase('open')} />
                    </>
                  )}
                </>
              ) : (
                <>
                  <div className="absolute inset-0">
                    <Page entry={at(turn && turn.dir > 0 ? turn.to : current, 0)} no={pageNo(turn && turn.dir > 0 ? turn.to : current, 0)} side="right" />
                  </div>
                  {turn && (
                    <Leaf
                      key={`${current}-${turn.to}`}
                      dir={turn.dir}
                      single
                      className="inset-x-0 origin-left"
                      front={<Page entry={at(turn.dir > 0 ? current : turn.to, 0)} no={pageNo(turn.dir > 0 ? current : turn.to, 0)} side="right" />}
                      back={<div className="size-full" style={{ backgroundColor: PAPER }} />}
                      onDone={finish}
                    />
                  )}
                  {cover !== 'open' && (
                    <>
                      <BookBody className="-inset-3 sm:-inset-4" />
                      <CoverLeaf opening={cover === 'opening'} className="-inset-3 sm:-inset-4" onDone={() => setPhase('open')} />
                    </>
                  )}
                </>
              )}
            </div>
          </m.div>

          {/* Turn the page */}
          <div className="mt-8 flex items-center justify-center gap-5 short:lg:mt-6">
            <TurnButton label="Previous page" onClick={() => go(-1)}>
              ←
            </TurnButton>
            <p className="min-w-[7rem] text-center font-display text-lg italic text-cream-300" aria-live="polite">
              {cover === 'open' ? REVIEWS_INTRO.page(current + 1, pages) : REVIEWS_INTRO.coverLabel}
            </p>
            <TurnButton label="Next page" onClick={() => go(1)}>
              →
            </TurnButton>
          </div>
        </div>
      </div>
    </section>
  )
}

// The leaf being turned: its front is the page it leaves, its back the page
// it lands on. Forward it swings from the right to the left over the spine.
function Leaf({ dir, single, className, front, back, onDone }) {
  const from = single && dir < 0 ? -180 : 0
  const to = single ? (dir > 0 ? -180 : 0) : dir > 0 ? -180 : 180
  return (
    <m.div
      initial={{ rotateY: from }}
      animate={{ rotateY: to }}
      transition={{ duration: FLIP_S, ease: [0.45, 0.05, 0.25, 1] }}
      onAnimationComplete={onDone}
      className={`absolute inset-y-0 z-10 [transform-style:preserve-3d] ${className}`}
    >
      <div className="absolute inset-0 [backface-visibility:hidden]">{front}</div>
      <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">{back}</div>
      {/* The leaf darkens as it lifts */}
      <m.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.35, 0] }}
        transition={{ duration: FLIP_S }}
        className="pointer-events-none absolute inset-0 bg-ink-900"
      />
    </m.div>
  )
}

// The front cover. Closed it lies over the title page; opening, it swings
// over the spine and lands as the inside of the cover on the left.
function CoverLeaf({ opening, className, onDone }) {
  return (
    <m.div
      initial={false}
      style={{ z: 1 }}
      animate={{ rotateY: opening ? -180 : 0 }}
      transition={{ duration: COVER_S, delay: opening ? TURN_TO_FACE_S * 0.8 : 0, ease: [0.45, 0.05, 0.25, 1] }}
      onAnimationComplete={() => opening && onDone()}
      className={`absolute z-30 origin-left [transform-style:preserve-3d] ${className}`}
    >
      <div className="absolute inset-0 [backface-visibility:hidden]">
        <Cover />
      </div>
      <div className="absolute inset-0 overflow-hidden rounded-l-lg [backface-visibility:hidden] [transform:rotateY(180deg)]" style={LEATHER}>
        <div className="absolute inset-3 rounded-l-md sm:inset-4" style={ENDPAPER}>
          <Bookplate />
        </div>
      </div>
      {opening && (
        <m.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.4, 0] }}
          transition={{ duration: COVER_S, delay: TURN_TO_FACE_S * 0.8 }}
          className="pointer-events-none absolute inset-0 rounded-r-lg bg-ink-900"
        />
      )}
    </m.div>
  )
}

// The closed book's thickness: the gilt edges of the pages between the
// boards, seen because the book lies at an angle. Face-on they are edge-on
// and vanish, so they need no exit animation.
const EDGE_BOARD = '#3a0f17'
const edge = (dir) => ({
  backgroundImage: `linear-gradient(${dir}, #5a1a24 0 3px, transparent 3px calc(100% - 4px), ${EDGE_BOARD} calc(100% - 4px)),
    linear-gradient(${dir === 'to right' ? 'to bottom' : 'to right'}, rgb(232 196 126 / 0.55), rgb(232 196 126 / 0.15) 50%, rgb(232 196 126 / 0.55)),
    repeating-linear-gradient(${dir}, #f4e8cf 0 1px, #cdb488 1px 2px)`,
})
function BookBody({ className }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute [transform-style:preserve-3d] ${className}`}>
      {/* Back board */}
      <div className="absolute inset-0 rounded-r-lg bg-[#2c0a10]" style={{ transform: `translateZ(${-THICKNESS}px)` }} />
      {/* Fore-edge (right) */}
      <div
        className="absolute inset-y-1 right-0 origin-left"
        style={{ width: THICKNESS, left: '100%', transform: 'rotateY(90deg)', ...edge('to right') }}
      />
      {/* Top edge */}
      <div
        className="absolute inset-x-1 bottom-full origin-bottom"
        style={{ height: THICKNESS, transform: 'rotateX(90deg)', ...edge('to top') }}
      />
      {/* Silk ribbon bookmark hanging out between the pages */}
      <div
        className="absolute left-[72%] top-[calc(100%-6px)] h-14 w-3.5 bg-[linear-gradient(to_right,#7a1f2b,#a8323f,#7a1f2b)] [clip-path:polygon(0_0,100%_0,100%_100%,50%_82%,0_100%)]"
        style={{ transform: `translateZ(${-THICKNESS / 2}px)` }}
      />
    </div>
  )
}

// Filigree for the cover's corners, drawn for the top-left corner
function Corner({ className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" className={`absolute size-14 text-brass-300 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.1">
      <path d="M2 2h22M2 2v22" strokeWidth="2.2" />
      <path d="M8 8c14 0 22 4 26 14-10-4-14 0-12 6-8-6-14-10-14-20z" />
      <path d="M8 8c0 14 4 22 14 26-4-10 0-14 6-12-6-8-10-14-20-14z" opacity="0.7" />
      <circle cx="30" cy="30" r="2.4" fill="currentColor" stroke="none" />
      <path d="M36 6c6 0 10 3 12 8M6 36c0 6 3 10 8 12" opacity="0.6" />
    </svg>
  )
}

// Leather front cover tooled like an old volume: raised bands at the spine,
// gold corner filigree and metal corner guards, a crest, the hotel's name
// in gold foil and the year the book was started
function Cover() {
  return (
    <div
      className="relative flex size-full flex-col items-center justify-center overflow-hidden rounded-r-lg text-center shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)] ring-1 ring-brass-500/40"
      style={LEATHER}
    >
      {/* The hinge along the spine, with raised bands */}
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-9 bg-[linear-gradient(to_right,rgb(0_0_0/0.5),rgb(0_0_0/0.15)_70%,transparent)]" />
      {[14, 32, 50, 68, 86].map((top) => (
        <span
          key={top}
          aria-hidden="true"
          className="absolute left-0 h-2.5 w-7 rounded-r-sm bg-[linear-gradient(to_bottom,rgb(255_255_255/0.12),rgb(0_0_0/0.35))]"
          style={{ top: `${top}%` }}
        />
      ))}
      <span aria-hidden="true" className="absolute inset-y-0 left-8 w-px bg-brass-300/40" />

      {/* Gold tooled frame */}
      <span aria-hidden="true" className="absolute inset-y-5 left-12 right-5 border border-brass-300/70" />
      <span aria-hidden="true" className="absolute inset-y-[1.6rem] left-[3.4rem] right-[1.6rem] border border-dashed border-brass-300/30" />
      <Corner className="left-[2.6rem] top-3" />
      <Corner className="right-3 top-3 -scale-x-100" />
      <Corner className="bottom-3 left-[2.6rem] -scale-y-100" />
      <Corner className="bottom-3 right-3 -scale-100" />
      {/* Metal corner guards on the outer corners */}
      <span aria-hidden="true" className="absolute right-0 top-0 size-7 bg-[linear-gradient(225deg,#e8c47e,#9c7534_50%,transparent_50%)]" />
      <span aria-hidden="true" className="absolute bottom-0 right-0 size-7 bg-[linear-gradient(315deg,#e8c47e,#9c7534_50%,transparent_50%)]" />

      <div className="relative pl-6">
        <p className={`text-[0.6rem] font-medium uppercase tracking-[0.45em] ${FOIL}`}>{REVIEWS_INTRO.coverOf}</p>
        {/* Crest */}
        <span className="relative mx-auto mt-4 grid size-[4.5rem] place-items-center rounded-full border-2 border-brass-300/80 shadow-[inset_0_0_0_4px_rgb(74_21_32),inset_0_0_0_5px_rgb(232_196_126/0.5)]">
          <span className={`font-display text-[1.7rem] italic ${FOIL}`}>HD</span>
        </span>
        <p className={`mt-4 font-display text-[3.3rem] font-semibold leading-[0.92] ${FOIL}`}>
          Hotel
          <br />
          <em className="font-medium italic">Delicious</em>
        </p>
        <span aria-hidden="true" className="mx-auto mt-4 flex w-max items-center gap-2">
          <span className="h-px w-12 bg-brass-300/70" />
          <span className="size-2 rotate-45 bg-brass-300" />
          <span className="h-px w-12 bg-brass-300/70" />
        </span>
        <p className={`mt-3 font-display text-2xl italic ${FOIL}`}>{REVIEWS_INTRO.sinceYear}</p>
        <p className="mt-4 text-[0.6rem] uppercase tracking-[0.4em] text-brass-300/70">{REVIEWS_INTRO.volume}</p>
      </div>
    </div>
  )
}

// Ivory label pasted inside the front cover
function Bookplate() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="w-[58%] border border-brass-500/60 bg-[#fbf5ea] px-5 py-6 text-center shadow-[0_6px_18px_rgb(0_0_0/0.35)]">
        <p className="text-[0.55rem] uppercase tracking-[0.4em] text-brass-700">{REVIEWS_INTRO.plate}</p>
        <p className="mt-2 font-display text-2xl italic leading-tight text-wine-600">{SITE.name}</p>
        <span aria-hidden="true" className="mx-auto mt-3 block h-px w-10 bg-brass-500/60" />
      </div>
    </div>
  )
}

// One page of the book with a handwritten entry
function Page({ entry, no, side }) {
  const toSpine =
    side === 'left'
      ? 'linear-gradient(to left, rgb(42 18 22 / 0.16), transparent 14%)'
      : 'linear-gradient(to right, rgb(42 18 22 / 0.16), transparent 14%)'
  return (
    <div
      className={`relative size-full overflow-hidden ${side === 'left' ? 'rounded-l-md' : 'rounded-r-md'}`}
      style={{ backgroundColor: PAPER }}
    >
      <div aria-hidden="true" className="absolute inset-0" style={{ backgroundImage: toSpine }} />
      {entry?.kind === 'endpaper' && (
        <div className="absolute inset-0" style={ENDPAPER}>
          {entry.plate && <Bookplate />}
        </div>
      )}
      {entry?.kind === 'title' && <TitlePage />}
      {entry?.kind === 'yours' && <YourPage no={no} />}
      {entry && !entry.kind && (
        <article className="relative flex h-full flex-col px-7 pb-5 pt-4 text-ink-900 sm:px-9">
          <RunningHead side={side} />
          <header className="mt-3 text-[0.6rem] font-medium uppercase tracking-[0.16em]">
            <p className="truncate text-wine-600">{entry.occasion}</p>
            <p className="mt-1.5 flex items-center justify-between gap-3">
              <Stars count={entry.stars} className="text-brass-500" small />
              <span className="text-ink-600/80">{entry.date}</span>
            </p>
          </header>

          <blockquote className="mt-3 flex-1 font-hand text-[1.45rem] leading-[32px] text-[#3a2a4a]" style={RULED}>
            “{entry.text}”
          </blockquote>

          <footer className="mt-2 text-right">
            <p className="inline-block -rotate-2 font-hand text-[1.9rem] leading-none text-wine-600">— {entry.by}</p>
            <p className="mt-1 text-[0.65rem] uppercase tracking-[0.18em] text-ink-600/70">{entry.city}</p>
          </footer>
          <p className="mt-2 text-center font-display text-sm italic text-ink-600/60">— {no} —</p>
        </article>
      )}
    </div>
  )
}

// Small heading at the top of every page, as in a printed book
function RunningHead({ side }) {
  return (
    <p className="text-center font-display text-xs italic tracking-wide text-brass-700/80">
      {side === 'left' ? SITE.name : REVIEWS_INTRO.bookName}
    </p>
  )
}

// First page: the hotel's name, like the inside cover of a guest book
function TitlePage() {
  return (
    <div className="relative flex h-full flex-col items-center justify-center px-8 text-center text-ink-900">
      <span aria-hidden="true" className="pointer-events-none absolute inset-5 border border-brass-500/40" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-6 border border-brass-500/20" />
      <p className="text-[0.6rem] font-medium uppercase tracking-[0.4em] text-brass-700">{REVIEWS_INTRO.since}</p>
      <p className="mt-5 font-display text-5xl leading-[0.95] text-ink-900">
        Hotel
        <br />
        <em className="italic text-wine-600">Delicious</em>
      </p>
      <span aria-hidden="true" className="mt-5 flex items-center gap-2 text-brass-500">
        <span className="h-px w-10 bg-brass-500/60" />
        <span className="size-1.5 rotate-45 border border-brass-500" />
        <span className="h-px w-10 bg-brass-500/60" />
      </span>
      <p className="mt-4 text-xs font-medium uppercase tracking-[0.35em] text-ink-600">{REVIEWS_INTRO.bookName}</p>
      <p className="mt-8 font-hand text-2xl leading-snug text-[#3a2a4a]">{REVIEWS_INTRO.welcome}</p>
    </div>
  )
}

// Last page: left blank for the visitor's own review
function YourPage({ no }) {
  return (
    <article className="relative flex h-full flex-col px-7 pb-5 pt-4 text-ink-900 sm:px-9">
      <RunningHead side="right" />
      <header className="mt-3 text-[0.6rem] font-medium uppercase tracking-[0.16em]">
        <p className="text-wine-600">{REVIEWS_INTRO.yoursOccasion}</p>
        <p className="mt-1.5 flex items-center justify-between gap-3">
          <Stars count={0} className="text-brass-500" small />
          <span className="text-ink-600/80">{REVIEWS_INTRO.yoursDate}</span>
        </p>
      </header>
      <div className="mt-3 flex flex-1 flex-col" style={RULED}>
        <p className="font-hand text-[1.45rem] leading-[32px] text-[#3a2a4a]/45">{REVIEWS_INTRO.yoursHint}</p>
        <a
          href={REVIEWS_INTRO.googleHref}
          target="_blank"
          rel="noreferrer"
          className="mx-auto mt-auto mb-2 inline-flex items-center gap-2 rounded-full bg-wine-600 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-cream-50 transition-colors hover:bg-wine-400"
        >
          {REVIEWS_INTRO.yoursCta}
        </a>
      </div>
      <footer className="mt-2 text-right">
        <p className="inline-block -rotate-2 font-hand text-[1.9rem] leading-none text-wine-600/60">{REVIEWS_INTRO.yoursSign}</p>
      </footer>
      <p className="mt-2 text-center font-display text-sm italic text-ink-600/60">— {no} —</p>
    </article>
  )
}

function Stars({ count, className = '', small }) {
  return (
    <span className={`flex gap-0.5 ${className}`} aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} className={`${small ? 'size-3' : 'size-4'} ${i < count ? '' : 'opacity-25'}`} />
      ))}
    </span>
  )
}

function TurnButton({ label, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-11 place-items-center rounded-full border border-cream-50/25 text-lg text-cream-50 transition-colors hover:border-brass-300 hover:text-brass-100"
    >
      {children}
    </button>
  )
}

export default GuestBook
