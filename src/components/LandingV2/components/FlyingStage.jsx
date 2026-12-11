import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import { DISHES, INGREDIENT_SIZES, PLATE_SIZES } from '../constants/heroContent'
import { ingredientState, nameState, plateState, START_U } from '../constants/flyTimeline'

const N = DISHES.length
const EVENTS = ['scroll', 'wheel', 'touchstart', 'pointerdown', 'pointermove', 'keydown']

// Starting frame (u = START_U), rendered on the server so the first paint is final.
const plateStart = (i) => plateState(START_U, i)
const nameStart = (i) => nameState(START_U, i)
const ingredientStart = (i, item) => ingredientState(START_U, i, item)

// The giant dish names, the plates rising from below and the ingredients
// flying in from the edges. No animation library: the hero calls `render(u)`
// on every animation frame and it writes transform/opacity straight onto the
// elements (u is the autoplay clock in dish steps, see flyTimeline.js).
// Positions come from the .fly-* CSS in index.css.
function FlyingStage({ ref }) {
  const names = useRef([])
  const plates = useRef([])
  const ingredients = useRef([])

  useImperativeHandle(ref, () => ({
    render(u) {
      const apply = (el, { transform, opacity }) => {
        if (!el) return
        el.style.transform = transform
        el.style.opacity = opacity
        el.style.visibility = opacity > 0.001 ? 'visible' : 'hidden'
      }
      DISHES.forEach((dish, i) => {
        apply(names.current[i], nameState(u, i))
        apply(plates.current[i], plateState(u, i))
        dish.ingredients.forEach((item, k) => apply(ingredients.current[i]?.[k], ingredientState(u, i, item)))
      })
    },
  }))

  // Only the first dish's ingredients ship with the page. Plates and the
  // other ingredients are added one dish at a time, in idle moments, shortly
  // after load, as the autoplay begins.
  const [loaded, setLoaded] = useState(0)
  const [live, setLive] = useState(false)
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb) => window.setTimeout(cb, 120))
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout
    let handle = 0
    let started = false
    const next = () =>
      setLoaded((n) => {
        if (n + 1 < N) handle = idle(next, { timeout: 700 })
        return Math.min(n + 1, N)
      })
    const start = () => {
      if (started) return
      started = true
      EVENTS.forEach((e) => window.removeEventListener(e, start))
      setLive(true)
      handle = idle(next, { timeout: 700 })
    }
    EVENTS.forEach((e) => window.addEventListener(e, start, { passive: true, once: true }))
    const timer = window.setTimeout(start, 600)
    return () => {
      window.clearTimeout(timer)
      cancelIdle(handle)
      EVENTS.forEach((e) => window.removeEventListener(e, start))
    }
  }, [])

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${live ? 'fly-live' : ''}`}>
      <div className="fly-glow" />

      {DISHES.map((dish, i) => (
        <p key={dish.id} ref={(el) => (names.current[i] = el)} className="fly-name" style={styleOf(nameStart(i))}>
          {dish.highlight}
        </p>
      ))}

      {DISHES.map((dish, i) => (
        <div key={dish.id} ref={(el) => (plates.current[i] = el)} className="fly-item fly-plate" style={styleOf(plateStart(i))}>
          {i < loaded && (
            <img src={dish.src} srcSet={dish.srcSet} sizes={PLATE_SIZES} alt="" width="720" height="627" decoding="async" />
          )}
        </div>
      ))}

      {DISHES.map((dish, i) =>
        dish.ingredients.map((item, k) => (
          <div
            key={`${dish.id}-${item.id}`}
            ref={(el) => {
              ingredients.current[i] ??= []
              ingredients.current[i][k] = el
            }}
            className="fly-item fly-ingredient"
            style={{ '--size': item.size, '--bob': `${item.bob}s`, ...styleOf(ingredientStart(i, item)) }}
          >
            {(i === 0 || i <= loaded) && (
              <img
                className="fly-bob"
                src={item.src}
                srcSet={item.srcSet}
                sizes={INGREDIENT_SIZES}
                alt=""
                width="420"
                height="420"
                decoding="async"
                fetchPriority={i === 0 ? 'high' : 'low'}
              />
            )}
          </div>
        )),
      )}
    </div>
  )
}

const styleOf = ({ transform, opacity }) => ({ transform, opacity, visibility: opacity > 0.001 ? 'visible' : 'hidden' })

export default FlyingStage
