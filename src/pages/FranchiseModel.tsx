import { useState } from "react";
import { Arrow, Img, PageHero, Reveal, SectionHead, Tilt, cn } from "../components/ui";
import { BenefitsGrid, FaqSection, HowWeWork, Presence, StatsStrip } from "../components/sections";
import { BRAND } from "../lib/data";
import { Link, SectionLink } from "../lib/router";

const FORMATS = [
  {
    id: "kiosk", name: "Express Counter", range: "₹8–9 lakh", invest: 850000, emoji: "🛵", tag: "Lowest entry",
    pts: ["Compact takeaway & delivery counter", "Core burger, wrap & snack menu", "Ideal for colleges & market lanes", "Trained-staff support included"],
  },
  {
    id: "takeaway", name: "Takeaway Plus", range: "₹10–12 lakh", invest: 1100000, emoji: "🍔", tag: "Most popular",
    pts: ["Full 125+ variety menu", "Takeaway, delivery & limited seating", "Pizza, potato tornado & shakes", "Two months staff support"],
  },
  {
    id: "dine", name: "Dine-in Flagship", range: "₹13–15 lakh", invest: 1400000, emoji: "🍕", tag: "Full experience",
    pts: ["Premium interiors & seating", "Complete menu with desserts & waffles", "Best for malls & high streets", "Extended launch marketing"],
  },
];

const SPLIT = [
  { l: "Franchise & brand rights", p: 20, c: "#ffc61a" },
  { l: "Kitchen equipment", p: 32, c: "#ff9d00" },
  { l: "Interiors & signage", p: 24, c: "#e5251b" },
  { l: "Initial stock", p: 10, c: "#25d366" },
  { l: "Launch marketing", p: 8, c: "#4aa8ff" },
  { l: "Training", p: 6, c: "#b57bff" },
];

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

function Calculator() {
  const [fmt, setFmt] = useState(1);
  const [orders, setOrders] = useState(150);
  const [bill, setBill] = useState(140);
  const [food, setFood] = useState(36);
  const [fixed, setFixed] = useState(90000);

  const invest = FORMATS[fmt].invest;
  const revenue = orders * bill * 30;
  const gross = revenue * (1 - food / 100);
  const net = gross - fixed;
  const payback = net > 0 ? invest / net : Infinity;

  const Slider = ({ label, value, min, max, step, onChange, fmtv }: { label: string; value: number; min: number; max: number; step: number; onChange: (n: number) => void; fmtv: (n: number) => string }) => (
    <div>
      <div className="mb-2 flex items-end justify-between"><label className="text-sm font-semibold uppercase tracking-wider text-mut">{label}</label><span className="font-display text-2xl text-sun">{fmtv(value)}</span></div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} className="h-2 w-full cursor-pointer appearance-none rounded-full bg-line accent-[#ffc61a]" aria-label={label} />
    </div>
  );

  return (
    <div className="card grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.05fr_.95fr]">
      <div className="grid gap-7">
        <div>
          <div className="mb-3 text-sm font-semibold uppercase tracking-wider text-mut">Outlet format</div>
          <div className="grid grid-cols-3 gap-2">
            {FORMATS.map((f, i) => (
              <button key={f.id} onClick={() => setFmt(i)} aria-pressed={fmt === i} className={cn("rounded-2xl border px-2 py-3 text-center text-sm font-semibold transition-all", fmt === i ? "border-sun bg-sun text-black" : "border-line bg-[#0e0e11] hover:border-sun/60")}>
                <span className="block text-2xl">{f.emoji}</span>{f.name}<span className="block text-xs opacity-70">{f.range}</span>
              </button>
            ))}
          </div>
        </div>
        {Slider({ label: "Orders per day", value: orders, min: 40, max: 400, step: 5, onChange: setOrders, fmtv: (n) => String(n) })}
        {Slider({ label: "Average bill", value: bill, min: 60, max: 300, step: 5, onChange: setBill, fmtv: (n) => "₹" + n })}
        {Slider({ label: "Food cost", value: food, min: 28, max: 46, step: 1, onChange: setFood, fmtv: (n) => n + "%" })}
        {Slider({ label: "Rent + staff + utilities / month", value: fixed, min: 40000, max: 250000, step: 5000, onChange: setFixed, fmtv: (n) => inr(n) })}
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-sun/30 bg-[radial-gradient(100%_100%_at_100%_0%,rgba(255,198,26,.2),transparent_60%),#0e0e11] p-6 sm:p-8">
        <div className="eb">Indicative outcome</div>
        <div className="mt-4 grid gap-4">
          <div className="flex items-baseline justify-between border-b border-line pb-3"><span className="mut">Monthly sales</span><b className="font-display text-3xl">{inr(revenue)}</b></div>
          <div className="flex items-baseline justify-between border-b border-line pb-3"><span className="mut">After food cost</span><b className="font-display text-3xl">{inr(gross)}</b></div>
          <div className="flex items-baseline justify-between border-b border-line pb-3"><span className="mut">Est. monthly profit</span><b className={cn("font-display text-4xl", net > 0 ? "text-sun" : "text-ob-red")}>{inr(net)}</b></div>
          <div className="flex items-baseline justify-between"><span className="mut">Payback on {inr(invest)}</span><b className="font-display text-4xl text-sun">{Number.isFinite(payback) ? `${payback.toFixed(1)} mo` : "—"}</b></div>
        </div>
        <div className="mt-6 h-3 overflow-hidden rounded-full bg-line" aria-hidden="true">
          <div className="h-full rounded-full bg-gradient-to-r from-sun to-sun2 transition-all duration-500" style={{ width: `${Math.max(4, Math.min(100, Number.isFinite(payback) ? 100 - (payback / 36) * 100 : 0))}%` }} />
        </div>
        <p className="mut mb-0 mt-4 text-xs">Illustration only — not a forecast or guarantee. Real results depend on location, sales, rent, staff and execution. The brand's indicative break-even is 12–15 months.</p>
      </div>
    </div>
  );
}

