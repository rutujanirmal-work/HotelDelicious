import { useEffect, useRef, useState } from 'react'
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from '../../common/components/Icons'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import {
  VISIT_ADDRESS,
  VISIT_HOURS,
  VISIT_HOURS_NOTE,
  VISIT_INTRO,
  VISIT_MAP,
  VISIT_NEARBY,
  VISIT_PARKING,
} from '../constants/visitContent'

const DRIVE_MS = 4200
// The car's way, in the 640 × 440 drawing: in from the highway along the
// bottom road, up Main Road, then right to the restaurant.
const ROUTE = 'M40 360 H186 Q200 360 200 346 V164 Q200 150 214 150 H384'
const PIN = { x: 404, y: 150 }
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

// "Open now · closes 11:30 pm" from the hours and the visitor's clock.
const fmt = (m) => {
  const h = Math.floor(m / 60) % 24
  const min = m % 60
  return `${h % 12 || 12}${min ? `:${String(min).padStart(2, '0')}` : ''} ${h < 12 ? 'am' : 'pm'}`
}
function openStatus(now = new Date()) {
  const m = now.getHours() * 60 + now.getMinutes()
  const open = VISIT_HOURS.find((h) => m >= h.from && m < h.to)
  if (open) return { open: true, text: `Open now · closes ${fmt(open.to)}` }
  const next = VISIT_HOURS.find((h) => m < h.from) ?? VISIT_HOURS[0]
  return { open: false, text: `Closed now · opens ${fmt(next.from)}${m >= VISIT_HOURS.at(-1).to ? ' tomorrow' : ''}` }
}

// The little map: blocks, a river, a park, the roads and three landmarks.
function CityMap() {
  return (
    <>
      <rect width="640" height="440" rx="28" className="vr-ground" />
      {/* Blocks between the roads */}
      {[
        [30, 24, 150, 106],
        [222, 24, 228, 106],
        [492, 24, 122, 40],
        [30, 172, 150, 60],
        [492, 172, 122, 70],
        [30, 300, 150, 40],
        [222, 300, 228, 40],
        [492, 300, 122, 40],
        [30, 382, 150, 36],
        [222, 382, 228, 36],
      ].map(([x, y, w, h]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="10" className="vr-block" />
      ))}
      <rect x="238" y="176" width="196" height="64" rx="14" className="vr-park" />
      {[262, 300, 344, 392, 414].map((x, i) => (
        <circle key={x} cx={x} cy={i % 2 ? 196 : 222} r="8" className="vr-tree" />
      ))}
      <path d="M0 262 C120 246 150 292 300 274 S 520 296 640 270" className="vr-river" />
      {/* Roads: a grey edge under a white top */}
      <g className="vr-road-edge">
        <path d="M14 360 H626 M14 150 H626 M200 14 V426 M470 14 V426" />
      </g>
      <g className="vr-road">
        <path d="M14 360 H626 M14 150 H626 M200 14 V426 M470 14 V426" />
      </g>
      <text x="206" y="108" className="vr-road-name" transform="rotate(-90 206 108)">
        {VISIT_MAP.road}
      </text>
      <text x="336" y="214" className="vr-label vr-label-park">
        {VISIT_MAP.park}
      </text>
      <text x="80" y="268" className="vr-label vr-label-river">
        {VISIT_MAP.river}
      </text>

      {/* The highway sign where the car comes in */}
      <g>
        <path d="M60 336 V350" className="vr-post" />
        <rect x="30" y="302" width="104" height="34" rx="5" className="vr-sign" />
        <text x="82" y="324" className="vr-sign-text">
          {VISIT_MAP.highway} →
        </text>
      </g>
      {/* Tech park */}
      <g>
        <rect x="486" y="372" width="56" height="30" rx="6" className="vr-building" />
        <path d="M494 380h40M494 387h40M494 394h40" className="vr-glass" />
        <text x="514" y="418" className="vr-label">
          {VISIT_MAP.tech}
        </text>
      </g>
      {/* City mall */}
      <g>
        <rect x="560" y="76" width="54" height="56" rx="8" className="vr-building" />
        <path d="M570 92h34M570 104h34M570 116h34" className="vr-rails" />
        <text x="587" y="68" className="vr-label">
          {VISIT_MAP.mall}
        </text>
      </g>
    </>
  )
}

