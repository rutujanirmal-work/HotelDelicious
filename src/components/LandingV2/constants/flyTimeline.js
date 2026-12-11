// Choreography of the V2 hero, as pure functions of `u`: the autoplay clock
// in dish steps, looping (0 = first dish's ingredients floating, 1 = second dish's
// ingredients floating, ...). For dish i, `s = u - i` runs through:
//   -0.45 → 0     its ingredients fly in from the four edges of the screen
//    0    → 0.1   they float around the centre
//    0.1  → 0.46  they are pulled into the centre, spinning and shrinking
//    0.22 → 0.52  the plated dish rises from below the screen to meet them
//    0.52 → 0.86  the dish rests in the middle, its name huge behind it
//    0.86 → 1.12  the dish carries on upward and leaves through the top,
//                 while the next ingredients are already flying in
// Each function returns a CSS transform string and an opacity. Distances use
// two CSS units: var(--plate) (plate widths) near the centre, and the
// half-screen (--half-x / --half-y) for the off-screen starting points, so
// the same numbers work on every screen.

const clamp = (v, lo = 0, hi = 1) => Math.min(Math.max(v, lo), hi)
const range = (v, a, b) => clamp((v - a) / (b - a))
const easeOut = (t) => 1 - (1 - t) ** 3
const easeIn = (t) => t * t * t
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
const backOut = (t) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2 // lands with a small bounce
const lerp = (a, b, t) => a + (b - a) * t
const f = (n, d = 4) => n.toFixed(d)

// Autoplay: one dish takes STEP_MS, then the show loops back to the first.
export const STEP_MS = 4600
// The clock starts just after the last plate (looping round) has left.
export const START_U = 0.13
const N_DISHES = 5

// Where dish i is in its own cycle, given the looping clock u in [0, N):
// wrapped so a dish can arrive (s < 0) just before the loop comes round.
const local = (u, index) => {
  const s = (((u - index + 0.5) % N_DISHES) + N_DISHES) % N_DISHES - 0.5
  return index + s
}

// Which dish's name and story are on screen: a dish takes over as its
// ingredients arrive, just as the previous plate starts to leave.
export const activeDish = (u) => Math.floor(u + 0.1) % N_DISHES

export function ingredientState(u, index, item) {
  const s = local(u, index) - index
  const arrive = easeOut(range(s, -0.45, 0))
  const pull = easeIn(range(s, 0.14, 0.46))

  // Off-screen start (half-screens) → resting spot (plate widths) → centre
  const edgeX = item.fromX * (1 - arrive) * (1 - pull)
  const edgeY = item.fromY * (1 - arrive) * (1 - pull)
  const restX = item.x * arrive * (1 - pull)
  const restY = item.y * arrive * (1 - pull)
  const rotate = lerp(item.turn + item.spin, item.turn, arrive) + pull * 200
  const scale = lerp(1.15, 1, arrive) * lerp(1, 0.25, pull)
  const opacity = 1 - range(s, 0.34, 0.46)

  return {
    transform: `translate3d(calc(${f(edgeX)} * var(--half-x) + ${f(restX)} * var(--plate) * var(--spread)), calc(${f(edgeY)} * var(--half-y) + ${f(restY)} * var(--plate) * var(--spread)), 0) rotate(${f(rotate, 2)}deg) scale(${f(scale)})`,
    opacity: s < -0.45 ? 0 : opacity,
  }
}

export function plateState(u, index) {
  const s = local(u, index) - index
  const rise = backOut(range(s, 0.22, 0.52))
  const leave = easeInOut(range(s, 0.86, 1.12))

  // 1 = just below the screen (half a screen plus a plate below the centre)
  const below = 1 - rise
  const rotate = below * 30 - leave * 24
  const scale = lerp(0.86, 1, rise) * lerp(1, 0.9, leave)

  return {
    transform: `translate3d(0, calc(${f(below - leave)} * (var(--half-y) + var(--plate))), 0) rotate(${f(rotate, 2)}deg) scale(${f(scale)})`,
    opacity: s < 0.2 || s >= 1.12 ? 0 : 1,
  }
}

// The dish's name, huge and faint behind the plate: rises in with the plate
// and drifts up and fades as it leaves.
export function nameState(u, index) {
  const s = local(u, index) - index
  const inP = easeOut(range(s, 0.3, 0.56))
  const outP = easeIn(range(s, 0.84, 1.04))
  return {
    transform: `translate3d(0, ${f((1 - inP) * 30 - outP * 30, 2)}%, 0)`,
    opacity: Math.min(inP, 1 - outP),
  }
}
