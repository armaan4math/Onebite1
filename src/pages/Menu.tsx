import { useMemo, useState } from "react";
import DishCard from "../components/DishCard";
import { Arrow, PageHero, Reveal, cn } from "../components/ui";
import { CATS, DISHES, px, type CatId } from "../lib/data";
import { Link, navigate, useRoute } from "../lib/router";

type Diet = "all" | "veg" | "non";

export default function Menu() {
  const { query } = useRoute();
  const cat = (new URLSearchParams(query).get("cat") as CatId | null) ?? null;
  const [diet, setDiet] = useState<Diet>("all");
  const [q, setQ] = useState("");

  const items = useMemo(
    () =>
      DISHES.filter(
        (d) =>
          (!cat || d.cat === cat) &&
          (diet === "all" || (diet === "veg" ? d.veg : !d.veg)) &&
          (!q.trim() || (d.name + " " + d.desc).toLowerCase().includes(q.trim().toLowerCase())),
      ),
    [cat, diet, q],
  );

  const active = CATS.find((c) => c.id === cat);
  const setCat = (c: CatId | null) => navigate(c ? `/menu?cat=${c}` : "/menu");

  return (
    <>
      <PageHero
        crumb="Menu"
        eyebrow="The menu · 125+ varieties"
        line1="Pick your"
        line2="craving."
        sub="Veg and non-veg on every menu. Burgers from just ₹31, pizzas from ₹61. Showing a sample of the range — prices are placeholders to be confirmed by the brand."
        img={31587838}
        items={[
          { e: "🍔", x: "72%", y: "18%", size: 84, d: 26, rot: 12 },
          { e: "🍕", x: "88%", y: "52%", size: 70, d: 20, rot: -14 },
          { e: "🍟", x: "60%", y: "76%", size: 58, d: 32, rot: 8 },
          { e: "🥤", x: "46%", y: "10%", size: 52, d: 28, rot: -6 },
        ]}
        aside={
          <div className="hidden gap-3 lg:grid">
            <div className="glass rounded-2xl p-4"><div className="font-display text-4xl text-sun">₹31</div><div className="mut text-sm">Burgers start at</div></div>
            <div className="glass rounded-2xl p-4"><div className="font-display text-4xl text-sun">₹61</div><div className="mut text-sm">Pizzas start at</div></div>
          </div>
        }
      />

      {/* sticky filter bar */}
      <div className="sticky top-[64px] z-30 border-y border-line bg-[rgba(10,10,11,.88)] backdrop-blur-xl">
        <div className="wrap flex flex-col gap-3 py-3 lg:flex-row lg:items-center">
          <div className="-mx-1 flex flex-1 gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] lg:pb-0" role="tablist" aria-label="Menu categories">
            <button role="tab" aria-selected={!cat} onClick={() => setCat(null)} className={cn("shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-all", !cat ? "border-sun bg-sun text-black" : "border-line bg-card hover:border-sun/60")}>All</button>
            {CATS.map((c) => (
              <button key={c.id} role="tab" aria-selected={cat === c.id} onClick={() => setCat(c.id)} className={cn("shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-all", cat === c.id ? "border-sun bg-sun text-black" : "border-line bg-card hover:border-sun/60")}>
                <span className="mr-1.5">{c.emoji}</span>{c.name}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <div className="flex rounded-full border border-line bg-card p-1" role="group" aria-label="Diet filter">
              {([["all", "All"], ["veg", "Veg"], ["non", "Non-veg"]] as const).map(([k, l]) => (
                <button key={k} aria-pressed={diet === k} onClick={() => setDiet(k)} className={cn("flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold transition-all", diet === k ? "bg-ink text-black" : "text-mut hover:text-ink")}>
                  {k !== "all" && <span className={cn("h-2.5 w-2.5 rounded-full", k === "veg" ? "bg-green-500" : "bg-red-500")} />}
                  {l}
                </button>
              ))}
            </div>
            <label className="relative block min-w-0 flex-1 lg:w-56 lg:flex-none">
              <span className="sr-only">Search the menu</span>
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" className="h-11 w-full rounded-full border border-line bg-card pl-10 pr-4 text-[15px] text-ink placeholder:text-[#6f6d66] focus:border-sun focus:outline-none" />
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-mut" aria-hidden="true">⌕</span>
            </label>
          </div>
        </div>
      </div>

      <section className="sec !pt-10">
        <div className="wrap">
          {active && (
            <Reveal dir="zoom" key={active.id}>
              <div className="relative mb-10 overflow-hidden rounded-[28px] border border-line">
                <img src={px(active.img, 1400, 520)} alt="" className="h-[220px] w-full object-cover sm:h-[260px]" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-center gap-1 p-6 sm:p-10">
                  <div className="eb">{active.emoji} Category</div>
                  <h2 className="font-display text-[clamp(2.4rem,7vw,5rem)] uppercase leading-none">{active.name}</h2>
                  <p className="m-0 text-lg text-sun">{active.blurb}</p>
                </div>
              </div>
            </Reveal>
          )}

          <div className="mb-6 flex items-center justify-between">
            <p className="mut m-0" aria-live="polite">Showing <b className="text-ink">{items.length}</b> {items.length === 1 ? "item" : "items"}{active ? ` in ${active.name}` : ""}</p>
            <p className="mut m-0 hidden text-sm sm:block">125+ varieties across outlets</p>
          </div>

          {items.length ? (
            <div key={`${cat}-${diet}`} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((d, i) => (
                <div key={d.id} style={{ animation: `pop .55s ease ${Math.min(i, 12) * 45}ms both` }}>
                  <DishCard dish={d} />
                </div>
              ))}
            </div>
          ) : (
            <div className="card grid place-items-center gap-3 p-14 text-center">
              <div className="text-6xl">🔍</div>
              <h3 className="text-3xl">Nothing matches that crave</h3>
              <p className="mut">Try another word or clear the filters.</p>
              <button className="btn btn-p" onClick={() => { setQ(""); setDiet("all"); setCat(null); }}>Reset filters</button>
            </div>
          )}

          <Reveal className="mt-14">
            <div className="flex flex-col items-start justify-between gap-5 rounded-[28px] border border-sun/30 bg-[radial-gradient(80%_150%_at_100%_0%,rgba(255,198,26,.18),transparent_60%),#141417] p-8 sm:flex-row sm:items-center sm:p-10">
              <div>
                <h3 className="text-3xl">Love the menu? <span className="grad">Own the counter.</span></h3>
                <p className="mut m-0 mt-1">A pocket-friendly menu is what lures customers in — and keeps your outlet busy.</p>
              </div>
              <Link to="/franchise-enquiry" className="btn btn-p btn-lg">Get franchise details <Arrow /></Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