export default function FranchiseModel() {
  const [hover, setHover] = useState<number | null>(null);
  return (
    <>
      <PageHero
        crumb="Franchise Model"
        eyebrow="Franchise model"
        line1="Own a"
        line2="One Bite."
        sub="A pocket-friendly menu, a low-investment model and two months of trained-staff support — with one clear set of numbers, stated once. Built for first-time owners and seasoned operators alike."
        img={7180918}
        items={[
          { e: "💰", x: "72%", y: "20%", size: 70, d: 24, rot: 10 },
          { e: "📈", x: "88%", y: "58%", size: 62, d: 20, rot: -8 },
          { e: "🏪", x: "58%", y: "76%", size: 58, d: 30, rot: 6 },
        ]}
        actions={
          <>
            <Link to="/franchise-enquiry" className="btn btn-p btn-lg btn-pulse">Get franchise details <span className="arr">→</span></Link>
            <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="btn btn-wa btn-lg">WhatsApp us</a>
          </>
        }
        aside={
          <Tilt className="card p-6" max={12}>
            <div className="eb !text-xs">At a glance</div>
            <ul className="z2 mt-3 grid gap-2.5 text-[15.5px]">
              {["Investment from ₹8 lakh*", "Indicative break-even 12–15 months*", "Trained staff for 2 months", "125+ menu varieties", "Veg & non-veg on every menu"].map((x) => (
                <li key={x} className="flex gap-2.5"><span className="text-sun">✓</span>{x}</li>
              ))}
            </ul>
            <p className="mut z1 m-0 mt-3 text-xs">*Placeholder figures, confirmed in writing before you sign.</p>
          </Tilt>
        }
      />

      <StatsStrip />

      {/* Wendy's-style quick tiles */}
      <section className="sec !pb-4">
        <div className="wrap grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { i: "📝", t: "Becoming a franchisee", d: "Process, qualifications & how to apply.", to: "/franchise-enquiry" },
            { i: "🏪", t: "Outlet formats", d: "Express, Takeaway and Dine-in.", id: "formats" },
            { i: "🧑‍🍳", t: "Training & support", d: "Two months, then ongoing.", id: "support" },
            { i: "❓", t: "FAQs", d: "Straight answers on cost & ROI.", id: "faq" },
            { i: "📞", t: "Contact us", d: "Call or WhatsApp the team.", id: "contact" },
          ].map((c, k) => (
            <Reveal key={c.t} delay={k * 70}>
              {c.to ? (
                <Link to={c.to} className="card lift group block h-full p-6"><Tile {...c} /></Link>
              ) : (
                <SectionLink id={c.id!} fallback="/franchise-model" className="card lift group block h-full p-6"><Tile {...c} /></SectionLink>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="Franchise benefits" title={<>Why partners <span className="grad">choose us</span></>} />
          <div className="mt-10"><BenefitsGrid /></div>
        </div>
      </section>

      {/* formats */}
      <section id="formats" className="sec scroll-mt-24">
        <div className="wrap">
          <SectionHead eyebrow="Investment" title={<>Pick the format that <span className="grad">fits you</span></>} sub="Three investment bands, one menu philosophy. Final figures depend on city, site and format and are confirmed in your franchise pack." />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {FORMATS.map((f, i) => (
              <Reveal key={f.id} delay={i * 110}>
                <Tilt className={cn("card relative h-full p-8", i === 1 && "!border-sun/60 shadow-[0_30px_80px_-30px_rgba(255,198,26,.45)]")}>
                  <span className={cn("absolute right-5 top-5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider", i === 1 ? "bg-sun text-black" : "bg-white/10 text-mut")}>{f.tag}</span>
                  <div className="z3 text-6xl">{f.emoji}</div>
                  <h3 className="z2 mt-4 text-3xl">{f.name}</h3>
                  <div className="z2 mt-1 font-display text-5xl text-sun">{f.range}</div>
                  <ul className="z1 mt-5 grid gap-2.5">
                    {f.pts.map((p) => <li key={p} className="flex gap-2.5 text-[15.5px]"><span className="text-sun">✓</span>{p}</li>)}
                  </ul>
                  <Link to="/franchise-enquiry" className={cn("btn z1 mt-7 w-full", i === 1 ? "btn-p" : "btn-g")}>Enquire <Arrow /></Link>
                </Tilt>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14">
            <div className="card p-6 sm:p-10">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div><div className="eb">Where the money goes</div><h3 className="mt-2 text-3xl sm:text-4xl">Investment <span className="grad">breakup</span></h3></div>
                <span className="mut text-sm">Illustrative split · placeholder</span>
              </div>
              <div className="mt-7 flex h-14 overflow-hidden rounded-2xl border border-line">
                {SPLIT.map((s, i) => (
                  <div key={s.l} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} className="grid cursor-pointer place-items-center text-sm font-bold text-black transition-all duration-500" style={{ width: `${s.p}%`, background: s.c, filter: hover !== null && hover !== i ? "brightness(.45)" : "none", transform: hover === i ? "scaleY(1.12)" : "none" }}>
                    <span className="hidden sm:inline">{s.p}%</span>
                  </div>
                ))}
              </div>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {SPLIT.map((s, i) => (
                  <li key={s.l} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} className={cn("flex items-center gap-3 rounded-xl border px-4 py-3 transition-colors", hover === i ? "border-sun/60 bg-sun/5" : "border-line")}>
                    <span className="h-3.5 w-3.5 shrink-0 rounded-full" style={{ background: s.c }} />
                    <span className="flex-1 text-[15px]">{s.l}</span>
                    <b className="font-display text-lg">{s.p}%</b>
                  </li>
                ))}
              </ul>
              <p className="mut mb-0 mt-4 text-sm">Rent, deposit, staff salaries, licences and working capital are separate and vary by city.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* calculator */}
      <section id="roi" className="sec !pt-4 scroll-mt-24">
        <div className="wrap">
          <SectionHead eyebrow="ROI calculator" title={<>Play with the <span className="grad">numbers</span></>} sub="Move the sliders to see an illustrative monthly picture for your outlet." />
          <Reveal className="mt-10"><Calculator /></Reveal>
        </div>
      </section>

      <HowWeWork />

      {/* support */}
      <section id="support" className="sec scroll-mt-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <Reveal dir="left" className="relative">
            <div className="grid grid-cols-2 gap-4">
              <Img id={4253300} w={600} h={760} alt="Trained chefs" className="mt-10 h-[340px] w-full rounded-3xl border border-line object-cover" />
              <Img id={7414041} w={600} h={760} alt="Franchise partner meeting" className="h-[340px] w-full rounded-3xl border border-line object-cover" />
            </div>
            <div className="glass absolute -bottom-5 left-6 rounded-2xl px-5 py-4"><div className="font-display text-4xl text-sun">2 months</div><div className="text-xs uppercase tracking-widest text-mut">trained-staff support</div></div>
          </Reveal>
          <Reveal dir="right">
            <div className="eb">Training & support</div>
            <h2 className="h2">We don't just hand over the <span className="grad">keys</span></h2>
            <p className="lead">Trained staff stay with your outlet for a complete two months — and longer if you need it.</p>
            <ul className="mt-6 grid gap-4">
              {[
                ["Site surveys", "Surveyors visit your shortlisted properties and pick the best for the brand."],
                ["Setup guidance", "Layout, equipment, signage and licences — step by step."],
                ["Staff training", "Menu prep, hygiene, service and daily routines."],
                ["Launch & marketing", "Opening-day help, local promotions and WhatsApp-first ordering."],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-4"><span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sun text-sm font-bold text-black">✓</span><span><b className="block text-lg">{t}</b><span className="mut">{d}</span></span></li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Presence />
      <FaqSection />
    </>
  );
}

function Tile({ i, t, d }: { i: string; t: string; d: string }) {
  return (
    <>
      <div className="text-4xl transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-125">{i}</div>
      <h3 className="mt-3 text-xl">{t}</h3>
      <p className="mut m-0 mt-1 text-sm">{d}</p>
      <span className="mt-3 inline-block text-sun transition-transform group-hover:translate-x-1.5">→</span>
    </>
  );
}
