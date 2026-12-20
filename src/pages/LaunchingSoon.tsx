import { useEffect, useState, type FormEvent } from "react";
import PhotoStage from "../components/PhotoStage";
import Logo from "../components/Logo";
import { Arrow, PageHero, Reveal, SectionHead, cn } from "../components/ui";
import { useInView } from "../lib/hooks";
import { LAUNCHES, TEASERS } from "../lib/data";
import { Link } from "../lib/router";

// Placeholder launch date: ~9 days after the page is first opened.
const TARGET = Date.now() + (9 * 24 + 3) * 3600 * 1000;

function useNow() {
  const [n, setN] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setN(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  return n;
}

function Countdown() {
  const left = Math.max(0, TARGET - useNow());
  const parts = [
    { l: "Days", v: Math.floor(left / 86400000) },
    { l: "Hours", v: Math.floor(left / 3600000) % 24 },
    { l: "Minutes", v: Math.floor(left / 60000) % 60 },
    { l: "Seconds", v: Math.floor(left / 1000) % 60 },
  ];
  return (
    <div className="grid grid-cols-4 gap-2.5 sm:gap-4" role="timer" aria-label="Countdown to the next outlet opening">
      {parts.map((p) => (
        <div key={p.l} className="relative overflow-hidden rounded-2xl border border-sun/30 bg-[linear-gradient(160deg,#1d1d22,#0e0e10)] py-4 text-center shadow-[0_20px_40px_-20px_rgba(255,198,26,.35)] sm:py-6">
          <div className="absolute inset-x-0 top-1/2 h-px bg-black/60" />
          <div key={p.v} className="font-display text-[clamp(2rem,7vw,4.4rem)] font-bold leading-none text-sun" style={{ animation: "flipIn .5s ease both" }}>{String(p.v).padStart(2, "0")}</div>
          <div className="mut mt-1 text-[10px] uppercase tracking-[.2em] sm:text-xs">{p.l}</div>
        </div>
      ))}
    </div>
  );
}

function LaunchCard({ c, i, on, toggle }: { c: (typeof LAUNCHES)[number]; i: number; on: boolean; toggle: () => void }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.3);
  return (
    <Reveal delay={(i % 3) * 90}>
      <div ref={ref} className="card lift group relative h-full overflow-hidden p-7">
        <div className="absolute -right-4 -top-4 text-[110px] opacity-10 transition-transform duration-700 group-hover:rotate-12 group-hover:scale-110" aria-hidden="true">{c.emoji}</div>
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-sun/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-sun">{c.format}</span>
          <span className="flex items-center gap-2 text-xs font-semibold text-mut"><span className="h-2 w-2 animate-pulse rounded-full bg-ob-red" /> Coming soon</span>
        </div>
        <h3 className="mt-5 text-4xl">{c.city}</h3>
        <p className="mut m-0">{c.state}</p>
        <div className="mt-6 flex items-baseline gap-2"><span className="font-display text-5xl text-sun">{c.days}</span><span className="mut">days to opening</span></div>
        <div className="mt-4">
          <div className="mb-1.5 flex justify-between text-xs uppercase tracking-wider text-mut"><span>Fit-out progress</span><span>{c.progress}%</span></div>
          <div className="h-2.5 overflow-hidden rounded-full bg-line"><div className="h-full rounded-full bg-gradient-to-r from-sun to-sun2 transition-[width] duration-[1600ms] ease-out" style={{ width: seen ? `${c.progress}%` : "0%" }} /></div>
        </div>
        <button onClick={toggle} aria-pressed={on} className={cn("btn mt-6 w-full", on ? "btn-p" : "btn-g")}>{on ? "🔔 We'll notify you" : "🔕 Notify me"}</button>
      </div>
    </Reveal>
  );
}

function Teaser({ t }: { t: (typeof TEASERS)[number] }) {
  const [flip, setFlip] = useState(false);
  return (
    <button
      className="group h-[300px] w-full text-left [perspective:1100px]"
      onClick={() => setFlip((f) => !f)}
      aria-label={`${t.name} — tap to reveal hint`}
    >
      <span className={cn("relative block h-full w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]", flip && "[transform:rotateY(180deg)]")}>
        <span className="absolute inset-0 grid place-items-center overflow-hidden rounded-3xl border border-line bg-[radial-gradient(circle_at_50%_30%,rgba(255,198,26,.22),#121215_70%)] text-center [backface-visibility:hidden]">
          <span>
            <span className="block text-[90px] blur-[3px] grayscale">{t.emoji}</span>
            <span className="font-display text-2xl uppercase">{t.name}</span>
            <span className="mut mt-1 block text-sm">Reveals in {t.days} days · hover / tap</span>
          </span>
        </span>
        <span className="absolute inset-0 grid place-items-center rounded-3xl border border-sun bg-[linear-gradient(160deg,#ffc61a,#ff9d00)] p-6 text-center text-black [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <span>
            <span className="block text-6xl">{t.emoji}</span>
            <span className="mt-2 block font-display text-3xl uppercase leading-tight">{t.hint}</span>
            <span className="mt-2 block text-sm font-bold uppercase tracking-widest">Drops in {t.days} days</span>
          </span>
        </span>
      </span>
    </button>
  );
}

