import { useEffect, useState } from "react";
import { Counter, FaqList, Reveal, SectionHead, Tilt, cn } from "./ui";
import Logo from "./Logo";
import { BENEFITS, BRAND, FAQS, MEDIA_LOGOS, STATES, STEPS, yt } from "../lib/data";
import { Link } from "../lib/router";

/* ------------------------------------------------------------- YouTube */
export function YTCard({ id, title, sub, vertical, className }: { id: string; title: string; sub?: string; vertical?: boolean; className?: string }) {
  const [play, setPlay] = useState(false);
  const [bad, setBad] = useState(false);
  return (
    <div className={cn("group relative overflow-hidden rounded-2xl border border-line bg-black", vertical ? "aspect-[9/16]" : "aspect-video", className)}>
      {play ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button onClick={() => setPlay(true)} aria-label={`Play video: ${title}`} className="absolute inset-0 h-full w-full text-left">
          {bad ? (
            <span className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_35%,rgba(255,198,26,.22),#101013_70%)]">
              <Logo size="46%" />
            </span>
          ) : (
            <img src={yt(id)} alt="" loading="lazy" decoding="async" onError={() => setBad(true)} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
          )}
          <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/30" />
          <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-sun text-xl text-black shadow-[0_0_0_0_rgba(255,198,26,.6)] transition-transform duration-300 group-hover:scale-110 [animation:pulseGlow_2.4s_infinite]">
            <span className="ml-1">▶</span>
          </span>
          <span className="absolute inset-x-0 bottom-0 p-4">
            <span className="block font-display text-lg uppercase leading-tight">{title}</span>
            {sub && <span className="mut text-sm">{sub}</span>}
          </span>
        </button>
      )}
    </div>
  );
}

