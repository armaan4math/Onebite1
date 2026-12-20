import Logo from "../components/Logo";
import DishCard from "../components/DishCard";
import EnquiryForm from "../components/EnquiryForm";
import { BenefitsGrid, FaqSection, HowWeWork, MediaLogos, Presence, StatsStrip, YTCard } from "../components/sections";
import PhotoStage from "../components/PhotoStage";
import { Arrow, Counter, Floaters, Img, Reveal, SectionHead, Tilt } from "../components/ui";
import { Link, SectionLink } from "../lib/router";
import { CATS, DISHES, PRESS, SERVICES, VIDEOS, px } from "../lib/data";
import { commercial } from "../lib/bus";

/* ------------------------------------------------------------ hero stage */
function HeroStage() {
  return (
    <div className="relative aspect-square w-full">
      <PhotoStage kind="burger" />

      {/* animated logo badge */}
      <div className="absolute left-[-3%] top-[-1%] w-[22%] min-w-[78px]">
        <div className="logo-sway logo-glow"><Logo size="100%" animated /></div>
      </div>

      <div className="chip3d glass right-[1%] top-[16%] rounded-2xl px-4 py-2.5 text-sm font-bold" style={{ animationDelay: "-1s" }}>🔥 125+ varieties</div>
      <div className="chip3d glass bottom-[22%] left-[-2%] rounded-2xl px-4 py-2.5 text-sm font-bold" style={{ animationDelay: "-3s" }}>🍔 Burgers from <span className="text-sun">₹31</span></div>
      <div className="chip3d glass bottom-[34%] right-[-2%] rounded-2xl px-4 py-2.5 text-sm font-bold" style={{ animationDelay: "-2s" }}>🍕 Pizzas from <span className="text-sun">₹61</span></div>

      <button
        onClick={() => commercial.open()}
        className="glass group absolute bottom-[3%] right-[4%] flex items-center gap-3 rounded-full py-2 pl-2 pr-5 text-sm font-bold transition-transform hover:scale-105"
      >
        <span className="grid h-11 w-11 place-items-center rounded-full bg-sun text-black [animation:pulseGlow_2.4s_infinite]"><span className="ml-0.5">▶</span></span>
        Watch the commercial
      </button>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-[104px] sm:pt-[120px] lg:min-h-[100svh]">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_78%_30%,rgba(255,198,26,.16),transparent_65%),radial-gradient(40%_50%_at_8%_90%,rgba(229,37,27,.14),transparent_70%)]" />
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-[55%] opacity-30"
        style={{
          backgroundImage: "linear-gradient(rgba(255,198,26,.35) 1px,transparent 1px),linear-gradient(90deg,rgba(255,198,26,.35) 1px,transparent 1px)",
          backgroundSize: "64px 64px",
          transform: "perspective(500px) rotateX(62deg)",
          transformOrigin: "bottom",
          maskImage: "linear-gradient(to top,#000,transparent 85%)",
          WebkitMaskImage: "linear-gradient(to top,#000,transparent 85%)",
        }}
      />
      <Floaters
        items={[
          { e: "🥤", x: "46%", y: "10%", size: 56, d: 30, rot: 14 },
          { e: "🧇", x: "4%", y: "70%", size: 60, d: 22, rot: -12 },
          { e: "🍟", x: "52%", y: "82%", size: 58, d: 34, rot: 10 },
          { e: "🌯", x: "92%", y: "8%", size: 52, d: 20, rot: 18 },
        ]}
        className="hidden sm:block"
      />

      <div className="wrap relative">
        <div className="relative">
          {/* desktop 3D stage sits behind the headline */}
          <div className="absolute -right-4 top-[-3%] z-0 hidden w-[min(50vw,600px)] lg:block xl:right-[-3%]">
            <HeroStage />
          </div>

          <div className="relative z-10 lg:pointer-events-none">
            <div className="hero-fade inline-flex items-center gap-2.5 rounded-full border border-sun/30 bg-sun/10 px-4 py-2 text-[12.5px] font-bold uppercase tracking-[.16em] text-sun">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sun opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-sun" /></span>
              Fast-food franchise · India · 400+ outlets
            </div>

            <h1 className="mt-5 text-[clamp(3rem,14.2vw,5.6rem)] font-bold leading-[.88] [&_.mask]:whitespace-nowrap tracking-[-.01em] drop-shadow-[0_10px_40px_rgba(0,0,0,.55)] sm:text-[clamp(5rem,13.5vw,8.4rem)] lg:text-[clamp(7rem,12.4vw,11.6rem)]">
              <span className="mask"><span style={{ animationDelay: ".15s" }}>Satiate</span></span>
              <span className="mask"><span className="grad" style={{ animationDelay: ".32s,0s" }}>your crave.</span></span>
            </h1>

            <p className="lead hero-fade mt-7 max-w-[34em]" style={{ animationDelay: ".5s" }}>
              Burgers, pizzas, loaves and wraps made fresh — with veg and non-veg choices for everyone. Eat at One Bite, or own an outlet with a clear process behind you.
            </p>

            <div className="hero-fade pointer-events-auto mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: ".65s" }}>
              <Link to="/franchise-enquiry" className="btn btn-p btn-lg btn-pulse">Get franchise details <span className="arr">→</span></Link>
              <Link to="/menu" className="btn btn-g btn-lg">Explore the menu</Link>
            </div>

            <p className="hero-fade pointer-events-auto mt-5 text-[15px] text-mut" style={{ animationDelay: ".78s" }}>
              Questions first? <SectionLink id="faq" className="font-semibold text-sun hover:underline">Read the FAQ</SectionLink> or{" "}
              <SectionLink id="contact" className="font-semibold text-sun hover:underline">contact the team</SectionLink>.
            </p>

            <div className="hero-fade mt-10 flex max-w-[34em] flex-wrap gap-x-9 gap-y-4 border-t border-line pt-6" style={{ animationDelay: ".9s" }}>
              <div><b className="block font-display text-3xl text-sun"><Counter to={125} suffix="+" immediate /></b><span className="text-sm text-mut">menu varieties*</span></div>
              <div><b className="block font-display text-3xl uppercase text-sun">Veg &amp; Non-veg</b><span className="text-sm text-mut">on every menu</span></div>
              <div><b className="block font-display text-3xl text-sun"><Counter to={400} suffix="+" immediate /></b><span className="text-sm text-mut">outlets pan-India</span></div>
            </div>
          </div>

          {/* mobile / tablet stage */}
          <div className="relative mx-auto mt-10 w-[min(92%,460px)] lg:hidden">
            <HeroStage />
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- marquee */
function Marquee() {
  const words = CATS.map((c) => `${c.emoji}|${c.name}`);
  const row = [...words, ...words, ...words, ...words];
  return (
    <div className="marq" aria-hidden="true">
      <div className="marq-track">
        {row.map((w, i) => {
          const [e, n] = w.split("|");
          return <span key={i}><i>{e}</i>{n}<i>✦</i></span>;
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- services */
function Services() {
  return (
    <section id="services" className="sec">
      <div className="wrap">
        <SectionHead eyebrow="What we serve" title={<>Made for every <span className="grad">craving</span></>} sub="From quick bites to full meals — explore what One Bite puts on the counter, and the support behind every outlet." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 100}>
              <Tilt max={7} className="h-full">
                <Link to={s.to} className="svc group h-full">
                  <span className="svc-photo" style={{ backgroundImage: `url(${px(s.img, 700, 700)})` }} aria-hidden="true" />
                  <span className="svc-num" aria-hidden="true">0{i + 1}</span>
                  <span className="svc-dots" aria-hidden="true" />
                  <div className="svc-icon" aria-hidden="true">{s.icon}</div>
                  <h3 className="z1 mt-16 text-[28px]">{s.title}</h3>
                  <p className="z1 mt-2 max-w-[24em] text-[15.5px] text-ink/75">{s.text}</p>
                  <div className="z1 mt-5 flex items-center">
                    <span className="svc-ping" style={{ position: "relative", left: 0, bottom: 0 }} aria-hidden="true" />
                    <span className="svc-more">Explore <i>→</i></span>
                  </div>
                </Link>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- visual menu */
function VisualMenu() {
  return (
    <section id="visual-menu" className="sec !pt-4">
      <div className="wrap">
        <SectionHead eyebrow="Visual menu" title={<>Browse by <span className="grad">food</span></>} sub="Tap any food to jump straight to it on the menu. Photography is stock placeholder, ready for the brand's own shoot." />
        <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {CATS.map((c, i) => (
            <Reveal key={c.id} delay={(i % 5) * 70} dir="zoom">
              <Link to={`/menu?cat=${c.id}`} className="group block text-center">
                <div className="relative mx-auto aspect-square w-full max-w-[210px]">
                  <span className="absolute inset-0 rounded-full border border-dashed border-sun/0 transition-all duration-500 group-hover:border-sun/70 group-hover:[animation:spin_14s_linear_infinite]" />
                  <div className="absolute inset-[6%] overflow-hidden rounded-full border-2 border-line bg-card shadow-[0_20px_40px_-18px_rgba(0,0,0,.9)] transition-all duration-500 group-hover:scale-[1.06] group-hover:border-sun group-hover:shadow-[0_26px_50px_-14px_rgba(255,198,26,.4)]">
                    <Img id={c.img} w={420} h={420} alt={c.name} emoji={c.emoji} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-125" />
                  </div>
                  <span className="absolute bottom-[2%] right-[4%] grid h-12 w-12 place-items-center rounded-full border border-sun/50 bg-bg text-2xl shadow-xl transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-125">{c.emoji}</span>
                </div>
                <div className="mt-3 font-display text-xl uppercase tracking-wide transition-colors group-hover:text-sun">{c.name}</div>
                <div className="mut text-sm">{c.blurb}</div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ favourites */
function Favourites() {
  const favs = DISHES.filter((d) => d.hot).slice(0, 6);
  return (
    <section className="sec">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="The menu" title={<>Fan <span className="grad">favourites</span></>} />
          <Reveal><Link to="/menu" className="btn btn-g">See the full menu <Arrow /></Link></Reveal>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {favs.map((d, i) => (
            <Reveal key={d.id} delay={(i % 3) * 90}><DishCard dish={d} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- recognition */
function Recognition() {
  const trophies = [
    { t: "Fastest-growing fast-food franchise", y: "Award placeholder", e: "🏆" },
    { t: "Best value QSR brand", y: "Award placeholder", e: "🥇" },
    { t: "Franchisee-friendly brand", y: "Award placeholder", e: "🏅" },
  ];
  return (
    <section className="sec">
      <div className="wrap">
        <SectionHead eyebrow="Recognition" title={<>Let our trophies <span className="grad">do the talking</span></>} />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {trophies.map((t, i) => (
            <Reveal key={t.t} delay={i * 110}>
              <Tilt className="card relative overflow-hidden p-8 text-center">
                <div className="absolute inset-x-0 top-0 h-32 bg-[radial-gradient(70%_100%_at_50%_0%,rgba(255,198,26,.28),transparent)]" />
                <div className="z3 relative mx-auto grid h-28 w-28 place-items-center rounded-full border border-sun/40 bg-[radial-gradient(circle_at_30%_25%,rgba(255,198,26,.45),#17171b_75%)] text-6xl shadow-[0_24px_40px_rgba(0,0,0,.5)]" style={{ animation: `floatY ${5 + i}s ease-in-out infinite` }}>{t.e}</div>
                <h3 className="z1 mt-6 text-2xl">{t.t}</h3>
                <p className="mut z1 mt-1 text-sm">{t.y}</p>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- testimonials */
function Testimonials() {
  return (
    <section className="sec">
      <div className="wrap">
        <SectionHead eyebrow="Testimonials" title={<>Video testimonials from <span className="grad">franchise partners</span></>} />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {VIDEOS.testimonials.map((t, i) => (
            <Reveal key={t.id} delay={i * 100}>
              <YTCard id={t.id} title={t.name} sub={t.place} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function NewsPreview() {
  return (
    <section className="sec !pt-4">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="News" title={<>In the <span className="grad">news</span></>} />
          <Reveal><Link to="/news" className="btn btn-g">All news & blogs <Arrow /></Link></Reveal>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PRESS.slice(0, 3).map((p, i) => (
            <Reveal key={p.id} delay={i * 100}>
              <a href={p.url} target="_blank" rel="noreferrer" className="card lift group block h-full p-7">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-sun/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-sun">{p.outlet}</span>
                  <span className="mut text-xs">{p.date}</span>
                </div>
                <h3 className="mt-5 text-[22px] leading-snug normal-case tracking-normal [font-family:var(--font-sans)] font-semibold">{p.title}</h3>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-sun">Read coverage <span className="transition-transform group-hover:translate-x-1.5">↗</span></span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuickEnquiry() {
  return (
    <section id="enquire" className="sec scroll-mt-24">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <Reveal dir="left">
          <div className="eb">Franchise enquiry</div>
          <h2 className="h2">Interested in a <span className="grad">One Bite</span> franchise?</h2>
          <p className="lead">One Bite has 400+ stores pan-India. Tell us where you want to open — we'll share the cost breakup, support plan and next steps.</p>
          <ul className="mt-6 grid gap-3">
            {["Economic investment, indicative 12–15 month break-even", "Two months of trained-staff support", "Surveyors visit the sites you shortlist"].map((x) => (
              <li key={x} className="flex items-start gap-3"><span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sun text-sm font-bold text-black">✓</span>{x}</li>
            ))}
          </ul>
          <Link to="/franchise-model" className="btn btn-g mt-8">See the franchise model <Arrow /></Link>
        </Reveal>
        <Reveal dir="right"><EnquiryForm compact id="home-enq" /></Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Services />
      <VisualMenu />
      <Favourites />
      <StatsStrip />
      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="Franchise benefits" title={<>Why own a <span className="grad">One Bite</span></>} />
          <div className="mt-10"><BenefitsGrid /></div>
        </div>
      </section>
      <HowWeWork />
      <Presence />
      <Recognition />
      <Testimonials />
      <NewsPreview />
      <MediaLogos />
      <QuickEnquiry />
      <FaqSection />
    </>
  );
}
