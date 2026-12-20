import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Logo from "./Logo";
import { px } from "../lib/data";
import { navigate } from "../lib/router";

/**
 * "The One Bite commercial" — a ~24 second scripted kinetic-typography spot.
 * Scenes use Ken-Burns photography / looping stock video, film grain, letterbox bars and a logo sting.
 */

interface Scene {
  dur: number;
  img: number;
  video?: string;
  render: () => ReactNode;
}

const Big = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <h3 className={`ad-in text-center font-display text-[clamp(3.2rem,13vw,9.5rem)] font-bold uppercase leading-[.9] tracking-tight text-white drop-shadow-[0_8px_30px_rgba(0,0,0,.7)] ${className}`}>{children}</h3>
);
const Small = ({ children, delay = 0.5 }: { children: ReactNode; delay?: number }) => (
  <p className="mt-4 text-center text-[clamp(1rem,2.4vw,1.7rem)] font-semibold tracking-[.18em] text-sun uppercase" style={{ animation: `up .8s ease ${delay}s both` }}>{children}</p>
);

const SCENES: Scene[] = [
  { dur: 3200, img: 6896381, video: "https://videos.pexels.com/video-files/8799146/8799146-hd_1920_1080_24fps.mp4", render: () => (<><Big>Hungry?</Big><Small>Of course you are.</Small></>) },
  { dur: 3400, img: 30500752, render: () => (<><div className="mb-3 text-center text-[clamp(3rem,9vw,6rem)]" style={{ animation: "pop .8s cubic-bezier(.2,1.4,.3,1) both" }}>🍔</div><Big>Stacked fresh.</Big><Small>Burgers from just ₹31</Small></>) },
  { dur: 3400, img: 31587838, video: "https://videos.pexels.com/video-files/6176587/6176587-hd_1920_1080_25fps.mp4", render: () => (<><div className="mb-3 text-center text-[clamp(3rem,9vw,6rem)]" style={{ animation: "pop .8s cubic-bezier(.2,1.4,.3,1) both" }}>🍕</div><Big>Cheesy. Hot.</Big><Small>Pizzas from ₹61 · made to order</Small></>) },
  { dur: 3400, img: 38108419, render: () => (<><Big><span className="grad">125+</span></Big><Small>Ways to satiate your crave</Small></>) },
  { dur: 3400, img: 19069613, render: () => (<><Big><span className="grad">400+</span></Big><Small>Outlets · pan-India</Small></>) },
  { dur: 4200, img: 36727251, render: () => (<div className="flex flex-col items-center"><div className="logo-glow" style={{ animation: "pop 1s cubic-bezier(.2,1.3,.3,1) both, glowPulse 3s ease-in-out 1s infinite" }}><Logo size="min(52vw,330px)" animated /></div><Small delay={1}>Satiate your crave</Small></div>) },
  { dur: 5200, img: 7180918, render: () => null },
];

