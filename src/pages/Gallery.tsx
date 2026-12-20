import { useCallback, useEffect, useState } from "react";
import { Arrow, Img, PageHero, Reveal, SectionHead, cn } from "../components/ui";
import { GALLERY, px, type GCat } from "../lib/data";
import { Link } from "../lib/router";

const FILTERS: ("All" | GCat)[] = ["All", "Food", "Outlets", "Team", "Moments"];

function Lightbox({ list, index, onClose, onIndex }: { list: typeof GALLERY; index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const item = list[index];
  const next = useCallback(() => onIndex((index + 1) % list.length), [index, list.length, onIndex]);
  const prev = useCallback(() => onIndex((index - 1 + list.length) % list.length), [index, list.length, onIndex]);
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", k);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", k);
    };
  }, [onClose, next, prev]);
  return (
    <div className="fixed inset-0 z-[120] grid place-items-center bg-black/92 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-label="Image viewer" onClick={onClose}>
      <figure className="m-0 max-h-full w-full max-w-5xl" onClick={(e) => e.stopPropagation()} style={{ animation: "pop .4s ease both" }}>
        <div className="relative overflow-hidden rounded-2xl border border-line bg-card">
          <Img key={item.id} id={item.id} w={1400} h={Math.round(1400 * (item.h / 800))} alt={item.title} className="max-h-[74vh] w-full object-contain" />
        </div>
        <figcaption className="mt-4 flex items-center justify-between gap-4">
          <div>
            <div className="eb !text-xs">{item.cat}</div>
            <div className="font-display text-2xl uppercase">{item.title}</div>
          </div>
          <div className="mut text-sm">{index + 1} / {list.length}</div>
        </figcaption>
      </figure>
      <button aria-label="Close" onClick={onClose} className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-xl hover:bg-sun hover:text-black">✕</button>
      <button aria-label="Previous image" onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-2xl hover:bg-sun hover:text-black sm:left-6">‹</button>
      <button aria-label="Next image" onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-2xl hover:bg-sun hover:text-black sm:right-6">›</button>
    </div>
  );
}

export default function Gallery() {
  const [f, setF] = useState<"All" | GCat>("All");
  const [open, setOpen] = useState<number | null>(null);
  const list = f === "All" ? GALLERY : GALLERY.filter((g) => g.cat === f);
  const ring = GALLERY.filter((g) => g.cat === "Food").slice(0, 8);
  const close = useCallback(() => setOpen(null), []);

  return (
    <>
      <PageHero
        crumb="Gallery"
        eyebrow="Gallery"
        line1="Taste it with"
        line2="your eyes."
        sub="Burgers, pizzas, waffles, counters and the people behind them. Stock photography stands in until the brand's own shoot is dropped in."
        img={6896381}
        items={[
          { e: "📷", x: "74%", y: "20%", size: 66, d: 24, rot: 8 },
          { e: "🍕", x: "90%", y: "56%", size: 60, d: 18, rot: -12 },
          { e: "🧇", x: "62%", y: "76%", size: 54, d: 28, rot: 10 },
        ]}
      />

      {/* 3D ring */}
      <section className="overflow-hidden py-6">
        <div className="wrap">
          <SectionHead eyebrow="3D showcase" title={<>Spin the <span className="grad">menu</span></>} sub="Hover to pause, click any panel to open it." center />
        </div>
        <div className="ring3d mt-8" aria-label="3D rotating image carousel">
          <div className="ring3d-in">
            {ring.map((g, i) => (
              <button
                key={g.id}
                className="ring3d-p overflow-hidden rounded-2xl border border-sun/30 bg-black shadow-[0_20px_50px_rgba(0,0,0,.7)]"
                style={{ ["--i" as string]: i } as React.CSSProperties}
                onClick={() => {
                  setF("All");
                  setOpen(GALLERY.indexOf(g));
                }}
                aria-label={`Open ${g.title}`}
              >
                <img src={px(g.id, 460, 620)} alt={g.title} className="h-full w-full object-cover" loading="lazy" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-3 text-left text-xs font-semibold uppercase tracking-wider">{g.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* masonry */}
      <section className="sec">
        <div className="wrap">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div role="tablist" aria-label="Filter gallery" className="flex flex-wrap gap-2">
              {FILTERS.map((x) => (
                <button
                  key={x}
                  role="tab"
                  aria-selected={f === x}
                  onClick={() => setF(x)}
                  className={cn("rounded-full border px-5 py-2.5 text-[15px] font-semibold transition-all", f === x ? "border-sun bg-sun text-black shadow-[0_8px_24px_rgba(255,198,26,.3)]" : "border-line bg-card hover:border-sun/60")}
                >
                  {x}
                  <span className={cn("ml-2 text-xs", f === x ? "text-black/60" : "text-mut")}>{x === "All" ? GALLERY.length : GALLERY.filter((g) => g.cat === x).length}</span>
                </button>
              ))}
            </div>
          </div>

          <div key={f} className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
            {list.map((g, i) => (
              <button
                key={g.id}
                onClick={() => setOpen(i)}
                className="group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-line bg-card text-left transition-all duration-500 hover:-translate-y-1.5 hover:border-sun/60 hover:shadow-[0_30px_60px_-24px_rgba(255,198,26,.35)]"
                style={{ animation: `pop .6s ease ${Math.min(i, 10) * 50}ms both` }}
                aria-label={`Open ${g.title}`}
              >
                <Img id={g.id} w={800} h={g.h} alt={g.title} className="w-full object-cover transition-transform duration-[900ms] group-hover:scale-110" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute inset-x-0 bottom-0 translate-y-4 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="eb !text-[11px]">{g.cat}</span>
                  <span className="block font-display text-xl uppercase leading-tight">{g.title}</span>
                </span>
                <span className="absolute right-3 top-3 grid h-10 w-10 scale-50 place-items-center rounded-full bg-sun text-black opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">⤢</span>
              </button>
            ))}
          </div>

          <Reveal className="mt-10 text-center">
            <p className="mut">Want your outlet featured? Franchise partners share their opening-day photos with us.</p>
            <Link to="/franchise-enquiry" className="btn btn-p mt-3">Become a partner <Arrow /></Link>
          </Reveal>
        </div>
      </section>

      {open !== null && list[open] && <Lightbox list={list} index={open} onClose={close} onIndex={setOpen} />}
    </>
  );
}
