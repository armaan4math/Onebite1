import { Arrow, Img, PageHero, Reveal, SectionHead, Tilt } from "../components/ui";
import { StatsStrip } from "../components/sections";
import Logo from "../components/Logo";
import { Link } from "../lib/router";
import { commercial } from "../lib/bus";
import { px } from "../lib/data";

const PILLARS = [
  { i: "😋", t: "Taste first", d: "Fixed recipes, fresh prep and 125+ varieties that taste the same in every city." },
  { i: "💸", t: "Pocket-friendly", d: "Burgers from ₹31 and pizzas from ₹61 — great food that never feels like a splurge." },
  { i: "⚡", t: "Quick & consistent", d: "Simple SOPs and trained teams keep every order fast, hot and right." },
  { i: "🤝", t: "Partner-led growth", d: "Surveys, setup, training and launch support — we grow when our partners do." },
];

const MILESTONES = [
  { y: "Chapter 1", t: "The first counter", d: "A small counter with a big promise: satisfying food at honest prices. (Placeholder story.)" },
  { y: "Chapter 2", t: "The franchise model", d: "A low-investment, high-support model opens the brand to ambitious first-time owners. (Placeholder.)" },
  { y: "Chapter 3", t: "100 outlets and counting", d: "Veg and non-veg menus travel across states, and the One Bite family grows. (Placeholder.)" },
  { y: "May 2024", t: "300 outlets, one celebration", d: "Special deals at 300 nationwide outlets are covered by ANI, PTI, Business Standard and more." },
  { y: "Today", t: "400+ restaurants pan-India", d: "A confident national network — and new outlets launching every month." },
];

const TEAM = [
  { n: "Founder & CEO", r: "Vision & brand", c: "from-amber-400 to-orange-600" },
  { n: "Head of Franchise", r: "Partner success", c: "from-rose-400 to-red-600" },
  { n: "Head of Operations", r: "Quality & SOPs", c: "from-emerald-400 to-green-600" },
  { n: "Head of Menu", r: "Culinary R&D", c: "from-sky-400 to-indigo-600" },
];

