import { useEffect, useState } from 'react'
import { m, useMotionValue, useTransform } from 'motion/react'
import { DISH_SIZES, DISHES, TABLE_IMAGE } from '../constants/heroContent'

const STEP = 360 / DISHES.length

// The round table and its dishes. The whole disc turns as one piece, so the
// dishes ride on the table like a lazy susan. `turn` is a motion value in
// dish steps (0 = first dish in the spotlight). Sizes and positions come
// from the .turning-* CSS in index.css, so this renders the same on the
// server and paints before JavaScript loads.
function TurningTable({ turn }) {
  // A short "settle" turn when the page opens. The table and the first dish
  // are visible from the first frame; only their angle animates.
  const intro = useMotionValue(-24)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      intro.set(0)
      return
    }
    // Small hand-rolled tween (ease-out quint), so the full animate() engine
    // stays out of the bundle.
    const from = intro.get()
    const start = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      const t = Math.min((now - start) / 1800, 1)
      intro.set(from * (1 - t) ** 5)
      if (t < 1) frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [intro])

  const rotate = useTransform(() => turn.get() * STEP + intro.get())

  // Only the first dish ships with the page. The other five are added one at
  // a time, in idle moments, as soon as the visitor starts to scroll or touch
  // the page (or after a few seconds), so they never compete with the first
  // paint. They are off-screen until the table turns anyway.
  const [shown, setShown] = useState(1)
  const [steaming, setSteaming] = useState(false)
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb) => window.setTimeout(cb, 120))
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout
    const EVENTS = ['scroll', 'wheel', 'touchstart', 'pointerdown', 'pointermove', 'keydown']
    let handle = 0
    let started = false
    let steamTimer = 0

    const addNext = () => {
      setShown((n) => {
        if (n + 1 < DISHES.length) handle = idle(addNext, { timeout: 600 })
        return Math.min(n + 1, DISHES.length)
      })
    }
    const start = () => {
      if (started) return
      started = true
      EVENTS.forEach((e) => window.removeEventListener(e, start))
      handle = idle(addNext, { timeout: 600 })
    }
    // The steam is a never-ending animation, so it only starts once someone
    // is actually looking at the page (it costs nothing before that).
    const startSteam = () => {
      EVENTS.forEach((e) => window.removeEventListener(e, startSteam))
      steamTimer = window.setTimeout(() => setSteaming(true), 400)
    }

    EVENTS.forEach((e) => {
      window.addEventListener(e, start, { passive: true, once: true })
      window.addEventListener(e, startSteam, { passive: true, once: true })
    })
    const timer = window.setTimeout(start, 3500)
    return () => {
      window.clearTimeout(timer)
      window.clearTimeout(steamTimer)
      EVENTS.forEach((e) => window.removeEventListener(e, startSteam))
      cancelIdle(handle)
      EVENTS.forEach((e) => window.removeEventListener(e, start))
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <m.div className="turning-disc will-change-transform" style={{ rotate }}>
        <img
          src={TABLE_IMAGE.src}
          srcSet={TABLE_IMAGE.srcSet}
          sizes={TABLE_IMAGE.sizes}
          alt=""
          width="1600"
          height="1600"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 size-full select-none"
        />

        {DISHES.slice(0, shown).map((item, i) => (
          <img
            key={item.id}
            src={item.src}
            srcSet={item.srcSet}
            sizes={DISH_SIZES}
            alt=""
            width="760"
            height="760"
            fetchPriority={i === 0 ? 'high' : 'low'}
            decoding="async"
            className="turning-dish select-none"
            style={{ '--slot': `${i * STEP}deg` }}
          />
        ))}
      </m.div>

      {/* Warm brass light pooled on the dish in the spotlight */}
      <div className="turning-glow absolute inset-0" />
      {/* Everything away from the spotlight falls into shadow */}
      <div className="turning-shade absolute inset-0" />

      {/* Steam rising from the dish in front */}
      {steaming && (
        <div className="turning-steam steam">
          <span />
          <span />
          <span />
        </div>
      )}
    </div>
  )
}

export default TurningTable
