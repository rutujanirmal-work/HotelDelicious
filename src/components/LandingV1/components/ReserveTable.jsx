import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useInView, useReducedMotion } from "motion/react";
import {
  MailIcon,
  PhoneIcon,
  PinIcon,
  WhatsAppIcon,
} from "../../common/components/Icons";
import {
  SECTION_IDS,
  SITE,
  whatsappLink,
} from "../../common/constants/siteInfo";
import {
  CARD,
  CONTACT_INTRO,
  DESK,
  emailHref,
  HOURS,
  RESERVED,
  TABLE_SIZES,
  whatsappMessage,
  YOUR_TABLE,
} from "../constants/contactContent";
import SaunfFooter from "./SaunfFooter";

const EASE = [0.22, 1, 0.36, 1];
const FLASH_MS = 3000; // each reserved table during the tour
const YOURS = RESERVED.length; // index of the visitor's table in the sequence
const ZOOM = 1.75;
const CARD_CENTER = {
  x: YOUR_TABLE.card.left + YOUR_TABLE.card.width / 2,
  y: YOUR_TABLE.card.top + YOUR_TABLE.card.height / 2,
};


// "23:30" → "11:30 pm"
const clock = (hhmm) => {
  const [h, min] = hhmm.split(":").map(Number);
  return `${((h + 11) % 12) + 1}${min ? `:${String(min).padStart(2, "0")}` : ""} ${h < 12 ? "am" : "pm"}`;
};
// "2026-12-19" → "Sat, 19 Dec"
const day = (iso) => {
  const [y, mo, d] = iso.split("-").map(Number);
  return new Date(y, mo - 1, d).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
};

// Whether the restaurant is open right now. Computed after load only: the
// page is prerendered, so the server must not guess the time.
function useOpenNow() {
  const [state, setState] = useState(null);
  useEffect(() => {
    const update = () => {
      const now = new Date();
      const { open, close } = HOURS[now.getDay()];
      const minutes = now.getHours() * 60 + now.getMinutes();
      const toMin = (t) => t.split(":").reduce((h, mm) => h * 60 + Number(mm));
      setState({
        open: minutes >= toMin(open) && minutes < toMin(close),
        opens: clock(open),
        closes: clock(close),
      });
    };
    update();
    const t = setInterval(update, 60_000);
    return () => clearInterval(t);
  }, []);
  return state;
}

