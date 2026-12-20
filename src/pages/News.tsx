import { useEffect, useState } from "react";
import { Arrow, Img, PageHero, Reveal, SectionHead, cn } from "../components/ui";
import { MediaLogos, YTCard } from "../components/sections";
import { BLOGS, PRESS, VIDEOS } from "../lib/data";
import { Link } from "../lib/router";

type Tab = "All" | "Press" | "Blogs" | "Videos";
const TABS: Tab[] = ["All", "Press", "Blogs", "Videos"];

function BlogModal({ id, onClose }: { id: string; onClose: () => void }) {
  const b = BLOGS.find((x) => x.id === id)!;
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", k);
    };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[120] grid place-items-center overflow-y-auto bg-black/85 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-label={b.title} onClick={onClose}>
      <article className="relative my-8 w-full max-w-2xl overflow-hidden rounded-3xl border border-line bg-card" onClick={(e) => e.stopPropagation()} style={{ animation: "pop .4s ease both" }}>
        <Img id={b.img} w={1000} h={500} alt="" className="h-56 w-full object-cover sm:h-72" />
        <button aria-label="Close article" onClick={onClose} className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-black/60 text-lg hover:bg-sun hover:text-black">✕</button>
        <div className="p-6 sm:p-10">
          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest"><span className="rounded-full bg-sun/15 px-3 py-1 text-sun">{b.cat}</span><span className="text-mut">{b.read} read</span></div>
          <h2 className="mt-4 text-3xl leading-tight sm:text-4xl">{b.title}</h2>
          <div className="mt-5 grid gap-4 text-[17px] text-ink/85">{b.body.map((p, i) => <p key={i} className="m-0">{p}</p>)}</div>
          <Link to="/franchise-enquiry" onClick={onClose} className="btn btn-p mt-8">Talk to the franchise team <Arrow /></Link>
        </div>
      </article>
    </div>
  );
}

export default function News() {
  const [tab, setTab] = useState<Tab>("All");
  const [open, setOpen] = useState<string | null>(null);
  const show = (t: Tab) => tab === "All" || tab === t;
  const [feat, ...rest] = PRESS;

  return (
    <>
      <PageHero
        crumb="News / Blogs"
        eyebrow="News centre"
        line1="One Bite in"
        line2="the headlines."
        sub="Press coverage, franchise insights and video news from the One Bite newsroom. Click a story to read the full coverage."
        img={7708648}
        items={[
          { e: "📰", x: "74%", y: "20%", size: 68, d: 24, rot: 10 },
          { e: "🎤", x: "90%", y: "58%", size: 58, d: 18, rot: -12 },
          { e: "🍔", x: "60%", y: "76%", size: 54, d: 30, rot: 8 },
        ]}
      />

      <section className="sec !pt-4">
        <div className="wrap">
          <div role="tablist" aria-label="Filter news" className="flex flex-wrap gap-2">
            {TABS.map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={cn("rounded-full border px-5 py-2.5 text-[15px] font-semibold transition-all", tab === t ? "border-sun bg-sun text-black shadow-[0_8px_24px_rgba(255,198,26,.3)]" : "border-line bg-card hover:border-sun/60")}>{t}</button>
            ))}
          </div>

          <div key={tab} className="mt-10 grid gap-10">
            {/* featured */}
            {show("Press") && (
              <Reveal>
                <a href={feat.url} target="_blank" rel="noreferrer" className="group relative grid overflow-hidden rounded-[30px] border border-line bg-card transition-colors hover:border-sun/60 lg:grid-cols-[1.1fr_.9fr]">
                  <Img id={19069613} w={1200} h={760} alt="" className="h-64 w-full object-cover transition-transform duration-[1.4s] group-hover:scale-105 lg:h-full" />
                  <div className="relative p-7 sm:p-10">
                    <span className="rounded-full bg-sun px-3 py-1 text-xs font-bold uppercase tracking-widest text-black">Featured · {feat.outlet}</span>
                    <h2 className="mt-5 text-[clamp(1.7rem,3.6vw,2.7rem)] leading-tight">{feat.title}</h2>
                    <p className="mut mt-3">{feat.date} — also covered by PTI, Business Standard, ThePrint and Zee Business.</p>
                    <span className="mt-4 inline-flex items-center gap-2 font-bold text-sun">Read the coverage <span className="transition-transform group-hover:translate-x-1.5">↗</span></span>
                  </div>
                </a>
              </Reveal>
            )}

            {show("Press") && (
              <div>
                <h3 className="mb-5 text-2xl"><span className="text-sun">●</span> In the press</h3>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {rest.map((p, i) => (
                    <Reveal key={p.id} delay={(i % 3) * 80}>
                      <a href={p.url} target="_blank" rel="noreferrer" className="card lift group block h-full p-7">
                        <div className="flex items-center justify-between"><span className="rounded-full bg-sun/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-sun">{p.outlet}</span><span className="mut text-xs">{p.date}</span></div>
                        <h4 className="mt-5 text-[21px] font-semibold normal-case leading-snug tracking-normal [font-family:var(--font-sans)]">{p.title}</h4>
                        <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-sun">Read <span className="transition-transform group-hover:translate-x-1.5">↗</span></span>
                      </a>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}

            {show("Blogs") && (
              <div>
                <h3 className="mb-5 text-2xl"><span className="text-sun">●</span> From the blog</h3>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {BLOGS.map((b, i) => (
                    <Reveal key={b.id} delay={(i % 3) * 80}>
                      <button onClick={() => setOpen(b.id)} className="card lift group block h-full w-full overflow-hidden text-left">
                        <div className="relative h-48 overflow-hidden">
                          <Img id={b.img} w={700} h={420} alt="" className="h-full w-full object-cover transition-transform duration-[1s] group-hover:scale-110" />
                          <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs font-bold uppercase tracking-widest text-sun backdrop-blur">{b.cat}</span>
                        </div>
                        <div className="p-6">
                          <h4 className="text-[21px] font-semibold normal-case leading-snug tracking-normal [font-family:var(--font-sans)]">{b.title}</h4>
                          <div className="mut mt-3 flex items-center justify-between text-sm"><span>{b.read} read · placeholder</span><span className="font-bold text-sun transition-transform group-hover:translate-x-1.5">Read →</span></div>
                        </div>
                      </button>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}

            {show("Videos") && (
              <div>
                <h3 className="mb-5 text-2xl"><span className="text-sun">●</span> One Bite blog & news videos</h3>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {VIDEOS.news.map((id, i) => (
                    <Reveal key={id} delay={(i % 3) * 80}><YTCard id={id} title={`One Bite news video ${i + 1}`} sub="YouTube · @onebitefranchise" /></Reveal>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <MediaLogos />

      <section className="sec !pt-4">
        <div className="wrap">
          <SectionHead eyebrow="Press kit" title={<>Writing about <span className="grad">One Bite?</span></>} sub="Reach the team for logos, brand facts, founder interviews and high-resolution images." />
          <Reveal className="mt-6"><a href="mailto:info@onebite.co.in?subject=Press%20enquiry" className="btn btn-p">Email the newsroom <Arrow /></a></Reveal>
        </div>
      </section>

      {open && <BlogModal id={open} onClose={() => setOpen(null)} />}
    </>
  );
}
