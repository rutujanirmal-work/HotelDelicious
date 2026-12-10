// The Indian food mark: a green dot in a square for veg, red for non-veg
function DietMark({ nonVeg, className = '' }) {
  const color = nonVeg ? '#b3261e' : '#1f8a3b'
  return (
    <span
      aria-hidden="true"
      style={{ borderColor: color }}
      className={`grid size-3.5 shrink-0 place-items-center rounded-[2px] border-[1.5px] bg-white ${className}`}
    >
      <span style={{ backgroundColor: color }} className="size-1.5 rounded-full" />
    </span>
  )
}

export default DietMark