export default function About() {
  return (
    <>
      <PageHero
        crumb="About us"
        eyebrow="About us"
        line1="The story behind"
        line2="every bite."
        sub="One Bite is a fast-food franchise built on a simple idea — satiate your crave with food people love, at prices people love even more. Today that idea runs across 400+ restaurants in India."
        img={19069609}
        items={[
          { e: "🍔", x: "74%", y: "22%", size: 80, d: 26, rot: 12 },
          { e: "🥤", x: "88%", y: "62%", size: 58, d: 18, rot: -10 },
          { e: "🍟", x: "58%", y: "74%", size: 52, d: 30, rot: 6 },
        ]}
        aside={
          <div className="relative mx-auto w-[min(70%,300px)] lg:w-full">
            <div className="logo-sway logo-glow"><Logo size="100%" animated /></div>
          </div>
        }
      />

      {/* story */}
      <section className="sec">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
          <Reveal dir="left">
            <div className="eb">Our story</div>
            <h2 className="h2">Big flavour. <span className="grad">Small bites.</span></h2>
            <p className="lead">Placeholder story — replace with the brand's founding narrative.</p>
            <p className="mut">One Bite started with a counter, a griddle and a belief that great fast food shouldn't be complicated or expensive. We built a menu that welcomes everyone at the table — veg and non-veg, kids and college crowds — and a franchise model that welcomes first-time owners with a clear process, trained staff and honest numbers.</p>
            <p className="mut">From the first burger to the 400th outlet, the promise hasn't changed: <b className="text-ink">satiate your crave.</b></p>
            <div className="mt-6 flex flex-wrap gap-4">
              <button onClick={() => commercial.open()} className="btn btn-p">▶ Watch our commercial</button>
              <Link to="/franchise-model" className="btn btn-g">Our franchise model <Arrow /></Link>
            </div>
          </Reveal>
          <Reveal dir="right">
            <Tilt max={10} className="relative mx-auto aspect-[5/4] w-full max-w-[560px]">
              <div className="absolute left-0 top-[8%] h-[70%] w-[62%] overflow-hidden rounded-3xl border border-line shadow-2xl" style={{ transform: "translateZ(20px)" }}>
                <Img id={4253300} w={700} h={700} alt="Chefs cooking in an open kitchen" className="h-full w-full object-cover" />
              </div>
              <div className="absolute right-0 top-0 h-[58%] w-[52%] overflow-hidden rounded-3xl border border-sun/40 shadow-[0_30px_60px_rgba(0,0,0,.6)]" style={{ transform: "translateZ(70px)" }}>
                <Img id={30500752} w={600} h={600} alt="Juicy cheeseburger" className="h-full w-full object-cover" />
              </div>
              <div className="absolute bottom-0 right-[6%] h-[48%] w-[58%] overflow-hidden rounded-3xl border border-line shadow-2xl" style={{ transform: "translateZ(110px)" }}>
                <Img id={19069613} w={700} h={500} alt="One Bite style counter" className="h-full w-full object-cover" />
              </div>
              <div className="glass absolute bottom-[8%] left-[2%] rounded-2xl px-5 py-4" style={{ transform: "translateZ(140px)" }}>
                <div className="font-display text-4xl leading-none text-sun">400+</div>
                <div className="text-xs uppercase tracking-widest text-mut">restaurants</div>
              </div>
            </Tilt>
          </Reveal>
        </div>
      </section>

      <StatsStrip />

      {/* mission */}
      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="Mission & vision" title={<>What drives <span className="grad">One Bite</span></>} />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { i: "🎯", t: "Mission", d: "Make delicious, pocket-friendly fast food available in every neighbourhood — and make owning an outlet simple." },
              { i: "🔭", t: "Vision", d: "To be India's most loved, most accessible fast-food franchise, with an outlet within every craving's reach." },
              { i: "💛", t: "Promise", d: "Honest numbers, trained support and the same great taste at every counter. No surprises." },
            ].map((c, k) => (
              <Reveal key={c.t} delay={k * 100}>
                <Tilt className="card h-full p-8">
                  <div className="z3 grid h-16 w-16 place-items-center rounded-2xl bg-sun/15 text-3xl">{c.i}</div>
                  <h3 className="z2 mt-5 text-3xl">{c.t}</h3>
                  <p className="mut z1 mt-2">{c.d}</p>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* pillars */}
      <section className="sec !pt-4">
        <div className="wrap">
          <SectionHead eyebrow="The One Bite way" title={<>Four things we <span className="grad">never compromise</span></>} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((p, k) => (
              <Reveal key={p.t} delay={k * 80}>
                <div className="card lift group h-full p-7">
                  <div className="text-5xl transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-125">{p.i}</div>
                  <h3 className="mt-4 text-2xl">{p.t}</h3>
                  <p className="mut mt-2 text-[15.5px]">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* timeline */}
      <section className="sec">
        <div className="wrap max-w-4xl">
          <SectionHead eyebrow="Journey" title={<>How we <span className="grad">got here</span></>} sub="Placeholder chapters except the 2024 press milestone — replace with the real company timeline." />
          <div className="relative mt-12">
            <div className="tl-line" />
            {MILESTONES.map((m, k) => (
              <Reveal key={m.t} delay={60} dir={k % 2 ? "right" : "left"} className="relative mb-8 pl-14 last:mb-0">
                <span className="absolute left-0 top-1 grid h-10 w-10 place-items-center rounded-full border-2 border-sun bg-bg font-display text-sm text-sun shadow-[0_0_0_6px_rgba(255,198,26,.12)]">{k + 1}</span>
                <div className="card p-6">
                  <div className="eb !text-xs">{m.y}</div>
                  <h3 className="mt-1 text-2xl">{m.t}</h3>
                  <p className="mut mt-1">{m.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* team */}
      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="The team" title={<>The people behind the <span className="grad">bun</span></>} sub="Placeholder roles — add names, photos and bios." />
          <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {TEAM.map((t, k) => (
              <Reveal key={t.n} delay={k * 80}>
                <Tilt className="card overflow-hidden text-center">
                  <div className={`relative grid h-44 place-items-center bg-gradient-to-br ${t.c}`}>
                    <span className="z3 grid h-24 w-24 place-items-center rounded-full border-4 border-white/30 bg-black/30 font-display text-4xl backdrop-blur">{t.n.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-xl normal-case [font-family:var(--font-sans)] font-bold tracking-normal">{t.n}</h3>
                    <p className="mut m-0 text-sm">{t.r}</p>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* banner */}
      <section className="sec !pt-4">
        <div className="wrap">
          <Reveal dir="zoom">
            <button onClick={() => commercial.open()} className="group relative block aspect-[16/9] w-full max-h-[460px] overflow-hidden rounded-[32px] border border-line text-left sm:aspect-[21/9]">
              <img src={px(36727251, 1600, 700)} alt="" className="h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" />
              <span className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
              <span className="absolute inset-0 flex flex-col justify-center gap-3 p-6 sm:p-12">
                <span className="eb">The commercial</span>
                <span className="max-w-lg font-display text-[clamp(2rem,6vw,4.4rem)] uppercase leading-[.95]">Watch the <span className="grad">One Bite</span> story</span>
                <span className="mt-1 inline-flex items-center gap-3 font-bold"><span className="grid h-14 w-14 place-items-center rounded-full bg-sun text-black [animation:pulseGlow_2.4s_infinite]"><span className="ml-1">▶</span></span> Play 24-second spot</span>
              </span>
            </button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
