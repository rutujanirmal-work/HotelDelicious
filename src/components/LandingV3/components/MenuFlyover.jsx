import { useEffect, useRef, useState } from 'react'
import { PhoneIcon, WhatsAppIcon } from '../../common/components/Icons'
import { SITE, whatsappLink } from '../../common/constants/siteInfo'
import { DISH_TYPES, FEATURE_SIZES, MENU_INTRO, MENU_STEP_MS, MENU_TABS, STRIP_SIZES, stripsFor } from '../constants/menuContent'

const mod = (n, m) => ((n % m) + m) % m
const pad = (n) => String(n).padStart(2, '0')
const VISIBLE = [-2, -1, 0, 1, 2] // drawn around the middle slot; the strip shows three

function TypeTag({ type }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-ink-600">
      <span className="size-2 rounded-full" style={{ backgroundColor: DISH_TYPES[type].color }} />
      {DISH_TYPES[type].label}
    </span>
  )
}

// A narrow strip of small plates. `step` is the absolute index of the plate
// in the middle slot; plates keep their key as step changes, so they glide
// one slot along. dir 1 rolls them up (left on phones), -1 down (right).
function Strip({ strip, step, dir, onPick, area }) {
  const n = strip.dishes.length
  return (
    <div className={`mn-strip ${area}`} aria-label={strip.label} role="group">
      {VISIBLE.map((k) => {
        const abs = step + k
        const item = strip.dishes[mod(abs, n)]
        return (
          <button
            key={abs}
            type="button"
            tabIndex={k === 0 || Math.abs(k) > 1 ? -1 : 0}
            onClick={() => onPick(abs)}
            aria-label={`Show ${item.name}`}
            style={{ '--p': k * dir }}
            className={`mn-slot ${k === 0 ? 'is-out' : ''}`}
          >
            <img
              src={item.photo.small}
              srcSet={item.photo.srcSet}
              sizes={STRIP_SIZES}
              width="240"
              height="240"
              alt=""
              loading="lazy"
              decoding="async"
              className="size-full rounded-full shadow-[0_10px_18px_-6px_rgb(20_19_17/0.25)]"
            />
          </button>
        )
      })}
    </div>
  )
}

// The plate spun out of a strip, with its menu card: name, dotted leader
// and price like a printed menu, then quantity and a WhatsApp order pill
// that shows the total.
function Feature({ strip, step, side, shown, onHold, tab }) {
  const [qty, setQty] = useState(1)
  const [lastStep, setLastStep] = useState(`${tab}${step}`)
  if (lastStep !== `${tab}${step}`) {
    setLastStep(`${tab}${step}`)
    setQty(1)
  }
  const n = strip.dishes.length
  const item = strip.dishes[mod(step, n)]
  const hold = (on) => (event) => event.pointerType === 'mouse' && onHold(on)

  return (
    <div
      onPointerEnter={hold(true)}
      onPointerLeave={hold(false)}
      className={`mn-feature-wrap mn-from-${side} ${shown ? '' : 'max-lg:hidden'} flex flex-col-reverse items-center lg:flex-row ${
        side === 'left' ? '' : 'lg:flex-row-reverse'
      }`}
    >
      {/* Menu card */}
      <div
        className={`relative z-0 w-full max-w-[340px] rounded-[26px] border border-snow-200 bg-white px-5 pb-5 pt-12 shadow-[0_30px_60px_-40px_rgb(20_19_17/0.45)] max-lg:-mt-10 lg:w-[clamp(320px,22vw,370px)] lg:py-7 ${
          side === 'left' ? 'lg:pl-7 lg:pr-16' : 'lg:pl-16 lg:pr-7'
        }`}
      >
        <div key={`c${tab}${step}`} className="mn-info">
          <div className="flex items-center justify-between">
            <TypeTag type={item.type} />
            <span className="font-playfair text-xs italic text-ink-400">
              {pad(mod(step, n) + 1)} / {pad(n)}
            </span>
          </div>
          <div className="mt-3 flex items-end gap-2 lg:mt-4">
            <h3 className="font-playfair text-[1.45rem] font-medium leading-[1.1] text-ink-900 xl:text-[1.6rem]">{item.name}</h3>
            <span aria-hidden="true" className="mb-1.5 min-w-4 flex-1 border-b-2 border-dotted border-snow-200" />
            <span className="font-playfair text-[1.35rem] text-chilli-700">₹{item.price}</span>
          </div>
          <p className="mt-1.5 text-[13px] italic leading-relaxed text-ink-400">{item.line}</p>

          <div className="mt-4 flex items-center gap-2 lg:mt-5">
            <div className="flex items-center rounded-full bg-snow-100">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                disabled={qty <= 1}
                aria-label={`One less ${item.name}`}
                className="grid size-10 place-items-center rounded-full text-lg text-ink-900 transition-colors hover:bg-snow-200 disabled:text-ink-400/40"
              >
                −
              </button>
              <span className="w-5 text-center text-sm font-bold tabular-nums text-ink-900" aria-live="polite">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(20, q + 1))}
                aria-label={`One more ${item.name}`}
                className="grid size-10 place-items-center rounded-full text-lg text-ink-900 transition-colors hover:bg-snow-200"
              >
                +
              </button>
            </div>
            <a
              href={whatsappLink(MENU_INTRO.message(qty, item.name))}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-whatsapp px-4 text-[13px] font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="size-4" />
              {MENU_INTRO.order} · ₹{item.price * qty}
            </a>
          </div>
          <a
            href={SITE.phoneHref}
            className="mt-3 hidden items-center gap-1.5 text-xs font-medium text-ink-400 sm:inline-flex transition-colors hover:text-ink-900"
          >
            <PhoneIcon className="size-3.5" />
            {MENU_INTRO.call} {SITE.phone}
          </a>
        </div>
      </div>

      {/* The plate, overlapping the card's edge */}
      <div className={`mn-feature relative z-10 shrink-0 ${side === 'left' ? 'lg:-ml-12' : 'lg:-mr-12'}`}>
        <img
          key={`${tab}${step}`}
          src={item.photo.src}
          srcSet={item.photo.srcSet}
          sizes={FEATURE_SIZES}
          width="480"
          height="480"
          alt={item.name}
          loading="lazy"
          decoding="async"
          className="mn-fly size-full rounded-full shadow-[0_30px_50px_-16px_rgb(20_19_17/0.35)]"
        />
      </div>
    </div>
  )
}

