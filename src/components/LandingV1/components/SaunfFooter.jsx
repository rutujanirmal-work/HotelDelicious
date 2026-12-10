import "@fontsource-variable/caveat/wght.css";
import { useRef, useState } from "react";
import { m, useInView, useReducedMotion } from "motion/react";
import {
  MailIcon,
  PhoneIcon,
  PinIcon,
  WhatsAppIcon,
} from "../../common/components/Icons";
import {
  BUILT_BY,
  SECTION_IDS,
  SITE,
  whatsappLink,
} from "../../common/constants/siteInfo";
import { FOOTER } from "../constants/contactContent";
import bowl400 from "../../../assets/landing-v1/footer/mukhwas-400.webp";
import bowl720 from "../../../assets/landing-v1/footer/mukhwas-720.webp";

const EASE = [0.22, 1, 0.36, 1];
const YEAR = new Date().getFullYear();

const LINKS = [
  { label: "Menu", href: `#${SECTION_IDS.menu}` },
  { label: "Occasions", href: `#${SECTION_IDS.occasions}` },
  { label: "Banquets", href: `#${SECTION_IDS.banquets}` },
  { label: "Reviews", href: `#${SECTION_IDS.reviews}` },
  { label: "Contact", href: `#${SECTION_IDS.contact}` },
];

const ACTIONS = [
  { label: FOOTER.call, href: SITE.phoneHref, Icon: PhoneIcon, primary: true },
  { label: "WhatsApp", href: whatsappLink(), Icon: WhatsAppIcon, external: true },
  { label: FOOTER.mail, href: `mailto:${SITE.email}`, Icon: MailIcon },
  { label: FOOTER.directions, href: SITE.mapHref, Icon: PinIcon, external: true },
];

const C = 200; // centre of the 400×400 overlay the pinch is drawn in

