import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m, useInView, useReducedMotion } from 'motion/react'
import DietMark from '../../common/components/DietMark'
import { WhatsAppIcon } from '../../common/components/Icons'
import { SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import { COURSES, DISH_SIZES, SPECIALS_INTRO } from '../constants/specialsContent'

const EASE = [0.22, 1, 0.36, 1]
const STEP_MS = 5000
const PER_COURSE = COURSES[0].dishes.length
const DISHES = Object.fromEntries(COURSES.flatMap((c) => c.dishes.map((d) => [d.id, d])))
const rupees = (n) => `₹${n.toLocaleString('en-IN')}`

// A camera pulling focus: the new dish sharpens out of a blur while the old
// one softens away. Nothing slides, so no photo is ever cut by the frame.
const FOCUS = {
  enter: { opacity: 0, scale: 1.06, filter: 'blur(14px)' },
  show: { opacity: 1, scale: 1, filter: 'blur(0px)', transition: { duration: 1.1, ease: EASE } },
  exit: { opacity: 0, scale: 0.98, filter: 'blur(10px)', transition: { duration: 0.6, ease: EASE } },
}

// V1 section 4, "The Signature Menu". A printed menu card on the left; the
// chosen dish fills the right side like a magazine spread. Its photo is
// tinted to the section colour, so it has no visible edge. Every dish can be added to
// an order, which collects in a tray at the bottom of the screen and is sent
// to the restaurant on WhatsApp. Autoplay walks the dishes until the visitor
// starts choosing.
function SignatureMenu() {
  const section = useRef(null)
  const inView = useInView(section, { amount: 0.5 })
  const reduce = useReducedMotion()
  const [auto, setAuto] = useState(true)
  const playing = inView && !reduce && auto

  const [sel, setSel] = useState({ course: 0, dish: 0 })
  const [cart, setCart] = useState({}) // dish id → quantity

  const course = COURSES[sel.course]
  const dish = course.dishes[sel.dish]

  const select = (c, d) => {
    setAuto(false)
    if (c !== sel.course || d !== sel.dish) setSel({ course: c, dish: d })
  }
  const change = (id, by) => {
    setAuto(false)
    setCart((cur) => {
      const next = { ...cur, [id]: (cur[id] ?? 0) + by }
      if (next[id] <= 0) delete next[id]
      return next
    })
  }

  // Autoplay: next dish, then the next course. The next photo is fetched
  // early so it is ready when its turn comes.
  useEffect(() => {
    if (!playing) return
    const last = sel.dish === PER_COURSE - 1
    const next = last ? { course: (sel.course + 1) % COURSES.length, dish: 0 } : { course: sel.course, dish: sel.dish + 1 }
    new Image().src = COURSES[next.course].dishes[next.dish].src
    const t = setTimeout(() => setSel(next), STEP_MS)
    return () => clearTimeout(t)
  }, [playing, sel])

  return (
    <section
      ref={section}
      id={SECTION_IDS.specials}
      aria-labelledby="specials-title"
      className="relative overflow-hidden bg-[#faf0e7] text-ink-900 lg:h-svh lg:min-h-[640px] lg:max-h-[1000px]"
    >
      {/* The spread: the chosen dish, large, on the right */}
      <div className="relative mx-auto mt-20 aspect-square w-full max-w-xl lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:w-[60%] lg:max-w-none lg:pb-24 lg:pt-20">
        <div className="relative size-full">
          <AnimatePresence initial={false}>
            <m.img
              key={dish.id}
              variants={reduce ? undefined : FOCUS}
              initial="enter"
              animate="show"
              exit="exit"
              src={dish.src}
              srcSet={dish.srcSet}
              sizes={DISH_SIZES}
              alt={dish.name}
              width="1100"
              height="1100"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-contain"
            />
          </AnimatePresence>
        </div>

        {/* Now serving: the chosen dish and its add-to-order */}
        <div className="relative z-10 mx-4 -mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 rounded-2xl border border-brass-500/40 bg-[#fffbf5] px-5 py-3 sm:mx-auto sm:w-fit lg:absolute lg:bottom-6 lg:left-1/2 lg:mx-0 lg:mt-0 lg:w-max lg:-translate-x-1/2 lg:flex-nowrap">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={dish.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="min-w-0 text-center sm:text-left"
            >
              <p className="whitespace-nowrap text-[0.6rem] font-medium uppercase tracking-[0.2em] text-brass-700">Now serving · {course.name}</p>
              <p className="whitespace-nowrap font-display text-2xl leading-tight text-ink-900">
                <em className="italic">{dish.name}</em>
                <span className="mx-2.5 text-brass-500">·</span>
                <span className="font-[system-ui] text-[0.75em]">₹</span>
                {dish.price}
              </p>
            </m.div>
          </AnimatePresence>
          <BigAdd dish={dish} qty={cart[dish.id] ?? 0} onChange={(by) => change(dish.id, by)} />
        </div>
      </div>

      <div className="relative mx-auto grid h-full grid-cols-[minmax(0,1fr)] items-center gap-10 px-4 pb-24 pt-10 sm:px-6 lg:w-[80%] lg:max-w-[1400px] lg:grid-cols-12 lg:gap-12 lg:px-0 lg:pb-[5.5rem] lg:pt-24">
        {/* The printed menu card */}
        <div className="min-w-0 lg:col-span-6 xl:col-span-5">
          <div className="relative bg-[#fffbf5] px-6 py-7 sm:px-9 short:lg:py-5">
            {/* Double brass rule, like a printed fine-dining card */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-brass-500/50" />
            <span aria-hidden="true" className="pointer-events-none absolute inset-3.5 border border-brass-500/25" />

            <div className="relative text-center">
              <p className="text-[0.6rem] font-medium uppercase tracking-label text-brass-700">{SPECIALS_INTRO.eyebrow}</p>
              <h2 id="specials-title" className="mt-2 font-display text-4xl font-medium leading-none sm:text-[2.6rem] short:lg:text-4xl">
                {SPECIALS_INTRO.title} <em className="font-normal italic text-wine-600">{SPECIALS_INTRO.highlight}</em>
              </h2>
              <Flourish />
            </div>

            {/* Courses */}
            <div
              role="tablist"
              aria-label="Courses"
              className="no-scrollbar relative -mx-2 mt-4 flex justify-start gap-5 overflow-x-auto px-2 sm:justify-center short:lg:mt-3"
            >
              {COURSES.map((c, i) => {
                const on = i === sel.course
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => select(i, 0)}
                    className={`shrink-0 whitespace-nowrap border-b pb-1 text-[0.6rem] font-medium uppercase tracking-[0.14em] transition-colors ${
                      on ? 'border-wine-600 text-wine-600' : 'border-transparent text-ink-600/70 hover:text-ink-900'
                    }`}
                  >
                    {c.name}
                  </button>
                )
              })}
            </div>

            {/* Dishes of the course */}
            <AnimatePresence mode="wait" initial={false}>
              <m.ul
                key={course.id}
                role="tabpanel"
                aria-label={course.name}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                variants={{ show: { transition: { staggerChildren: 0.05 } } }}
                className="relative mt-3 short:lg:mt-2"
              >
                {course.dishes.map((d, i) => {
                  const on = i === sel.dish
                  return (
                    <m.li
                      key={d.id}
                      variants={{
                        hidden: { opacity: 0, y: 8 },
                        show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
                      }}
                      className="relative grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 py-2 short:lg:py-1.5"
                    >
                      <DietMark nonVeg={d.diet === 'nonveg'} />
                      <button type="button" aria-pressed={on} onClick={() => select(sel.course, i)} className="group min-w-0 text-left">
                        <span
                          className={`block font-display text-lg leading-tight sm:truncate transition-colors sm:text-xl short:lg:text-lg ${
                            on ? 'italic text-wine-600' : 'text-ink-900 group-hover:text-wine-600'
                          }`}
                        >
                          {d.name}
                        </span>
                        <span className="block truncate text-xs font-light text-ink-600">{d.note}</span>
                      </button>
                      <span className="flex items-center gap-3">
                        <span className={`font-display text-lg sm:text-xl ${on ? 'text-wine-600' : 'text-ink-900'}`}>
                          <span className="font-[system-ui] text-[0.78em]">₹</span>
                          {d.price}
                        </span>
                        <AddButton name={d.name} qty={cart[d.id] ?? 0} onChange={(by) => change(d.id, by)} />
                      </span>
                      {/* Thin rule; on the chosen dish it fills up until the next one */}
                      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-ink-900/10">
                        {on && (
                          <span
                            key={`${course.id}-${i}-${playing}`}
                            className={`absolute inset-y-0 left-0 bg-wine-600/70 ${playing ? 'occasion-timer' : 'w-full'}`}
                            style={{ animationDuration: `${STEP_MS}ms` }}
                          />
                        )}
                      </span>
                    </m.li>
                  )
                })}
              </m.ul>
            </AnimatePresence>

            <p className="relative mt-4 text-center short:lg:mt-3">
              <a
                href={whatsappLink(SPECIALS_INTRO.moreMessage)}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-medium uppercase tracking-[0.2em] text-brass-700 underline decoration-brass-500/50 underline-offset-4 hover:text-wine-600"
              >
                {SPECIALS_INTRO.more} →
              </a>
            </p>
          </div>
        </div>
      </div>

      <OrderTray cart={cart} onChange={change} onClear={() => setCart({})} />
    </section>
  )
}

// "Add" on a menu row; turns into a − qty + stepper once added
function AddButton({ name, qty, onChange }) {
  if (!qty) {
    return (
      <button
        type="button"
        onClick={() => onChange(1)}
        aria-label={`Add ${name} to order`}
        className="w-[4.6rem] rounded-full border border-wine-600/70 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-wine-600 transition-colors hover:bg-wine-600 hover:text-ivory-50"
      >
        + Add
      </button>
    )
  }
  return <Stepper name={name} qty={qty} onChange={onChange} className="w-[4.6rem] py-1 text-xs" />
}

// The bigger add button under the plate
function BigAdd({ dish, qty, onChange }) {
  return (
    <div className="flex h-11 shrink-0 items-center">
      {qty ? (
        <div className="flex items-center gap-3">
          <Stepper name={dish.name} qty={qty} onChange={onChange} className="h-11 w-32 text-sm" />
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-wine-600">In your order</span>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => onChange(1)}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-wine-600 px-7 text-sm font-medium tracking-wide text-ivory-50 shadow-[0_14px_30px_-14px_rgb(120_30_40/0.8)] transition-colors hover:bg-ink-900"
        >
          <BagIcon className="size-4" />
          {SPECIALS_INTRO.cta} · {rupees(dish.price)}
        </button>
      )}
    </div>
  )
}

function Stepper({ name, qty, onChange, className = '' }) {
  return (
    <span className={`inline-flex items-center justify-between rounded-full bg-wine-600 px-1 text-ivory-50 ${className}`}>
      <button type="button" onClick={() => onChange(-1)} aria-label={`Remove one ${name}`} className="grid size-6 place-items-center rounded-full hover:bg-white/15">
        −
      </button>
      <span aria-live="polite" className="font-semibold tabular-nums">
        {qty}
      </span>
      <button type="button" onClick={() => onChange(1)} aria-label={`Add one more ${name}`} className="grid size-6 place-items-center rounded-full hover:bg-white/15">
        +
      </button>
    </span>
  )
}

// The order tray: a bar at the bottom of the screen once something is added.
// It opens into the list of items and sends the order on WhatsApp.
function OrderTray({ cart, onChange, onClear }) {
  const [open, setOpen] = useState(false)
  const items = Object.entries(cart).map(([id, qty]) => ({ ...DISHES[id], qty }))
  const count = items.reduce((n, it) => n + it.qty, 0)
  const total = items.reduce((n, it) => n + it.qty * it.price, 0)
  const message = [
    "Hi Hotel Delicious, I'd like to place an order:",
    ...items.map((it) => `${it.qty} × ${it.name} — ${rupees(it.qty * it.price)}`),
    `Total: ${rupees(total)}`,
  ].join('\n')

  return (
    <AnimatePresence>
      {count > 0 && (
        <m.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-md sm:bottom-5 lg:left-6 lg:right-auto lg:mx-0 lg:w-[26rem]"
        >
          <div className="overflow-hidden rounded-3xl bg-night-950 text-cream-50 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] ring-1 ring-brass-500/30">
            <AnimatePresence initial={false}>
              {open && (
                <m.div
                  initial={{ height: 0 }}
                  animate={{ height: 'auto' }}
                  exit={{ height: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pt-5">
                    <div className="flex items-baseline justify-between">
                      <p className="font-display text-2xl">Your order</p>
                      <button type="button" onClick={onClear} className="text-xs text-cream-500 underline underline-offset-4 hover:text-cream-50">
                        Clear
                      </button>
                    </div>
                    <ul className="no-scrollbar mt-3 max-h-[40svh] divide-y divide-cream-500/15 overflow-y-auto">
                      {items.map((it) => (
                        <li key={it.id} className="flex items-center gap-3 py-2.5">
                          <DietMark nonVeg={it.diet === 'nonveg'} />
                          <span className="min-w-0 flex-1 truncate font-display text-lg">{it.name}</span>
                          <Stepper name={it.name} qty={it.qty} onChange={(by) => onChange(it.id, by)} className="w-[4.6rem] bg-white/10 py-1 text-xs" />
                          <span className="w-16 text-right text-sm tabular-nums text-brass-300">{rupees(it.qty * it.price)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </m.div>
              )}
            </AnimatePresence>

            <div className="flex items-center gap-3 p-2.5 pl-5">
              <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                <m.span
                  key={count}
                  initial={{ scale: 1.35 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 14 }}
                  className="relative grid size-9 shrink-0 place-items-center rounded-full bg-brass-500 text-night-950"
                >
                  <BagIcon className="size-4" />
                  <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-wine-600 text-[0.65rem] font-semibold text-ivory-50">
                    {count}
                  </span>
                </m.span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium">
                    {count} {count === 1 ? 'item' : 'items'} · {rupees(total)}
                  </span>
                  <span className="block text-xs text-cream-500">{open ? 'Hide order' : 'View order'}</span>
                </span>
              </button>
              <a
                href={whatsappLink(message)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brass-500 px-5 py-2.5 text-sm font-medium text-night-950 transition-colors hover:bg-brass-300"
              >
                <WhatsAppIcon className="size-4" />
                Place order
              </a>
            </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  )
}

function BagIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z" />
      <path d="M9 10V7a3 3 0 0 1 6 0v3" />
    </svg>
  )
}

// A small printed ornament under the card title
function Flourish() {
  return (
    <span aria-hidden="true" className="mt-3 flex items-center justify-center gap-2 text-brass-500">
      <span className="h-px w-10 bg-brass-500/60" />
      <span className="size-1.5 rotate-45 border border-brass-500" />
      <span className="h-px w-10 bg-brass-500/60" />
    </span>
  )
}

export default SignatureMenu
