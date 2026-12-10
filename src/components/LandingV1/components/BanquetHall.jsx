import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m, useInView, useReducedMotion } from 'motion/react'
import DietMark from '../../common/components/DietMark'
import { ArrowDownIcon, WhatsAppIcon } from '../../common/components/Icons'
import { SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import { BANQUETS_INTRO, customMessage, enquiryMessage, EVENTS, HALL_SIZES, PACKAGE } from '../constants/banquetsContent'

const EASE = [0.22, 1, 0.36, 1]
const STEP_MS = 6000
const DIETS = ['veg', 'nonveg']
const rupees = (n) => `₹${n.toLocaleString('en-IN')}`

// Fetch a hall photo before it is shown; srcset + sizes, so the browser
// picks the same file the <img> will ask for
const preload = (e) => {
  const img = new Image()
  img.sizes = HALL_SIZES
  img.srcset = e.srcSet
  img.src = e.src
}

// The new decoration spreads out from the stage over the old one, as if the
// decor team dressed the same hall in front of you.
const DRESS = {
  initial: { clipPath: 'circle(0% at 50% 40%)', scale: 1.06, zIndex: 1 },
  animate: { clipPath: 'circle(85% at 50% 40%)', scale: 1, zIndex: 1, transition: { duration: 1.5, ease: EASE } },
  exit: { zIndex: 0, transition: { duration: 1.5 } },
}

// Torn-paper edge at the bottom of the quotation receipt
const RECEIPT_EDGE = {
  background:
    'linear-gradient(135deg, var(--color-ivory-50) 33%, transparent 33%) 0 0 / 14px 14px repeat-x, linear-gradient(225deg, var(--color-ivory-50) 33%, transparent 33%) 0 0 / 14px 14px repeat-x',
}

// V1 section 5, in two parts. First the hall alone, edge to edge, so the
// visitor takes in the luxury: the events are listed like the titles of a
// film and each one re-dresses the hall. Below it, the event's package:
// what the hotel provides (staff, decoration, facilities) and a quotation
// printed like a receipt, sent on WhatsApp, with a way to ask for a custom
// plan. Autoplay walks the events whenever the hall is on screen.
function BanquetHall() {
  const hallRef = useRef(null)
  const packageRef = useRef(null)
  const inView = useInView(hallRef, { amount: 0.5 })
  const reduce = useReducedMotion()
  // Autoplay never stops for good: it runs whenever the hall is on screen
  // (not while the visitor reads the package), and a click on an event
  // simply restarts the timer from that event
  const playing = inView && !reduce

  const [active, setActive] = useState(0)
  const event = EVENTS[active]
  const [guests, setGuests] = useState(event.defaultGuests)
  const [diet, setDiet] = useState('veg')

  const choose = (i) => {
    if (i === active) return
    setActive(i)
    setGuests(EVENTS[i].defaultGuests)
  }
  const addGuests = (by) => {
    setGuests((g) => Math.min(event.capacity, Math.max(PACKAGE.minGuests, g + by)))
  }
  const chooseDiet = (d) => setDiet(d)
  const showPackage = () => packageRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })

  // Autoplay: the next event's decoration, its photo fetched early
  useEffect(() => {
    if (!playing) return
    const next = (active + 1) % EVENTS.length
    preload(EVENTS[next])
    const t = setTimeout(() => {
      setActive(next)
      setGuests(EVENTS[next].defaultGuests)
    }, STEP_MS)
    return () => clearTimeout(t)
  }, [playing, active])

  // The quotation
  const plate = event.perPlate[diet]
  const food = guests * plate
  const total = food + event.hallDecor
  const servers = Math.ceil(guests / PACKAGE.guestsPerServer)
  const dishes = event.menu.reduce((n, c) => n + c.count, 0)
  const message = enquiryMessage({ event, guests, diet, food: `${guests} plates × ${rupees(plate)}, ${dishes} dishes per plate`, total: rupees(total) })

  const groups = [
    { label: PACKAGE.staff, items: [`${servers} service staff`, ...event.staff] },
    { label: PACKAGE.decor, items: event.decor },
    { label: PACKAGE.facilities, items: event.facilities },
  ]

  return (
    <section id={SECTION_IDS.banquets} aria-labelledby="banquets-title" className="relative bg-night-950 text-cream-50">
      {/* ---- Part 1: the hall, edge to edge ---- */}
      <div ref={hallRef} className="relative h-[82svh] min-h-[520px] overflow-hidden lg:h-svh lg:min-h-[640px] lg:max-h-[1000px]">
        <AnimatePresence initial={false}>
          <m.img
            key={event.id}
            variants={reduce ? undefined : DRESS}
            initial="initial"
            animate="animate"
            exit="exit"
            src={event.src}
            srcSet={event.srcSet}
            sizes={HALL_SIZES}
            alt={event.alt}
            width="1536"
            height="1024"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover"
          />
        </AnimatePresence>
        {/* Shade: top for the heading, bottom for the titles */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[2] bg-[linear-gradient(to_bottom,rgb(35_11_16/0.92)_0%,rgb(35_11_16/0.55)_22%,transparent_42%,rgb(35_11_16/0.55)_70%,rgb(35_11_16/0.97)_100%)]"
        />

        <div className="relative z-10 mx-auto flex h-full flex-col px-4 pb-8 pt-24 sm:px-6 lg:w-[80%] lg:max-w-[1400px] lg:px-0 lg:pb-10 lg:pt-28 short:lg:pt-24">
          <div>
            <p className="flex items-center gap-3 text-[0.65rem] font-medium uppercase tracking-label text-brass-300 sm:text-xs">
              <span className="h-px w-8 bg-brass-300/70" />
              {BANQUETS_INTRO.eyebrow}
            </p>
            <h2 id="banquets-title" className="mt-3 font-display text-4xl font-medium leading-[1.05] sm:text-5xl">
              {BANQUETS_INTRO.title} <em className="font-normal italic text-brass-100">{BANQUETS_INTRO.highlight}</em>
            </h2>
          </div>

          {/* The events, like the titles of a film */}
          <div className="mt-auto">
            <AnimatePresence mode="wait" initial={false}>
              <m.p
                key={event.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE, delay: 0.4 } }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                className="text-[0.65rem] font-medium uppercase leading-relaxed tracking-[0.22em] text-cream-50/80 sm:text-xs"
              >
                {BANQUETS_INTRO.hallName} · up to {event.capacity} guests
                <span className="hidden sm:inline"> · {event.includes.join(' · ')}</span>
              </m.p>
            </AnimatePresence>

            <div className="mt-2 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
              <EventTitles active={active} playing={playing} onChoose={choose} />
              <button
                type="button"
                onClick={showPackage}
                className="group inline-flex items-center gap-2 rounded-full border border-cream-50/30 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-cream-50 backdrop-blur-sm transition-colors hover:border-brass-300 hover:text-brass-100"
              >
                {PACKAGE.seePackage}
                <ArrowDownIcon className="size-4 transition-transform group-hover:translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ---- Part 2: the package ---- */}
      <div
        ref={packageRef}
        className="relative overflow-hidden px-4 pb-24 pt-14 sm:px-6 lg:flex lg:h-svh lg:min-h-[640px] lg:max-h-[1000px] lg:items-center lg:px-0 lg:pb-8 lg:pt-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-10 size-[44rem] rounded-full bg-[radial-gradient(circle,rgb(201_154_75/0.1),transparent_60%)]"
        />

        <div className="relative mx-auto w-full lg:w-[80%] lg:max-w-[1400px]">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Heading, the events again (so nobody scrolls back) and what the
                hotel provides: food, staff, decoration, facilities */}
            <div className="min-w-0 lg:col-span-7">
              <Swap id={event.id} className="text-[0.65rem] font-medium uppercase tracking-label text-brass-300 sm:text-xs">
                {PACKAGE.eyebrow(event.label)}
              </Swap>
              <h3 className="mt-3 font-display text-3xl font-medium leading-[1.1] sm:text-[2.6rem] short:lg:text-[2.3rem]">
                {PACKAGE.title} <br className="hidden sm:block" />
                <em className="font-normal italic text-brass-100">{PACKAGE.highlight}</em>
              </h3>
              <p className="mt-2 text-sm font-light text-cream-300 short:lg:hidden">{PACKAGE.line}</p>
              <div role="group" aria-label="Choose your event" className="mt-5 flex flex-wrap gap-1.5 short:lg:mt-4">
                {EVENTS.map((e, i) => {
                  const on = i === active
                  return (
                    <button
                      key={e.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => choose(i)}
                      className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                        on ? 'border-brass-300 bg-brass-300 text-ink-900' : 'border-cream-50/20 text-cream-300 hover:border-cream-50/50 hover:text-cream-50'
                      }`}
                    >
                      {e.label}
                    </button>
                  )
                })}
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={`${event.id}-${diet}`}
                  initial="hidden"
                  animate="show"
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  variants={{ show: { transition: { staggerChildren: 0.07 } } }}
                  className="mt-8 grid gap-8 sm:grid-cols-[1.35fr_1fr_1fr_1fr] sm:gap-5 short:lg:mt-6"
                >
                  {/* Food: the courses, how many dishes each, and the per-plate cost */}
                  <Group index={1} label={PACKAGE.food} aside={PACKAGE.perPlateRange}>
                    {event.menu.map((c) => (
                      <li key={c.name} className="flex items-baseline justify-between gap-2 text-[0.95rem] leading-snug text-cream-50/90">
                        <span>
                          <span className="font-display text-lg text-brass-300">{c.count}</span> {c.name}
                        </span>
                        <span className="shrink-0 text-xs tabular-nums text-brass-100/80">
                          ₹{c[diet][0]}–{c[diet][1]}
                        </span>
                      </li>
                    ))}
                  </Group>
                  {groups.map((g, i) => (
                    <Group key={g.label} index={i + 2} label={g.label}>
                      {g.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-[0.95rem] leading-snug text-cream-50/90">
                          <span aria-hidden="true" className="mt-[0.5rem] size-1.5 shrink-0 rotate-45 border border-brass-300" />
                          {item}
                        </li>
                      ))}
                    </Group>
                  ))}
                </m.div>
              </AnimatePresence>
            </div>

            {/* The quotation, printed like a receipt */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md">
                <div className="bg-ivory-50 px-6 pb-5 pt-6 text-ink-900 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] sm:px-7">
                  <div className="text-center">
                    <p className="text-[0.6rem] font-medium uppercase tracking-[0.3em] text-brass-700">{PACKAGE.quote}</p>
                    <Swap id={event.id} className="mt-1 font-display text-2xl italic text-wine-600">
                      {event.name}
                    </Swap>
                  </div>

                  {/* Guests and food */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-y border-dashed border-ink-900/20 py-3">
                    <span className="flex items-center gap-2">
                      <span className="text-xs text-ink-600">{PACKAGE.guests}</span>
                      <StepButton label="Fewer guests" onClick={() => addGuests(-PACKAGE.step)} disabled={guests <= PACKAGE.minGuests}>
                        −
                      </StepButton>
                      <span className="min-w-[2.6ch] text-center font-display text-xl tabular-nums">{guests}</span>
                      <StepButton label="More guests" onClick={() => addGuests(PACKAGE.step)} disabled={guests >= event.capacity}>
                        +
                      </StepButton>
                    </span>
                    <span role="group" aria-label="Food" className="flex rounded-full border border-ink-900/15 p-0.5">
                      {DIETS.map((d) => {
                        const on = d === diet
                        return (
                          <button
                            key={d}
                            type="button"
                            aria-pressed={on}
                            onClick={() => chooseDiet(d)}
                            className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                              on ? 'bg-ink-900 text-cream-50' : 'text-ink-600 hover:text-ink-900'
                            }`}
                          >
                            <DietMark nonVeg={d === 'nonveg'} className="size-3" />
                            {d === 'veg' ? 'Veg' : 'Non-Veg'}
                          </button>
                        )
                      })}
                    </span>
                  </div>

                  <dl className="mt-3 space-y-2 text-sm">
                    <Line label={PACKAGE.foodLine(guests, rupees(plate))} value={rupees(food)} />
                    <p className="-mt-1 text-[0.7rem] text-ink-600/80">{PACKAGE.foodNote(dishes)}</p>
                    <Line label={PACKAGE.hallDecor} value={rupees(event.hallDecor)} />
                    <Line label={PACKAGE.staffLine} value={PACKAGE.includedValue} muted />
                  </dl>

                  <div className="mt-4 flex items-end justify-between gap-3 border-t-2 border-double border-ink-900/30 pt-3">
                    <div>
                      <p className="font-display text-xl leading-none">{PACKAGE.total}</p>
                      <p className="mt-1 text-[0.65rem] text-ink-600/80">{PACKAGE.note}</p>
                    </div>
                    <p className="font-display text-4xl leading-none tabular-nums" aria-live="polite">
                      <span className="font-[system-ui] text-[0.65em]">₹</span>
                      {total.toLocaleString('en-IN')}
                    </p>
                  </div>

                  <a
                    href={whatsappLink(message)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 flex items-center justify-center gap-2 rounded-full bg-wine-600 px-6 py-3 text-sm font-medium text-cream-50 transition-colors hover:bg-wine-400"
                  >
                    <WhatsAppIcon className="size-4" />
                    {PACKAGE.cta}
                  </a>
                  <p className="mt-3 text-center text-xs text-ink-600">
                    {PACKAGE.custom}{' '}
                    <a
                      href={whatsappLink(customMessage(event))}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-wine-600 underline decoration-wine-600/40 underline-offset-4 hover:decoration-wine-600"
                    >
                      {PACKAGE.customCta} →
                    </a>
                  </p>
                </div>
                <div aria-hidden="true" className="h-[7px]" style={RECEIPT_EDGE} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// The big event names over the hall photo
function EventTitles({ active, playing, onChoose }) {
  return (
    <div role="group" aria-label="Choose your event" className="flex flex-wrap items-baseline gap-x-5 gap-y-1 sm:gap-x-8">
      {EVENTS.map((e, i) => {
        const on = i === active
        return (
          <button
            key={e.id}
            type="button"
            aria-pressed={on}
            onClick={() => onChoose(i)}
            onMouseEnter={() => preload(e)}
            className={`relative pb-1.5 font-display text-[2rem] leading-none transition-colors duration-500 sm:text-5xl lg:text-6xl short:lg:text-5xl ${
              on ? 'italic text-brass-100' : 'text-cream-50/45 hover:text-cream-50/80'
            }`}
          >
            {e.label}
            {/* Underline that fills until the next event while autoplay runs */}
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px overflow-hidden">
              {on && (
                <span
                  key={`${active}-${playing}`}
                  className={`absolute inset-y-0 left-0 bg-brass-300 ${playing ? 'occasion-timer' : 'w-full'}`}
                  style={{ animationDuration: `${STEP_MS}ms` }}
                />
              )}
            </span>
          </button>
        )
      })}
    </div>
  )
}

// One column of the package: number, title, and its list
function Group({ index, label, aside, children }) {
  return (
    <m.div
      variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } } }}
      className="border-t border-brass-500/40 pt-4"
    >
      <p className="font-display text-sm italic text-brass-500">0{index}</p>
      <p className="mt-1 flex items-baseline justify-between gap-2">
        <span className="font-display text-3xl leading-none text-cream-50 lg:text-[1.7rem]">{label}</span>
        {aside && <span className="text-[0.6rem] uppercase tracking-[0.14em] text-cream-300">{aside}</span>}
      </p>
      <ul className="mt-4 space-y-2.5 short:lg:mt-3 short:lg:space-y-2">{children}</ul>
    </m.div>
  )
}

// Text that slides when the event changes
function Swap({ id, className, children }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <m.p
        key={id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.3, ease: EASE }}
        className={className}
      >
        {children}
      </m.p>
    </AnimatePresence>
  )
}

// One line of the quotation, with a dotted leader to its amount
function Line({ label, value, muted }) {
  return (
    <div className="flex items-baseline gap-2">
      <dt className="shrink-0 text-ink-600">{label}</dt>
      <span aria-hidden="true" className="min-w-4 flex-1 border-b border-dotted border-ink-900/25" />
      <dd className={`shrink-0 tabular-nums ${muted ? 'text-xs font-medium uppercase tracking-[0.14em] text-[#1f8a3b]' : 'text-ink-900'}`}>
        {value}
      </dd>
    </div>
  )
}

function StepButton({ label, onClick, disabled, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="grid size-7 place-items-center rounded-full border border-ink-900/20 text-base leading-none transition-colors hover:border-wine-600 hover:text-wine-600 disabled:opacity-30"
    >
      {children}
    </button>
  )
}

export default BanquetHall