function random(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const SAUNF = ["#a3a45c", "#8c9149", "#b8b26e", "#7b8040", "#c1b878"];
const COATED = ["#f29bb5", "#f6d968", "#ffffff", "#9fdc93", "#f4a96a", "#c9a3e8"];

// Seeds thrown out by "Take a pinch"
const BURST = (() => {
  const r = random(5);
  return Array.from({ length: 12 }, (_, i) => {
    const a = -Math.PI / 2 + (r() - 0.5) * 2.2;
    const d = 90 + r() * 120;
    return {
      i,
      dx: Math.cos(a) * d,
      dy: Math.sin(a) * d,
      rot: r() * 360,
      kind: i % 3 === 0 ? "coated" : "saunf",
      color: i % 3 === 0 ? COATED[i % COATED.length] : SAUNF[i % SAUNF.length],
    };
  });
})();

function Seed({ kind, color }) {
  if (kind === "mishri")
    return (
      <rect
        x="-4.5"
        y="-4.5"
        width="9"
        height="9"
        rx="1.6"
        fill="#fbf8f1"
        stroke="#d6cfbf"
        strokeWidth="0.7"
      />
    );
  if (kind === "coated")
    return (
      <>
        <ellipse rx="5.6" ry="3" fill={color} stroke="rgb(0 0 0 / 0.15)" strokeWidth="0.5" />
        <ellipse cx="-1.5" cy="-1" rx="2" ry="0.9" fill="#fff" opacity="0.55" />
      </>
    );
  return (
    <>
      <ellipse rx="7" ry="2.5" fill={color} stroke="rgb(40 40 10 / 0.35)" strokeWidth="0.5" />
      <line x1="-5.5" x2="5.5" stroke="rgb(60 60 20 / 0.45)" strokeWidth="0.6" />
    </>
  );
}


// The photo of the bowl, and the seeds a "pinch" throws out of it
function Bowl({ reduce, pinch }) {
  return (
    <>
      <img
        src={bowl400}
        srcSet={`${bowl400} 400w, ${bowl720} 720w`}
        sizes="(min-width: 1024px) 27rem, 80vw"
        width="720"
        height="720"
        alt={FOOTER.bowlAlt}
        loading="lazy"
        decoding="async"
        draggable="false"
        className="block size-full select-none drop-shadow-[0_30px_40px_rgb(0_0_0/0.65)]"
      />
      {pinch > 0 && !reduce && (
        <svg
          key={pinch}
          viewBox="0 0 400 400"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full overflow-visible"
        >
          {BURST.map((s) => (
            <m.g
              key={s.i}
              initial={{ x: C, y: C - 20, opacity: 1, rotate: 0, scale: 1.5 }}
              animate={{
                x: [C, C + s.dx * 0.6, C + s.dx],
                y: [C - 20, C - 20 + s.dy, C - 20 + s.dy * 0.4],
                opacity: [1, 1, 0],
                rotate: s.rot,
              }}
              transition={{ duration: 1.1, ease: "easeOut" }}
            >
              <Seed kind={s.kind} color={s.color} />
            </m.g>
          ))}
        </svg>
      )}
    </>
  );
}

function SaunfFooter() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduce = useReducedMotion();
  const [pinch, setPinch] = useState(0);
  const shown = inView || reduce;

  return (
    <footer ref={ref} className="relative overflow-hidden bg-night-900 text-cream-50">
      {/* A warm lamp over the table */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-1/2 size-[48rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(232_196_126/0.14),transparent)] max-lg:left-1/2 max-lg:right-auto max-lg:top-[62%] max-lg:size-[34rem] max-lg:-translate-x-1/2"
      />

      <div className="relative mx-auto grid grid-cols-[minmax(0,1fr)] items-center gap-12 px-4 pb-14 pt-20 sm:px-6 lg:w-[80%] lg:max-w-[1400px] lg:grid-cols-12 lg:px-0 lg:py-20">
        {/* Words */}
        <div className="lg:col-span-6">
          <p className="text-[0.7rem] font-medium uppercase tracking-label text-brass-500">
            {FOOTER.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02]">
            {FOOTER.title}
            <br />
            <em className="italic text-brass-300">{FOOTER.highlight}</em>
          </h2>
          <p className="mt-5 max-w-md text-cream-300">{FOOTER.line}</p>

          <ul className="mt-8 flex flex-wrap gap-3">
            {ACTIONS.map(({ label, href, Icon, external, primary }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition ${
                    primary
                      ? "bg-brass-500 text-night-950 hover:bg-brass-300"
                      : "border border-cream-50/20 text-cream-50 hover:border-brass-300 hover:text-brass-100"
                  }`}
                >
                  <Icon className="size-4" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-cream-500">
            {SITE.phone} · {SITE.email}
          </p>
        </div>

        {/* The katori and the thank-you note */}
        <div className="relative mx-auto w-[min(80vw,25rem)] lg:col-span-6 lg:w-[min(100%,27rem)]">
          {/* Note tucked under the bowl */}
          <m.div
            initial={reduce ? false : { opacity: 0, x: -60, rotate: 0 }}
            animate={shown ? { opacity: 1, x: 0, rotate: 6 } : { opacity: 0, x: -60, rotate: 0 }}
            transition={{ duration: 0.9, delay: 1.1, ease: EASE }}
            className="absolute -bottom-10 -right-[4%] z-10 w-[56%] rounded-[3px] bg-[#f7efdf] px-5 pb-4 pt-5 text-[#4a2a24] shadow-[0_18px_40px_-12px_rgb(0_0_0/0.8)] sm:-right-[12%]"
          >
            <p className="font-hand text-[1.45rem] leading-tight">{FOOTER.note}</p>
            <p className="mt-1 font-hand text-[1.2rem] leading-tight text-wine-600">
              {FOOTER.noteAgain} ♥
            </p>
            <p className="mt-2 text-right font-hand text-base text-[#7a5a4e]">{FOOTER.noteSign}</p>
          </m.div>

          <m.button
            type="button"
            onClick={() => setPinch((p) => p + 1)}
            aria-label={FOOTER.take}
            initial={reduce ? false : { opacity: 0, scale: 0.85, rotate: -25 }}
            animate={shown ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.85, rotate: -25 }}
            whileHover={reduce ? undefined : { rotate: -3, scale: 1.02 }}
            whileTap={reduce ? undefined : { scale: 0.97 }}
            transition={{ duration: 1.2, ease: EASE }}
            className="relative block aspect-square w-full cursor-pointer rounded-full focus-visible:outline-offset-8"
          >
            <Bowl reduce={reduce} pinch={pinch} />
          </m.button>

          <button
            type="button"
            onClick={() => setPinch((p) => p + 1)}
            className="absolute -bottom-8 left-0 z-10 rounded-full border border-brass-500/40 bg-night-900/80 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-brass-300 backdrop-blur transition hover:border-brass-300 hover:text-brass-100"
          >
            {FOOTER.take} ✦
          </button>
        </div>
      </div>

      {/* Fine print */}
      <div className="relative border-t border-brass-500/20 bg-night-950/70">
        <div className="mx-auto flex flex-col items-center justify-between gap-4 px-4 py-5 text-xs text-cream-500 sm:px-6 lg:w-[80%] lg:max-w-[1400px] lg:px-0 xl:flex-row">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1 uppercase tracking-[0.2em]">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-cream-300 transition hover:text-brass-100">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-center">
            {FOOTER.rights(YEAR)} {FOOTER.builtBy}{" "}
            <a
              href={BUILT_BY.href}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-brass-300 hover:text-brass-100"
            >
              {BUILT_BY.name}
            </a>
          </p>
          <a
            href="#top"
            className="group flex items-center gap-2 whitespace-nowrap uppercase tracking-[0.22em] text-cream-300 transition hover:text-brass-100"
          >
            {FOOTER.top}
            <span className="grid size-7 place-items-center rounded-full border border-brass-500/50 transition group-hover:-translate-y-0.5 group-hover:border-brass-300">
              ↑
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default SaunfFooter;
