import {
  Component, useState, type CSSProperties, type ElementType, type ErrorInfo, type PointerEvent, type ReactNode,
} from "react";
import { useCountUp, useInView } from "../lib/hooks";
import { Link } from "../lib/router";
import { px } from "../lib/data";
import { useRef } from "react";

export const cn = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");

/* -------------------------------------------------------------- Reveal */
export function Reveal({
  children, className, delay = 0, dir = "up", as, style,
}: {
  children: ReactNode; className?: string; delay?: number; dir?: "up" | "left" | "right" | "zoom"; as?: ElementType; style?: CSSProperties;
}) {
  const [ref, seen] = useInView<HTMLElement>(0.12);
  const Tag = (as ?? "div") as ElementType;
  const d = dir === "left" ? "rv-l" : dir === "right" ? "rv-r" : dir === "zoom" ? "rv-z" : "";
  return (
    <Tag ref={ref} className={cn("rv", d, seen && "in", className)} style={{ transitionDelay: `${delay}ms`, ...style }}>
      {children}
    </Tag>
  );
}

/* ---------------------------------------------------------------- Tilt */
export function Tilt({
  children, className, max = 9, style,
}: { children: ReactNode; className?: string; max?: number; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${((x - 0.5) * 2 * max).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${((0.5 - y) * 2 * max).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
  };
  const leave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };
  return (
    <div ref={ref} className={cn("tilt", className)} style={style} onPointerMove={move} onPointerLeave={leave}>
      {children}
      <span className="tilt-glare" aria-hidden="true" />
    </div>
  );
}

/* ----------------------------------------------------------------- Img */
export function Img({
  id, w = 800, h = 600, alt, className, emoji = "🍔", src,
}: { id?: number; w?: number; h?: number; alt: string; className?: string; emoji?: string; src?: string }) {
  const [err, setErr] = useState(false);
  if (err)
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn("grid place-items-center bg-[radial-gradient(circle_at_30%_20%,rgba(255,198,26,.25),#17171b_65%)] text-6xl", className)}
      >
        {emoji}
      </div>
    );
  return (
    <img
      src={src ?? px(id ?? 6896381, w, h)}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setErr(true)}
      className={className}
    />
  );
}

/* ------------------------------------------------------------- Counter */
export function Counter({ to, suffix = "", prefix = "", decimals = 0, className, immediate }: { to: number; suffix?: string; prefix?: string; decimals?: number; className?: string; immediate?: boolean }) {
  const [ref, seen] = useInView<HTMLSpanElement>(0.1);
  const v = useCountUp(to, seen || !!immediate, 1800, decimals);
  return (
    <span ref={ref} className={className}>
      {prefix}
      {v}
      {suffix}
    </span>
  );
}

/* --------------------------------------------------------- SectionHead */
export function SectionHead({
  eyebrow, title, sub, center, className,
}: { eyebrow: string; title: ReactNode; sub?: ReactNode; center?: boolean; className?: string }) {
  return (
    <Reveal className={cn(center && "mx-auto text-center", "max-w-3xl", className)}>
      <div className="eb">{eyebrow}</div>
      <h2 className="h2">{title}</h2>
      {sub && <p className={cn("mut text-lg", center && "mx-auto")}>{sub}</p>}
    </Reveal>
  );
}