// V1 section 7, the call to action. The tables other guests reserved today
// flash by, then the camera lands on a table whose card is blank. Whatever
// the visitor types in the form is written on that card as they type; they
// send it by email or WhatsApp (or just call) and a gold seal stamps it.
function ReserveTable() {
  const stage = useRef(null);
  const inView = useInView(stage, { amount: 0.45 });
  const reduce = useReducedMotion();
  const openNow = useOpenNow();

  const [shown, setShown] = useState(reduce ? YOURS : 0); // which photo is up
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    occasion: DESK.occasions[0],
    guests: "4",
    date: "",
    time: "20:00",
  });
  const [sent, setSent] = useState(null); // 'email' | 'whatsapp' once sent
  const set = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value });
    setSent(null);
  };

  // While someone is filling the form, the photo holds on their table
  const [filling, setFilling] = useState(false);

  // While the photo is on screen it moves on every few seconds: the reserved
  // tables, then the visitor's own, then round again
  useEffect(() => {
    if (!inView || reduce || filling || sent) return;
    const t = setTimeout(
      () => setShown((s) => (s + 1) % (YOURS + 1)),
      FLASH_MS,
    );
    return () => clearTimeout(t);
  }, [inView, reduce, filling, sent, shown]);

  const replay = () => setShown(0);
  // Starting to fill the form skips straight to the visitor's table
  const focusForm = () => {
    setShown(YOURS);
    setFilling(true);
  };
  // Leaving the form lets the photos move on again
  const blurForm = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setFilling(false);
  };

  const submit = (e) => {
    e.preventDefault();
    const via = e.nativeEvent.submitter?.value ?? "email";
    setShown(YOURS);
    if (via === "email") window.location.href = emailHref(form);
    else window.open(whatsappLink(whatsappMessage(form)), "_blank", "noopener");
    setSent(via);
  };

  const reserved = RESERVED[shown];

  return (
    <section
      id={SECTION_IDS.contact}
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-night-950 text-cream-50"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[2%] top-[12%] size-[44rem] rounded-full bg-[radial-gradient(circle,rgb(232_196_126/0.12),transparent_62%)]"
      />

      <div className="relative mx-auto grid grid-cols-[minmax(0,1fr)] items-center gap-10 px-4 pb-16 pt-24 sm:px-6 lg:h-svh lg:max-h-[1000px] lg:min-h-[640px] lg:w-[80%] lg:max-w-[1400px] lg:grid-cols-12 lg:gap-12 lg:px-0 lg:pb-8 lg:pt-24">
        {/* The photo: reserved tables, then the visitor's */}
        <div className="min-w-0 lg:col-span-5">
          <div
            ref={stage}
            className="relative mx-auto aspect-[4/5] w-[min(90vw,26rem)] overflow-hidden rounded-sm shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)] ring-1 ring-brass-500/30 lg:h-[min(72svh,42rem)] lg:w-auto short:lg:h-[min(70svh,34rem)]"
          >
            {/* On the visitor's table the camera moves in on the card */}
            <m.div
              initial={false}
              animate={{ scale: shown === YOURS ? ZOOM : 1 }}
              transition={{
                duration: 1.4,
                delay: shown === YOURS ? 0.25 : 0,
                ease: [0.65, 0, 0.35, 1],
              }}
              style={{
                originX: `${CARD_CENTER.x}%`,
                originY: `${CARD_CENTER.y}%`,
              }}
              className="absolute inset-0"
            >
              {[...RESERVED, { id: "yours", ...YOUR_TABLE }].map((t, i) => (
                <m.img
                  key={t.id}
                  src={t.src}
                  srcSet={t.srcSet}
                  sizes={TABLE_SIZES}
                  width="800"
                  height="1000"
                  alt={t.alt ?? `${t.status}: ${t.name}, ${t.detail}`}
                  loading="lazy"
                  decoding="async"
                  initial={false}
                  animate={{
                    opacity: i === shown ? 1 : 0,
                    scale: i === shown ? 1 : 1.06,
                  }}
                  transition={{
                    opacity: { duration: 0.45 },
                    scale: { duration: i === shown ? 1.6 : 0.45, ease: EASE },
                  }}
                  className="absolute inset-0 size-full object-cover"
                />
              ))}

              {/* The visitor's card, written on the blank card in the photo */}
              <m.div
                initial={false}
                animate={{ opacity: shown === YOURS ? 1 : 0 }}
                transition={{
                  duration: 0.4,
                  delay: shown === YOURS ? 0.35 : 0,
                }}
              >
                <LiveCard form={form} sealed={!!sent} />
              </m.div>
            </m.div>

            {/* Top label: the tour's counter, then "Your table" */}
            <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/55 to-transparent px-4 pb-10 pt-3 text-[0.65rem] font-medium uppercase tracking-[0.22em]">
              <AnimatePresence mode="wait" initial={false}>
                <m.span
                  key={shown === YOURS ? "yours" : "tour"}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  className={
                    shown === YOURS
                      ? "flex items-center gap-2 text-brass-100"
                      : "text-cream-50/90"
                  }
                >
                  {shown === YOURS ? (
                    <>
                      <span className="size-1.5 animate-pulse rounded-full bg-brass-300" />
                      {CONTACT_INTRO.yours}
                    </>
                  ) : (
                    CONTACT_INTRO.tour(shown + 1, RESERVED.length)
                  )}
                </m.span>
              </AnimatePresence>
              {shown === YOURS && (
                <button
                  type="button"
                  onClick={replay}
                  className="text-cream-50/80 underline decoration-cream-50/30 underline-offset-4 hover:text-cream-50"
                >
                  {CONTACT_INTRO.replay}
                </button>
              )}
            </div>
            {/* Progress of the tour */}
            <div className="absolute inset-x-4 bottom-3 flex gap-1.5">
              {[...RESERVED, null].map((_, i) => (
                <span
                  key={i}
                  className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/25"
                >
                  <span
                    className={`block h-full bg-brass-300 transition-[width] duration-500 ${i <= shown ? "w-full" : "w-0"}`}
                  />
                </span>
              ))}
            </div>
          </div>
          <p className="sr-only" aria-live="polite">
            {reserved
              ? `${reserved.status}: ${reserved.name}, ${reserved.detail}`
              : CONTACT_INTRO.yours}
          </p>
        </div>

        {/* Heading and the form that writes the card */}
        <div className="min-w-0 lg:col-span-7">
          <p className="flex items-center gap-3 text-[0.65rem] font-medium uppercase tracking-label text-brass-500 sm:text-xs">
            <span className="h-px w-8 bg-brass-500/60" />
            {CONTACT_INTRO.eyebrow}
          </p>
          <h2
            id="contact-title"
            className="mt-3 font-display text-4xl font-medium leading-[1.05] sm:text-5xl short:lg:text-[2.5rem]"
          >
            {CONTACT_INTRO.title}
            <br />
            <em className="font-normal italic text-brass-300">
              {CONTACT_INTRO.highlight}
            </em>
          </h2>
          <p className="mt-3 max-w-lg text-[0.95rem] font-light leading-relaxed text-cream-300 short:lg:hidden">
            {CONTACT_INTRO.line}
          </p>

          {/* Where, when, how */}
          <ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-cream-300 short:lg:mt-4">
            <li className="flex items-center gap-2">
              <PinIcon className="size-4 text-brass-300" />
              {DESK.address}
              <a
                href={SITE.mapHref}
                target="_blank"
                rel="noreferrer"
                className="text-brass-300 underline decoration-brass-300/40 underline-offset-4 hover:text-brass-100"
              >
                {DESK.directions} ↗
              </a>
            </li>
            {openNow && (
              <li
                className={`rounded-full px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-[0.14em] ${openNow.open ? "bg-emerald-500/15 text-emerald-300" : "bg-wine-400/20 text-wine-400"}`}
              >
                {openNow.open
                  ? DESK.openNow(openNow.closes)
                  : DESK.closedNow(openNow.opens)}
              </li>
            )}
          </ul>

          <form
            onSubmit={submit}
            onFocus={focusForm}
            onBlur={blurForm}
            className="mt-6 short:lg:mt-4"
          >
            <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 short:lg:gap-y-3">
              <Field
                label={DESK.fields.name}
                className="col-span-2 sm:col-span-1"
              >
                <input
                  required
                  autoComplete="name"
                  maxLength={32}
                  value={form.name}
                  onChange={set("name")}
                  className={INPUT}
                />
              </Field>
              <Field label={DESK.fields.phone}>
                <input
                  required
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={set("phone")}
                  className={INPUT}
                />
              </Field>
              <Field label={DESK.fields.email}>
                <input
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={set("email")}
                  className={INPUT}
                />
              </Field>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 short:lg:mt-3 short:lg:gap-y-3">
              <Field label={DESK.fields.occasion}>
                <select
                  value={form.occasion}
                  onChange={set("occasion")}
                  className={`${INPUT} [&>option]:text-ink-900`}
                >
                  {DESK.occasions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </Field>
              <Field label={DESK.fields.guests}>
                <input
                  required
                  type="number"
                  min="1"
                  max="1000"
                  value={form.guests}
                  onChange={set("guests")}
                  className={INPUT}
                />
              </Field>
              <Field label={DESK.fields.date}>
                <input
                  required
                  type="date"
                  value={form.date}
                  onChange={set("date")}
                  className={`${INPUT} [color-scheme:dark]`}
                />
              </Field>
              <Field label={DESK.fields.time}>
                <input
                  type="time"
                  value={form.time}
                  onChange={set("time")}
                  className={`${INPUT} [color-scheme:dark]`}
                />
              </Field>
            </div>

            <p className="mt-6 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-cream-500 short:lg:mt-4">
              {DESK.sendVia}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                value="email"
                className={`${ACTION} bg-brass-500 text-night-950 hover:bg-brass-300`}
              >
                <MailIcon className="size-4" />
                {DESK.email}
              </button>
              <button
                type="submit"
                value="whatsapp"
                className={`${ACTION} bg-[#1f7a4d] text-cream-50 hover:bg-[#25935c]`}
              >
                <WhatsAppIcon className="size-4" />
                {DESK.whatsapp}
              </button>
              <a
                href={SITE.phoneHref}
                className={`${ACTION} border border-cream-50/30 text-cream-50 hover:border-brass-300 hover:text-brass-100`}
              >
                <PhoneIcon className="size-4" />
                {DESK.call} · {SITE.phone}
              </a>
            </div>
            <p
              className="mt-3 max-w-xl text-xs leading-relaxed text-cream-500"
              aria-live="polite"
            >
              {sent ? (
                <span className="text-emerald-300">{DESK.sent[sent]}</span>
              ) : (
                DESK.note
              )}
            </p>
          </form>
        </div>
      </div>

      <SaunfFooter />
    </section>
  );
}

