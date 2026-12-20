import { useEffect, useState } from "react";
import Logo from "./Logo";

/** Brand intro: animated logo reveal. Plays once per session, click to skip. */
export default function Splash() {
  const [show, setShow] = useState(() => {
    try {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      return !reduce && !sessionStorage.getItem("ob-splash");
    } catch {
      return false;
    }
  });
  const [out, setOut] = useState(false);

  useEffect(() => {
    if (!show) return;
    document.body.style.overflow = "hidden";
    const a = setTimeout(() => setOut(true), 2500);
    const b = setTimeout(() => finish(), 3200);
    function finish() {
      try { sessionStorage.setItem("ob-splash", "1"); } catch { /* ignore */ }
      document.body.style.overflow = "";
      setShow(false);
    }
    return () => {
      clearTimeout(a);
      clearTimeout(b);
      document.body.style.overflow = "";
    };
  }, [show]);

  if (!show) return null;
  return (
    <div className={`splash ${out ? "out" : ""}`} onClick={() => setOut(true)} role="presentation" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,198,26,.2),transparent_55%)]" />
      <div className="relative flex flex-col items-center gap-7 px-6">
        <div className="logo-glow" style={{ animation: "pop 1.1s cubic-bezier(.2,1.3,.3,1) both, glowPulse 3.2s ease-in-out 1s infinite" }}>
          <Logo size="min(72vw, 330px)" animated />
        </div>
        <p className="m-0 font-display text-[clamp(18px,4vw,26px)] uppercase tracking-[.42em] text-sun" style={{ animation: "up .9s ease 1.1s both" }}>
          Satiate your crave
        </p>
        <div className="splash-bar"><i /></div>
      </div>
    </div>
  );
}