/* --------------------------------------------------------- stats strip */
export function StatsStrip() {
  const items = [
    { n: <Counter to={400} suffix="+" />, l: "Restaurants pan-India", i: "📍" },
    { n: <Counter to={125} suffix="+" />, l: "Menu varieties", i: "🍽️" },
    { n: <span>12–15</span>, l: "Months break-even*", i: "📈" },
    { n: <Counter to={2} suffix=" mo" />, l: "Trained-staff support", i: "🧑‍🍳" },
  ];
  return (
    <section className="py-6">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
          {items.map((s, i) => (
            <Reveal key={i} delay={i * 80} className="bg-[#101013] px-5 py-8 text-center sm:py-10">
              <div className="text-2xl" aria-hidden="true">{s.i}</div>
              <div className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-none text-sun">{s.n}</div>
              <div className="mut mt-2 text-sm">{s.l}</div>
            </Reveal>
          ))}
        </div>
        <p className="mut mt-3 text-center text-xs">*Indicative, not a guarantee. Figures to be confirmed in the franchise pack.</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ benefits */
export function BenefitsGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {BENEFITS.map((b, i) => (
        <Reveal key={b.title} delay={(i % 3) * 90}>
          <Tilt className="card h-full p-7">
            <div className="absolute right-5 top-3 font-display text-6xl font-bold text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,.1)]">0{i + 1}</div>
            <div className="z2 grid h-16 w-16 place-items-center rounded-2xl border border-sun/30 bg-sun/10 text-3xl shadow-[0_14px_30px_rgba(0,0,0,.4)]">{b.icon}</div>
            <h3 className="z1 mt-5 text-2xl">{b.title}</h3>
            <p className="mut mt-2 text-[15.5px]">{b.text}</p>
          </Tilt>
        </Reveal>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------- how we work */
export function HowWeWork() {
  const [a, setA] = useState(0);
  const [auto, setAuto] = useState(true);
  const n = STEPS.length;
  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => setA((x) => (x + 1) % n), 3200);
    return () => clearInterval(id);
  }, [auto, n]);

  return (
    <section id="how" className="sec">
      <div className="wrap">
        <SectionHead eyebrow="How we work" title={<>From first meeting <span className="grad">to growth</span></>} sub="Nine steps from the first conversation to a growing outlet. Follow the glow around the cycle." />
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1fr_.95fr]">
          <Reveal dir="zoom">
            <div
              className="relative mx-auto aspect-square w-full max-w-[560px]"
              onMouseEnter={() => setAuto(false)}
              onMouseLeave={() => setAuto(true)}
            >
              <div className="absolute inset-[9%] rounded-full border border-line" />
              <div
                className="absolute inset-[9%] rounded-full"
                style={{
                  background: "conic-gradient(from 0deg, transparent 70%, rgba(255,198,26,.95))",
                  WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px))",
                  mask: "radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px))",
                  animation: "spin 9s linear infinite",
                }}
              />
              <div className="absolute inset-[22%] rounded-full border border-dashed border-sun/25" style={{ animation: "spin 40s linear infinite reverse" }} />
              {STEPS.map((s, i) => {
                const ang = (i / n) * Math.PI * 2 - Math.PI / 2;
                const on = i === a;
                return (
                  <button
                    key={s.t}
                    onClick={() => { setA(i); setAuto(false); }}
                    aria-label={`Step ${i + 1}: ${s.t}`}
                    aria-pressed={on}
                    className={cn(
                      "absolute grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border font-display text-lg transition-all duration-500 sm:h-14 sm:w-14 sm:text-xl",
                      on ? "scale-125 border-sun bg-sun text-black shadow-[0_0_0_8px_rgba(255,198,26,.18),0_0_40px_rgba(255,198,26,.6)]" : "border-line bg-card text-ink hover:border-sun hover:text-sun",
                    )}
                    style={{ left: `${50 + 41 * Math.cos(ang)}%`, top: `${50 + 41 * Math.sin(ang)}%` }}
                  >
                    {i + 1}
                  </button>
                );
              })}
              <div className="absolute inset-[27%] grid place-items-center rounded-full border border-line bg-[radial-gradient(circle_at_30%_20%,#202026,#0c0c0e)] p-3 text-center shadow-[inset_0_0_40px_rgba(255,198,26,.08)]">
                <div key={a} style={{ animation: "pop .5s ease both" }}>
                  <div className="eb !gap-0 !tracking-[.25em] before:hidden">Step {String(a + 1).padStart(2, "0")}</div>
                  <div className="mt-1 font-display text-[clamp(18px,3.6vw,30px)] uppercase leading-none">{STEPS[a].t}</div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal dir="right">
            <div className="card p-6 sm:p-8">
              <div key={a} style={{ animation: "up .5s ease both" }}>
                <div className="font-display text-7xl leading-none text-sun/90">{String(a + 1).padStart(2, "0")}</div>
                <h3 className="mt-2 text-3xl">{STEPS[a].t}</h3>
                <p className="mut mt-2 text-lg">{STEPS[a].d}</p>
              </div>
              <div className="mt-6 flex items-center gap-3">
                <button aria-label="Previous step" className="grid h-11 w-11 place-items-center rounded-full border border-line hover:border-sun hover:text-sun" onClick={() => { setA((a + n - 1) % n); setAuto(false); }}>‹</button>
                <button aria-label="Next step" className="grid h-11 w-11 place-items-center rounded-full border border-line hover:border-sun hover:text-sun" onClick={() => { setA((a + 1) % n); setAuto(false); }}>›</button>
                <div className="ml-2 flex flex-1 gap-1.5" aria-hidden="true">
                  {STEPS.map((_, i) => (
                    <span key={i} className={cn("h-1.5 flex-1 rounded-full transition-colors", i <= a ? "bg-sun" : "bg-line")} />
                  ))}
                </div>
              </div>
            </div>
            <ol className="mt-4 grid grid-cols-1 gap-1.5 text-[15px] sm:grid-cols-2">
              {STEPS.map((s, i) => (
                <li key={s.t}>
                  <button onClick={() => { setA(i); setAuto(false); }} className={cn("flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors", i === a ? "bg-sun/12 text-sun" : "text-mut hover:text-ink")}>
                    <span className="font-display text-sm">{String(i + 1).padStart(2, "0")}</span> {s.t}
                  </button>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ presence */
export function Presence() {
  const [st, setSt] = useState("Delhi NCR");
  return (
    <section id="presence" className="sec">
      <div className="wrap">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <SectionHead eyebrow="Our presence" title={<><span className="grad">400+</span> restaurants pan-India</>} sub="Pick your state to see franchise details and outlets. Placeholder data — a dedicated page per state is planned." />
            <Reveal className="mt-8 flex flex-wrap gap-2.5">
              {STATES.map((s) => (
                <button
                  key={s}
                  onClick={() => setSt(s)}
                  aria-pressed={st === s}
                  className={cn("rounded-full border px-4 py-2 text-[14.5px] font-semibold transition-all", st === s ? "border-sun bg-sun text-black shadow-[0_8px_24px_rgba(255,198,26,.35)]" : "border-line bg-card text-ink hover:-translate-y-0.5 hover:border-sun/60")}
                >
                  {s}
                </button>
              ))}
            </Reveal>
          </div>
          <Reveal dir="zoom">
            <Tilt className="relative overflow-hidden rounded-[30px] border border-line bg-[radial-gradient(circle_at_50%_40%,#23231f,#0d0d0f_70%)] p-8 text-center">
              <div className="relative mx-auto grid aspect-square w-[min(100%,340px)] place-items-center">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="absolute inset-0 rounded-full border border-sun/40" style={{ animation: `ping 3.6s ease-out ${i * 1.2}s infinite` }} />
                ))}
                <span className="absolute inset-[14%] rounded-full border border-dashed border-sun/30" style={{ animation: "spin 30s linear infinite" }} />
                {["8%|30%", "84%|22%", "76%|72%", "20%|78%", "50%|6%"].map((p, i) => {
                  const [l, t] = p.split("|");
                  return <span key={i} className="absolute text-2xl" style={{ left: l, top: t, animation: `floatY ${5 + i}s ease-in-out infinite` }}>📍</span>;
                })}
                <div className="z2">
                  <div className="font-display text-7xl font-bold leading-none text-sun sm:text-8xl"><Counter to={400} suffix="+" /></div>
                  <div className="mut text-sm uppercase tracking-[.3em]">Outlets</div>
                </div>
              </div>
              <div key={st} className="z1 mt-6 rounded-2xl border border-line bg-black/40 p-4 text-left" style={{ animation: "up .45s ease both" }}>
                <div className="eb !text-[11px]">Selected</div>
                <div className="font-display text-2xl uppercase">{st}</div>
                <p className="mut m-0 text-sm">Food franchise opportunities in {st}. Outlet list & investment bands shared in the franchise pack.</p>
                <Link to="/franchise-enquiry" className="mt-2 inline-block text-sm font-bold text-sun hover:underline">Enquire for {st} →</Link>
              </div>
            </Tilt>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- media logos */
export function MediaLogos() {
  return (
    <section className="sec !pt-4">
      <div className="wrap">
        <SectionHead eyebrow="As covered by" title="Click a logo to read the coverage" />
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {MEDIA_LOGOS.map((m, i) => (
            <Reveal key={m.name} delay={i * 50}>
              <a
                href={m.url}
                target="_blank"
                rel="noreferrer"
                className="lift group grid h-24 place-items-center rounded-2xl border border-line bg-card px-3 text-center transition-colors hover:border-sun/60"
              >
                <span className="font-display text-2xl uppercase tracking-wide text-ink/70 transition-colors group-hover:text-sun">{m.name}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ faq */
export function FaqSection() {
  return (
    <section id="faq" className="sec scroll-mt-24">
      <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead eyebrow="FAQ" title={<>Questions, <span className="grad">answered</span></>} sub="The basics of owning a One Bite. Still curious? Our team replies fast." />
          <Reveal className="mt-6 flex flex-wrap gap-3">
            <Link to="/franchise-enquiry" className="btn btn-p">Ask the team <span className="arr">→</span></Link>
            <a href={BRAND.tel} className="btn btn-g">📞 {BRAND.phone}</a>
          </Reveal>
        </div>
        <FaqList items={FAQS} />
      </div>
    </section>
  );
}