const INPUT =
  "mt-1.5 w-full border-0 border-b border-cream-50/25 bg-transparent px-0 pb-1.5 pt-0.5 text-[0.95rem] text-cream-50 placeholder:text-cream-500 focus:border-brass-300 focus:outline-none focus:ring-0";
const ACTION =
  "inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] transition-colors";

function Field({ label, className = "", children }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-[0.6rem] font-medium uppercase tracking-[0.2em] text-brass-500">
        {label}
      </span>
      {children}
    </label>
  );
}

// The visitor's details printed on the blank tent card in the photo. The
// box matches the card's face (its tilt and lean too); `multiply` lets the
// photo's light and paper show through, so it reads as printed ink.
function LiveCard({ form, sealed }) {
  const { left, top, width, height, rotate, skew } = YOUR_TABLE.card;
  const named = form.name.trim();
  return (
    <div
      aria-hidden="true"
      className="absolute origin-top-left [container-type:inline-size]"
      style={{
        left: `${left}%`,
        top: `${top}%`,
        width: `${width}%`,
        height: `${height}%`,
        transform: `rotate(${rotate}deg) skewX(${skew}deg)`,
      }}
    >
      <div className="flex size-full flex-col items-center justify-center text-center text-wine-600 mix-blend-multiply">
        <span className="absolute inset-[4%] border-[0.4cqw] border-brass-500/70" />
        <p className="font-display text-[11cqw] font-bold uppercase leading-none tracking-[0.04em]">
          {CARD.status}
        </p>
        <p
          className={`mt-[1.5cqw] max-w-[92%] truncate font-display text-[8.5cqw] font-semibold italic leading-tight ${named ? "" : "opacity-40"}`}
        >
          {named || CARD.namePlaceholder}
        </p>
        <span className="my-[1.6cqw] h-[0.35cqw] w-[56%] bg-brass-500/80" />
        <p className="font-display text-[5.2cqw] font-semibold leading-tight text-ink-900">
          {CARD.guests(form.occasion, form.guests || 1)}
        </p>
        <p
          className={`font-display text-[5cqw] leading-tight text-ink-900 ${form.date ? "" : "opacity-40"}`}
        >
          {form.date
            ? `${day(form.date)}${form.time ? ` · ${clock(form.time)}` : ""}`
            : CARD.datePlaceholder}
        </p>
        <p className="mt-[1cqw] font-display text-[4cqw] text-ink-600">
          {SITE.name}
        </p>
      </div>

      {/* The gold seal, stamped once the card is sent */}
      <AnimatePresence>
        {sealed && (
          <m.span
            initial={{ opacity: 0, scale: 2.4, rotate: -30 }}
            animate={{ opacity: 1, scale: 1, rotate: -14 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 18 }}
            className="absolute -right-[7cqw] -top-[10cqw] grid size-[24cqw] place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#f6e3ad,#c99a4b_55%,#8f6a2e)] text-center shadow-[0_4px_10px_rgb(0_0_0/0.35)] ring-[0.6cqw] ring-[#f6e3ad]/60"
          >
            <span className="font-display text-[4.4cqw] font-bold uppercase leading-none tracking-wider text-wine-800">
              ✓
              <br />
              {CARD.seal}
            </span>
          </m.span>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ReserveTable;