/* ------------------------------------------------------------ Floaters */
export interface FloatItem { e: string; x: string; y: string; size?: number; d?: number; s?: number; delay?: number; rot?: number }
export function Floaters({ items, className }: { items: FloatItem[]; className?: string }) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      {items.map((it, i) => (
        <div
          key={i}
          className="fl"
          style={{ left: it.x, top: it.y, ["--d" as string]: `${it.d ?? 24}px`, ["--s" as string]: `${it.s ?? -0.12}px` } as CSSProperties}
        >
          <span style={{ fontSize: it.size ?? 56, ["--delay" as string]: `${it.delay ?? i * 0.6}s`, transform: `rotate(${it.rot ?? 0}deg)` } as CSSProperties}>{it.e}</span>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------ PageHero */
export function PageHero({
  eyebrow, line1, line2, sub, img, crumb, items, actions, aside,
}: {
  eyebrow: string; line1: string; line2: string; sub: ReactNode; img?: number; crumb: string;
  items?: FloatItem[]; actions?: ReactNode; aside?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden pb-14 pt-[132px] sm:pb-20 sm:pt-[160px]">
      {img && (
        <div className="absolute inset-0 -z-20">
          <img src={px(img, 1600, 900)} alt="" className="h-full w-full object-cover opacity-30" onError={(e) => ((e.target as HTMLImageElement).style.display = "none")} />
        </div>
      )}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_80%_at_80%_0%,rgba(255,198,26,.14),transparent_60%),linear-gradient(180deg,rgba(10,10,11,.55),#0a0a0b)]" />
      <div
        className="absolute inset-0 -z-10 opacity-[.18]"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px)", backgroundSize: "56px 56px", maskImage: "radial-gradient(70% 80% at 50% 30%,#000,transparent)", WebkitMaskImage: "radial-gradient(70% 80% at 50% 30%,#000,transparent)" }}
      />
      {items && <Floaters items={items} className="opacity-35 sm:opacity-100" />}
      <div className="wrap relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1.35fr_.65fr]">
          <div>
            <nav aria-label="Breadcrumb" className="hero-fade mb-5 flex items-center gap-2 text-sm text-mut">
              <Link to="/" className="hover:text-sun">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink">{crumb}</span>
            </nav>
            <div className="eb hero-fade" style={{ animationDelay: ".05s" }}>{eyebrow}</div>
            <h1 className="mt-4 text-[clamp(3rem,9.5vw,7.6rem)] font-bold leading-[.92]">
              <span className="mask"><span style={{ animationDelay: ".1s" }}>{line1}</span></span>
              <span className="mask"><span className="grad" style={{ animationDelay: ".25s, 0s" }}>{line2}</span></span>
            </h1>
            <p className="lead hero-fade mt-6 max-w-2xl" style={{ animationDelay: ".45s" }}>{sub}</p>
            {actions && <div className="hero-fade mt-8 flex flex-wrap gap-4" style={{ animationDelay: ".6s" }}>{actions}</div>}
          </div>
          {aside && <div className="hero-fade relative" style={{ animationDelay: ".4s" }}>{aside}</div>}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- FaqList */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="grid gap-3">
      {items.map((f, i) => {
        const o = open === i;
        return (
          <Reveal key={f.q} delay={i * 40}>
            <div className={cn("faq-item", o && "open")}>
              <h3 className="m-0 text-base normal-case tracking-normal">
                <button
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-sans text-[17px] font-semibold sm:px-6 sm:py-5 sm:text-lg"
                  aria-expanded={o}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(o ? null : i)}
                >
                  <span>{f.q}</span>
                  <span className="faq-plus grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-xl leading-none text-sun">+</span>
                </button>
              </h3>
              <div id={`faq-${i}`} role="region" className="faq-body">
                <div>
                  <p className="mut px-5 pb-5 sm:px-6">{f.a}</p>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

/* ----------------------------------------------------- ErrorBoundary */
export class SafeBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { bad: boolean }> {
  state = { bad: false };
  static getDerivedStateFromError() {
    return { bad: true };
  }
  componentDidCatch(_e: Error, _i: ErrorInfo) {
    /* swallow: WebGL may be unavailable */
  }
  render() {
    return this.state.bad ? this.props.fallback : this.props.children;
  }
}

/* ---------------------------------------------------- tiny icon set */
export const Arrow = () => <span className="arr" aria-hidden="true">→</span>;
export const VegDot = ({ veg }: { veg: boolean }) => (
  <span
    title={veg ? "Vegetarian" : "Non-vegetarian"}
    aria-label={veg ? "Vegetarian" : "Non-vegetarian"}
    className={cn("grid h-[18px] w-[18px] shrink-0 place-items-center rounded-[4px] border-2", veg ? "border-green-500" : "border-red-500")}
  >
    <span className={cn("h-[8px] w-[8px] rounded-full", veg ? "bg-green-500" : "bg-red-500")} />
  </span>
);
