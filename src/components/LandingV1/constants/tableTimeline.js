// Maps scroll progress (0 → 1) through the hero to how far the table has
// turned. Each dish gets an equal slice of scroll: it rests in the spotlight
// for the first part of its slice, then the table turns to the next dish.
// The last slice is a pure rest, so the final dish stays before the page
// moves on.

const REST = 0.4 // share of each slice spent resting

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

// Returns the turn in "dish steps": 0 = first dish in front, 1 = second, …
export function tableTurn(progress, count) {
  const p = Math.min(Math.max(progress, 0), 1)
  const u = p * count
  const index = Math.min(Math.floor(u), count - 1)
  if (index >= count - 1) return count - 1
  const t = (u - index - REST) / (1 - REST)
  return index + (t <= 0 ? 0 : easeInOut(Math.min(t, 1)))
}