// A black sedan seen from above, facing right, centred on (0, 0).
function Car() {
  return (
    <g transform="scale(0.85)">
      <ellipse cx="0" cy="3" rx="23" ry="12" className="vr-car-shadow" />
      <rect x="-21" y="-9" width="42" height="18" rx="7" className="vr-car-body" />
      <rect x="3" y="-7" width="8" height="14" rx="2.5" className="vr-car-glass" />
      <rect x="-15" y="-6.5" width="5.5" height="13" rx="2" className="vr-car-glass" />
      <rect x="-9" y="-7" width="12" height="14" rx="3" className="vr-car-roof" />
      <rect x="5" y="-11" width="3.5" height="2.5" rx="1" className="vr-car-body" />
      <rect x="5" y="8.5" width="3.5" height="2.5" rx="1" className="vr-car-body" />
      <rect x="18.5" y="-7.5" width="2.5" height="4" rx="1" className="vr-car-head" />
      <rect x="18.5" y="3.5" width="2.5" height="4" rx="1" className="vr-car-head" />
      <rect x="-21.5" y="-7.5" width="2" height="4" rx="1" className="vr-car-tail" />
      <rect x="-21.5" y="3.5" width="2" height="4" rx="1" className="vr-car-tail" />
      <path d="M-8 -8.2 H9" className="vr-car-shine" />
    </g>
  )
}