export default function LaunchingSoon() {
  const [notified, setNotified] = useState<Set<string>>(new Set());
  const [sent, setSent] = useState(false);
  const [val, setVal] = useState("");
  const [bad, setBad] = useState(false);

  const toggle = (c: string) =>
    setNotified((s) => {
      const n = new Set(s);
      n.has(c) ? n.delete(c) : n.add(c);
      return n;
    });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val) && !/^[6-9]\d{9}$/.test(val.replace(/\s/g, ""))) {
      setBad(true);
      return;
    }
    setBad(false);
    setSent(true);
  };

  return (
    <>
      <PageHero
        crumb="Launching Soon"
        eyebrow="New outlets · new flavours"
        line1="Something's"
        line2="cooking."
        sub="New One Bite outlets are opening across India — and a few brand-new menu items are on the way. Here's what's launching next (placeholder schedule)."
        items={[
          { e: "🔥", x: "50%", y: "16%", size: 56, d: 26, rot: 8 },
          { e: "🎉", x: "93%", y: "80%", size: 58, d: 22, rot: -12 },
        ]}
        aside={<div className="relative mx-auto aspect-square w-full max-w-[520px] lg:ml-[-22%] lg:w-[146%] lg:max-w-none"><PhotoStage kind="pizza" /></div>}
      />

      <section className="sec !pt-2">
        <div className="wrap">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <div className="eb justify-center">Next opening · Jaipur</div>
              <h2 className="h2">Doors open <span className="grad">very soon</span></h2>
            </div>
            <div className="mx-auto mt-6 max-w-3xl"><Countdown /></div>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="Upcoming outlets" title={<>Opening <span className="grad">near you</span></>} sub="Tap “Notify me” and we'll tell you the moment your city's doors open. Cities and dates are placeholders." />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LAUNCHES.map((c, i) => (
              <LaunchCard key={c.city} c={c} i={i} on={notified.has(c.city)} toggle={() => toggle(c.city)} />
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="Menu drops" title={<>New flavours, <span className="grad">unwrapped soon</span></>} sub="Hover (or tap) a mystery card for a hint." />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TEASERS.map((t, i) => (
              <Reveal key={t.name} delay={i * 100} dir="zoom"><Teaser t={t} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <Reveal dir="left" className="mx-auto" >
            <div className="relative h-[240px] w-[240px] [perspective:1000px] sm:h-[300px] sm:w-[300px]">
              <div className="absolute inset-[-20%] rounded-full bg-[radial-gradient(circle,rgba(255,198,26,.28),transparent_65%)] blur-md" />
              <div className="coin h-full w-full">
                {Array.from({ length: 9 }, (_, i) => (
                  <div key={i} style={{ ["--z" as string]: `${(i - 4) * 2}px`, filter: i < 8 ? "brightness(.6)" : "none" } as React.CSSProperties}>
                    <Logo size="100%" />
                  </div>
                ))}
                <div style={{ transform: "rotateY(180deg) translateZ(9px)" }}><Logo size="100%" /></div>
              </div>
            </div>
          </Reveal>
          <Reveal dir="right">
            <div className="eb">Be first</div>
            <h2 className="h2">Get the <span className="grad">launch alerts</span></h2>
            <p className="lead">New outlets, new menu items and opening-day offers — straight to your inbox or WhatsApp.</p>
            {sent ? (
              <div className="card mt-6 flex items-center gap-4 p-6" role="status">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-sun text-2xl text-black" style={{ animation: "pop .6s ease both" }}>✓</span>
                <div><b className="block text-lg">You're on the list!</b><span className="mut">We'll ping you before the next launch. (Demo form.)</span></div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="mt-6">
                <div className={cn("field flex flex-col gap-3 sm:flex-row", bad && "bad")}>
                  <input value={val} onChange={(e) => { setVal(e.target.value); setBad(false); }} placeholder="Email or mobile number" aria-label="Email or mobile number" className="flex-1" />
                  <button type="submit" className="btn btn-p">Notify me <span className="arr">→</span></button>
                </div>
                {bad && <div className="mt-2 text-sm text-[#ff7a70]" role="alert">Enter a valid email or 10-digit mobile number.</div>}
              </form>
            )}
            <p className="mut mt-6 text-sm">Want the first outlet in your city? <Link to="/franchise-enquiry" className="font-bold text-sun hover:underline">Apply for a franchise <Arrow /></Link></p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