// "Flyover": two narrow film strips of plates in the middle roll past each
// other, one up and one down, three plates showing on each. Taking turns,
// left then right, the middle plate of a strip spins out to its side, grows,
// and its menu card shows name, price, quantity and a WhatsApp order pill.
// Tap any small plate to bring it out. Category tabs (All, Veg, Non-veg,
// Seafood, Drinks, Dessert) narrow both strips to one kind. On phones the strips run sideways and
// only the latest plate is shown, so the section fits one screen.
function MenuFlyover() {
  const [tab, setTab] = useState('all')
  const [state, setState] = useState({ left: 0, right: 0, last: 'left' })
  const strips = stripsFor(tab)

  // A new tab starts both strips from their first plate. With one category
  // both strips carry the same few dishes, so they roll the same way: rolling
  // opposite ways would line the same plates up side by side.
  const choose = (id) => {
    if (id === tab) return
    setTab(id)
    setState({ left: 0, right: 0, last: 'left' })
  }
  const [live, setLive] = useState(false)
  const [holding, setHolding] = useState(false)
  const [inView, setInView] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const frame = requestAnimationFrame(() => setLive(true))
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 })
    if (ref.current) io.observe(ref.current)
    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
    }
  }, [])

  // Every MENU_STEP_MS the other side rolls one plate along: left, right, left...
  useEffect(() => {
    if (!live || holding || !inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => {
      setState((s) => {
        const side = s.last === 'left' ? 'right' : 'left'
        return { ...s, [side]: s[side] + 1, last: side }
      })
    }, MENU_STEP_MS)
    return () => clearTimeout(timer)
  }, [state, live, holding, inView])

  const pick = (side) => (abs) => setState((s) => ({ ...s, [side]: abs, last: side }))

  return (
    <section
      id="menu"
      ref={ref}
      aria-labelledby="menu-title"
      className="flex flex-col justify-center overflow-hidden bg-snow-50 px-5 pb-10 pt-[64px] sm:px-8 lg:min-h-svh lg:pb-12 lg:pt-24"
    >
      <div className="mx-auto w-full max-w-2xl text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-chilli-700">{MENU_INTRO.eyebrow}</p>
        <h2 id="menu-title" className="mt-3 font-playfair text-[clamp(1.6rem,3vw,2.7rem)] font-medium leading-[1.05] tracking-[-0.015em] text-ink-900">
          {MENU_INTRO.title} <em className="font-normal italic text-chilli-500">{MENU_INTRO.highlight}</em>
        </h2>
        <div
          role="group"
          aria-label="Show dishes from"
          className="-mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
        >
          {MENU_TABS.map((item) => {
            const on = item.id === tab
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => choose(item.id)}
                aria-pressed={on}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors duration-300 ${
                  on ? 'border-ink-900 bg-ink-900 text-white' : 'border-snow-200 bg-white text-ink-600 hover:border-ink-400 hover:text-ink-900'
                }`}
              >
                {item.id !== 'all' && (
                  <span className="size-2 rounded-full" style={{ backgroundColor: DISH_TYPES[item.id].color }} />
                )}
                {item.label}
                {item.dishes && <span className={on ? 'text-white/60' : 'text-ink-400'}>{item.dishes.length}</span>}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mn-stage mx-auto mt-5 w-full max-w-[1440px] lg:mt-10">
        <Feature tab={tab} strip={strips[0]} step={state.left} side="left" shown={state.last === 'left'} onHold={setHolding} />
        <Strip key={`l${tab}`} strip={strips[0]} step={state.left} dir={1} onPick={pick('left')} area="mn-sl" />
        <Strip key={`r${tab}`} strip={strips[1]} step={state.right} dir={tab === 'all' ? -1 : 1} onPick={pick('right')} area="mn-sr" />
        <Feature tab={tab} strip={strips[1]} step={state.right} side="right" shown={state.last === 'right'} onHold={setHolding} />
      </div>
    </section>
  )
}

export default MenuFlyover