// "Visit us": on a little drawn map of the area a black car drives in from
// the highway to the restaurant each time the section comes into
// view (the map, not the whole section), leaving a dotted trail; the pin bounces when it arrives. Beside it,
// the address, a live "Open now" status, hours, how far the landmarks are,
// parking and how to reach us.
function VisitRoute() {
  const mapRef = useRef(null)
  const routeRef = useRef(null)
  const carRef = useRef(null)
  const trailRef = useRef(null)
  const [arrived, setArrived] = useState(false)
  const [status, setStatus] = useState(null) // set on the visitor's clock, after load

  useEffect(() => {
    const update = () => setStatus(openStatus())
    const first = setTimeout(update, 0)
    const every = setInterval(update, 60_000)
    return () => {
      clearTimeout(first)
      clearInterval(every)
    }
  }, [])

  useEffect(() => {
    const route = routeRef.current
    const length = route.getTotalLength()
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let played = false

    const place = (p) => {
      const at = length * p
      const a = route.getPointAtLength(Math.max(0, at - 1))
      const b = route.getPointAtLength(Math.min(length, at + 1))
      const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI
      const here = route.getPointAtLength(at)
      carRef.current.setAttribute('transform', `translate(${here.x.toFixed(1)} ${here.y.toFixed(1)}) rotate(${angle.toFixed(1)})`)
      trailRef.current.style.strokeDashoffset = String(length * (1 - p))
    }
    trailRef.current.style.strokeDasharray = String(length)
    place(0)

    const drive = () => {
      if (reduced) {
        place(1)
        setArrived(true)
        return
      }
      const start = performance.now()
      const tick = (now) => {
        const t = Math.min(1, (now - start) / DRIVE_MS)
        place(ease(t))
        if (t < 1) frame = requestAnimationFrame(tick)
        else setArrived(true)
      }
      frame = requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= 0.6 && !played) {
          played = true
          drive()
        } else if (!e.isIntersecting && played) {
          // Back to the highway, to drive in again next time.
          played = false
          cancelAnimationFrame(frame)
          place(0)
          setArrived(false)
        }
      },
      { threshold: [0, 0.6] },
    )
    io.observe(mapRef.current) // the map itself: on phones it sits below the details
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section
      id={SECTION_IDS.contact}
      aria-labelledby="visit-title"
      className="flex items-center justify-center bg-white px-5 pb-12 pt-[72px] sm:px-8 lg:min-h-svh lg:pb-10 lg:pt-[88px]"
    >
      <div className="vr-layout w-full">
        {/* The map */}
        <div ref={mapRef} className="vr-map">
          <svg viewBox="0 0 640 440" role="img" aria-label={`Map: ${SITE.name} is on ${VISIT_MAP.road}, near ${VISIT_MAP.mall}`}>
            <CityMap />
            <path ref={routeRef} d={ROUTE} className="vr-route-ghost" />
            <mask id="vr-trail-mask">
              <path ref={trailRef} d={ROUTE} className="vr-trail-mask" />
            </mask>
            <path d={ROUTE} className="vr-trail" mask="url(#vr-trail-mask)" />

            {/* The restaurant */}
            <g className={`vr-pin ${arrived ? 'is-here' : ''}`}>
              <ellipse cx={PIN.x} cy={PIN.y + 2} rx="9" ry="4" className="vr-pin-shadow" />
              <g className="vr-pin-body">
                <path d={`M${PIN.x} ${PIN.y} c-4-9-15-17-15-28a15 15 0 0 1 30 0c0 11-11 19-15 28z`} className="vr-pin-drop" />
                <circle cx={PIN.x} cy={PIN.y - 28} r="6" className="vr-pin-dot" />
              </g>
              <g className="vr-pin-label">
                <rect x={PIN.x - 58} y={PIN.y - 82} width="116" height="28" rx="14" />
                <text x={PIN.x} y={PIN.y - 63}>
                  {SITE.name}
                </text>
              </g>
            </g>

            <g ref={carRef} className="vr-car">
              <Car />
            </g>

            <g className={`vr-arrived ${arrived ? 'is-on' : ''}`}>
              <rect x={PIN.x - 58} y={PIN.y + 14} width="116" height="30" rx="15" />
              <text x={PIN.x} y={PIN.y + 34}>
                {VISIT_INTRO.arrived}
              </text>
            </g>
          </svg>
        </div>

        {/* How to reach us */}
        <div className="vr-info">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-chilli-700">{VISIT_INTRO.eyebrow}</p>
          <h2
            id="visit-title"
            className="mt-2 font-playfair text-[clamp(1.55rem,2.6vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.015em] text-ink-900 lg:mt-3"
          >
            {VISIT_INTRO.title} <em className="block font-normal italic text-chilli-500">{VISIT_INTRO.highlight}</em>
          </h2>

          <p className={`vr-status ${status ? (status.open ? 'is-open' : 'is-closed') : ''}`} aria-live="polite">
            <span aria-hidden="true" />
            {status ? status.text : VISIT_HOURS_NOTE}
          </p>

          <ul className="vr-facts">
            <li>
              <span className="vr-icon" aria-hidden="true">
                <PinIcon className="size-[18px]" />
              </span>
              <span>
                <span className="block font-semibold text-ink-900">{VISIT_ADDRESS.title}</span>
                {VISIT_ADDRESS.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </span>
            </li>
            <li>
              <span className="vr-icon" aria-hidden="true">
                <ClockIcon className="size-[18px]" />
              </span>
              <span>
                {VISIT_HOURS.map((h) => (
                  <span key={h.label} className="block">
                    <span className="font-semibold text-ink-900">{h.label}</span> {h.text}
                  </span>
                ))}
                <span className="block">{VISIT_HOURS_NOTE}</span>
              </span>
            </li>
          </ul>

          <ul className="vr-nearby">
            {VISIT_NEARBY.map((n) => (
              <li key={n.from}>
                <strong>{n.time}</strong> from {n.from}
              </li>
            ))}
            <li>{VISIT_PARKING}</li>
          </ul>

          <div className="mt-5 flex flex-wrap justify-center gap-2.5 lg:mt-6 lg:justify-start">
            <a
              href={SITE.mapHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-3 whitespace-nowrap rounded-full bg-ink-900 pl-1.5 pr-6 text-sm font-semibold text-white transition-colors hover:bg-ink-600"
            >
              <span className="grid size-9 place-items-center rounded-full bg-chilli-500">
                <PinIcon className="size-[18px]" />
              </span>
              {VISIT_INTRO.directions}
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-3 whitespace-nowrap rounded-full bg-snow-100 pl-1.5 pr-6 text-sm font-semibold text-ink-900 transition-colors hover:bg-snow-200"
            >
              <span className="grid size-9 place-items-center rounded-full bg-whatsapp text-white">
                <WhatsAppIcon className="size-5" />
              </span>
              {VISIT_INTRO.whatsapp}
            </a>
          </div>

          <p className="vr-contact">
            <a href={SITE.phoneHref}>
              <PhoneIcon className="size-4" />
              {SITE.phone}
            </a>
            <a href={`mailto:${SITE.email}`}>
              <MailIcon className="size-4" />
              {SITE.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

export default VisitRoute
