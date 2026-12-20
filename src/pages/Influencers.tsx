import { useEffect, useState } from "react";
import { Arrow, Counter, Img, PageHero, Reveal, SectionHead, Tilt, cn } from "../components/ui";
import { YTCard } from "../components/sections";
import { BRAND, INFLUENCERS, VIDEOS, yt } from "../lib/data";
import { Link } from "../lib/router";

/* 3D coverflow of vertical shorts */
function Coverflow({ ids }: { ids: string[] }) {
  const [a, setA] = useState(Math.floor(ids.length / 2));
  const [play, setPlay] = useState<string | null>(null);
  useEffect(() => setPlay(null), [a]);
  const n = ids.length;
  return (
    <div
      className="relative"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") setA((x) => Math.min(n - 1, x + 1));
        if (e.key === "ArrowLeft") setA((x) => Math.max(0, x - 1));
      }}
      aria-label="Video carousel"
    >
      <div className="cf">
        {ids.map((id, i) => {
          const off = i - a;
          const abs = Math.abs(off);
          const active = off === 0;
          return (
            <div
              key={id}
              className="cf-item"
              style={{
                transform: `translateX(${off * 64}%) translateZ(${-abs * 170}px) rotateY(${-off * 36}deg) scale(${active ? 1 : 0.92})`,
                zIndex: 20 - abs,
                opacity: abs > 2 ? 0 : 1 - abs * 0.16,
                filter: active ? "none" : "brightness(.5) saturate(.8)",
                pointerEvents: abs > 2 ? "none" : "auto",
              }}
              onClick={() => (active ? setPlay(id) : setA(i))}
            >
              <div className={cn("relative h-full w-full overflow-hidden rounded-3xl border bg-black shadow-[0_40px_80px_-20px_rgba(0,0,0,.9)]", active ? "border-sun shadow-[0_0_0_1px_rgba(255,198,26,.4),0_40px_90px_-20px_rgba(255,198,26,.35)]" : "border-line")}>
                {active && play === id ? (
                  <iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1`} title={`One Bite short ${i + 1}`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
                ) : (
                  <>
                    <Img src={yt(id)} alt="" emoji="▶️" className="h-full w-full object-cover" />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30" />
                    {active && (
                      <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-sun text-xl text-black [animation:pulseGlow_2.4s_infinite]"><span className="ml-1">▶</span></span>
                    )}
                    <span className="absolute bottom-4 left-4 right-4 font-display text-xl uppercase leading-tight">One Bite short #{i + 1}</span>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex items-center justify-center gap-4">
        <button aria-label="Previous video" disabled={a === 0} onClick={() => setA(a - 1)} className="grid h-12 w-12 place-items-center rounded-full border border-line text-xl hover:border-sun hover:text-sun disabled:opacity-30">‹</button>
        <div className="flex gap-2">
          {ids.map((_, i) => (
            <button key={i} aria-label={`Go to video ${i + 1}`} onClick={() => setA(i)} className={cn("h-2.5 rounded-full transition-all", i === a ? "w-8 bg-sun" : "w-2.5 bg-line hover:bg-mut")} />
          ))}
        </div>
        <button aria-label="Next video" disabled={a === n - 1} onClick={() => setA(a + 1)} className="grid h-12 w-12 place-items-center rounded-full border border-line text-xl hover:border-sun hover:text-sun disabled:opacity-30">›</button>
      </div>
    </div>
  );
}

export default function Influencers() {
  return (
    <>
      <PageHero
        crumb="Influencers"
        eyebrow="Influencers & creators"
        line1="Loved by"
        line2="creators."
        sub="From street-food vloggers to burger challengers — the creators who put One Bite on the screen, and in the feed. Tap a short to watch."
        img={36727251}
        items={[
          { e: "📸", x: "72%", y: "20%", size: 70, d: 24, rot: 10 },
          { e: "🎬", x: "88%", y: "60%", size: 62, d: 18, rot: -12 },
          { e: "🍔", x: "60%", y: "76%", size: 56, d: 30, rot: 8 },
        ]}
      />

      <section className="sec !pt-4">
        <div className="wrap">
          <SectionHead eyebrow="Featured shorts" title={<>Watch the <span className="grad">buzz</span></>} sub="Swipe through the latest influencer shorts. Click the centre card to play." center />
          <Reveal className="mt-10"><Coverflow ids={VIDEOS.shorts} /></Reveal>
        </div>
      </section>

      <section className="py-6">
        <div className="wrap">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
            {[
              { n: 5, s: "M+", l: "Combined reach*" },
              { n: 120, s: "+", l: "Creator videos*" },
              { n: 38, s: "", l: "Cities featured*" },
              { n: 400, s: "+", l: "Outlets to visit" },
            ].map((x) => (
              <div key={x.l} className="bg-[#101013] px-5 py-8 text-center">
                <div className="font-display text-5xl font-bold text-sun"><Counter to={x.n} suffix={x.s} /></div>
                <div className="mut text-sm">{x.l}</div>
              </div>
            ))}
          </div>
          <p className="mut mt-3 text-center text-xs">*Placeholder numbers — replace with real campaign data.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="Creator spotlight" title={<>Faces of the <span className="grad">feed</span></>} sub="Placeholder creators — swap in real partners, handles and reach." />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INFLUENCERS.map((p, i) => (
              <Reveal key={p.handle} delay={i * 90}>
                <Tilt className="card h-full overflow-hidden text-center">
                  <div className="relative grid h-40 place-items-center bg-[radial-gradient(circle_at_50%_30%,rgba(255,198,26,.3),#16161a_70%)]">
                    <span className="z3 grid h-24 w-24 place-items-center rounded-full border-2 border-sun bg-bg text-5xl shadow-[0_20px_30px_rgba(0,0,0,.5)]">{p.emoji}</span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-2xl">{p.name}</h3>
                    <p className="text-sm font-semibold text-sun">{p.handle}</p>
                    <p className="mut m-0 mt-1 text-sm">{p.niche}</p>
                    <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-sun/12 px-4 py-1.5 text-sm font-bold text-sun">👥 {p.reach} followers*</div>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec !pt-4">
        <div className="wrap">
          <SectionHead eyebrow="In the spotlight" title={<>More from the <span className="grad">One Bite</span> channel</>} />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {VIDEOS.news.slice(0, 6).map((id, i) => (
              <Reveal key={id} delay={(i % 3) * 90}><YTCard id={id} title={`One Bite video ${i + 1}`} sub="YouTube · @onebitefranchise" /></Reveal>
            ))}
          </div>
          <Reveal className="mt-8 text-center"><a href={BRAND.youtube} target="_blank" rel="noreferrer" className="btn btn-g">Subscribe on YouTube ↗</a></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal dir="zoom">
            <div className="relative overflow-hidden rounded-[32px] border border-sun/30 bg-[radial-gradient(80%_120%_at_90%_0%,rgba(255,198,26,.22),transparent_60%),#121215] p-8 text-center sm:p-14">
              <div className="eb justify-center">Collaborate</div>
              <h2 className="h2 !text-[clamp(34px,6vw,70px)]">Are you a <span className="grad">creator?</span></h2>
              <p className="lead mx-auto max-w-xl">Collab with One Bite — free meals, paid campaigns and outlet-opening shoutouts. Tell us about your channel.</p>
              <div className="mt-7 flex flex-wrap justify-center gap-4">
                <a className="btn btn-p btn-lg" href={`mailto:${BRAND.infoMail}?subject=Creator%20collaboration%20%E2%80%93%20One%20Bite`}>Pitch a collab <Arrow /></a>
                <Link to="/gallery" className="btn btn-g btn-lg">See the gallery</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