export default function Commercial({ onClose }: { onClose: () => void }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [ended, setEnded] = useState(false);
  const startRef = useRef(0);
  const elapsed = useRef(0);

  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    elapsed.current = 0;
  }, [i]);

  useEffect(() => {
    if (!playing || ended) return;
    startRef.current = performance.now();
    const remaining = Math.max(50, SCENES[i].dur - elapsed.current);
    const id = setTimeout(() => {
      if (i < SCENES.length - 1) setI(i + 1);
      else {
        setEnded(true);
        setPlaying(false);
      }
    }, remaining);
    return () => {
      clearTimeout(id);
      elapsed.current += performance.now() - startRef.current;
    };
  }, [i, playing, ended]);

  const go = useCallback((n: number) => {
    setEnded(false);
    setPlaying(true);
    setI(Math.max(0, Math.min(SCENES.length - 1, n)));
  }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === " ") { e.preventDefault(); setPlaying((p) => !p); }
      else if (e.key === "ArrowRight") go(i + 1);
      else if (e.key === "ArrowLeft") go(i - 1);
    };
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", key);
    };
  }, [onClose, go, i]);

  const s = SCENES[i];
  const last = i === SCENES.length - 1;

  return (
    <div className="fixed inset-0 z-[150] grid place-items-center bg-black/90 p-2 backdrop-blur-sm sm:p-6" role="dialog" aria-modal="true" aria-label="One Bite commercial">
      <div className="relative aspect-[9/15] max-h-[92vh] w-full max-w-[1100px] overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_40px_140px_rgba(255,198,26,.18)] sm:aspect-video sm:rounded-3xl">
        {/* background media */}
        <div key={`bg${i}`} className="absolute inset-0">
          <img src={px(s.img, 1600, 900)} alt="" className="ad-zoom h-full w-full object-cover" />
          {s.video && <video key={s.video} src={s.video} muted autoPlay loop playsInline preload="auto" className="absolute inset-0 h-full w-full object-cover" />}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,.35),rgba(0,0,0,.85))]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60" />
        </div>
        <div className="ad-grain" />
        {/* flash whip between scenes */}
        <div key={`fl${i}`} className="pointer-events-none absolute inset-0 bg-sun" style={{ animation: "adFlash .55s ease-out both" }} />

        {/* scene content */}
        <div key={`sc${i}`} className="absolute inset-0 flex flex-col items-center justify-center px-6">
          {last ? (
            <div className="flex flex-col items-center text-center">
              <Big>Own a <span className="grad">One Bite.</span></Big>
              <Small>Franchise enquiries open · 8–15 lakh bands</Small>
              <div className="mt-8 flex flex-wrap justify-center gap-3" style={{ animation: "up .8s ease 1.1s both" }}>
                <button className="btn btn-p btn-lg btn-pulse" onClick={() => { onClose(); navigate("/franchise-enquiry"); }}>Franchise enquiry <span className="arr">→</span></button>
                <button className="btn btn-g" onClick={() => go(0)}>↻ Replay</button>
              </div>
            </div>
          ) : (
            s.render()
          )}
        </div>

        {/* letterbox bars */}
        <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-[5%] bg-black sm:block" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[5%] bg-black sm:block" />

        {/* progress */}
        <div className="absolute inset-x-4 top-3 z-10 flex gap-1.5 sm:top-[calc(5%+10px)]">
          {SCENES.map((sc, n) => (
            <div key={n} className={`ad-seg h-[3px] flex-1 overflow-hidden rounded bg-white/25 ${n < i || ended ? "done" : n === i ? `now ${playing ? "" : "paused"}` : ""}`} style={{ ["--dur" as string]: `${sc.dur}ms` }}>
              <i key={n === i ? `p${i}` : "x"} />
            </div>
          ))}
        </div>

        {/* controls */}
        <div className="absolute inset-x-4 bottom-3 z-10 flex items-center justify-between sm:bottom-[calc(5%+10px)]">
          <div className="flex items-center gap-2">
            <button aria-label={playing ? "Pause" : "Play"} onClick={() => (ended ? go(0) : setPlaying((p) => !p))} className="grid h-11 w-11 place-items-center rounded-full bg-white/15 text-lg text-white backdrop-blur transition hover:bg-sun hover:text-black">
              {ended ? "↻" : playing ? "❚❚" : "▶"}
            </button>
            <button aria-label="Previous scene" onClick={() => go(i - 1)} className="grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/30">‹</button>
            <button aria-label="Next scene" onClick={() => go(i + 1)} className="grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/30">›</button>
          </div>
          <span className="hidden text-xs uppercase tracking-[.3em] text-white/70 sm:block">One Bite · The Commercial</span>
        </div>

        <button ref={closeBtn} onClick={onClose} aria-label="Close commercial" className="absolute right-3 top-6 z-20 grid h-11 w-11 place-items-center rounded-full bg-black/60 text-xl text-white backdrop-blur transition hover:bg-sun hover:text-black sm:right-5 sm:top-[calc(5%+26px)]">✕</button>
      </div>
    </div>
  );
}
