import { DISHES, HERO } from '../constants/heroContent'

// The dish in the middle of the screen: what it is, and what it is made
// from (the same ingredients that just flew into the plate). Swaps with a
// short CSS fade; keyed by dish so the fade replays.
function DishCard({ active }) {
  const dish = DISHES[active]

  return (
    <div aria-live="polite" className="w-full">
      <article key={dish.id} className="dish-swap">
        <h2 className="font-fraunces text-[1.35rem] font-medium leading-tight tracking-tight text-char-900 sm:text-[1.7rem]">
          <span className="mr-2 align-middle text-[0.6rem] font-bold uppercase tracking-[0.22em] text-leaf-700 sm:text-[0.68rem]">
            {dish.tag} ·
          </span>
          {dish.name} <em className="font-normal italic text-saffron-700">{dish.highlight}</em>
        </h2>

        <p className="mx-auto mt-1.5 hidden max-w-xl text-[0.95rem] leading-relaxed text-char-600 md:block short:hidden">{dish.line}</p>

        <ul className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5" aria-label={HERO.madeWith}>
          <li className="mr-0.5 hidden text-[0.62rem] font-bold uppercase tracking-[0.18em] text-char-600 sm:block">{HERO.madeWith}</li>
          {dish.ingredients.map((item) => (
            <li key={item.id} className="rounded-full border border-paper-200 bg-paper-100 px-2.5 py-1 text-[0.7rem] font-semibold text-char-600 sm:text-xs">
              {item.label}
            </li>
          ))}
        </ul>
      </article>
    </div>
  )
}

export default DishCard
