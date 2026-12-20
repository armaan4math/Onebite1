import { useEffect, useState } from "react";
import Logo from "./Logo";
import { Link, NAV, SectionLink, jumpTo } from "../lib/router";
import { useScrollY } from "../lib/hooks";
import { BRAND } from "../lib/data";
import { cn } from "./ui";

export default function Header({ path }: { path: string }) {
  const { scrolled, progress } = useScrollY(12);
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <>
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }} className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[300] focus:rounded-lg focus:bg-sun focus:px-4 focus:py-2 focus:text-black">
        Skip to content
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
          scrolled || open ? "border-line bg-[rgba(10,10,11,.92)] shadow-[0_10px_34px_rgba(0,0,0,.5)] backdrop-blur-xl" : "border-transparent bg-[rgba(10,10,11,.35)] backdrop-blur-md",
        )}
      >
        <div className="mx-auto flex max-w-[1340px] items-center gap-3 px-4 sm:px-6" style={{ height: scrolled ? 64 : 78, transition: "height .3s" }}>
          <Link to="/" aria-label="One Bite — home" className="group relative z-10 shrink-0">
            <span className="block transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
              <Logo size={scrolled ? 48 : 58} />
            </span>
          </Link>

          <nav id="nav" aria-label="Main" className="ml-auto hidden items-center min-[1180px]:flex">
            {NAV.map((n) => {
              const active = path === n.path;
              return (
                <Link
                  key={n.path}
                  to={n.path}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group relative whitespace-nowrap px-[9px] py-2.5 text-[13.5px] font-semibold transition-colors min-[1300px]:px-[11px] min-[1300px]:text-[14.5px]",
                    active ? "text-sun" : "text-ink hover:text-sun",
                  )}
                >
                  {n.label}
                  <span className={cn("absolute inset-x-[9px] bottom-1 h-[2px] origin-left bg-sun transition-transform duration-300 min-[1300px]:inset-x-[11px]", active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")} />
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2 min-[1180px]:ml-2">
            <SectionLink id="faq" fallback="/" className="hidden px-2 py-2 text-[14px] font-semibold text-mut transition-colors hover:text-sun min-[1360px]:block">
              FAQ
            </SectionLink>
            <SectionLink id="contact" fallback="/" className="btn btn-p hidden !min-h-[44px] !px-5 !py-2 !text-[15px] sm:inline-flex">
              Contact
            </SectionLink>
            <button
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
              className="relative grid h-12 w-12 place-items-center rounded-xl bg-sun text-black min-[1180px]:hidden"
            >
              <span className="sr-only">Menu</span>
              <span className={cn("absolute h-[2.5px] w-6 rounded bg-black transition-all duration-300", open ? "rotate-45" : "-translate-y-2")} />
              <span className={cn("absolute h-[2.5px] w-6 rounded bg-black transition-all duration-300", open && "opacity-0")} />
              <span className={cn("absolute h-[2.5px] w-6 rounded bg-black transition-all duration-300", open ? "-rotate-45" : "translate-y-2")} />
            </button>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-gradient-to-r from-sun to-sun2" style={{ transform: `scaleX(${progress})` }} />
      </header>

      {/* mobile drawer */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-40 overflow-y-auto bg-[#0a0a0b] px-6 pb-10 pt-[92px] transition-all duration-300 min-[1180px]:hidden",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0",
        )}
      >
        <nav aria-label="Mobile" className="mx-auto flex max-w-xl flex-col">
          {NAV.map((n, i) => (
            <Link
              key={n.path}
              to={n.path}
              aria-current={path === n.path ? "page" : undefined}
              className={cn("flex min-h-[54px] items-center justify-between border-b border-line font-display text-[22px] uppercase tracking-wide transition-all duration-500", path === n.path ? "text-sun" : "text-ink")}
              style={{ transitionDelay: open ? `${i * 40}ms` : "0ms", transform: open ? "none" : "translateX(-20px)", opacity: open ? 1 : 0 }}
            >
              {n.label}
              <span className="text-sun">→</span>
            </Link>
          ))}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <SectionLink id="faq" fallback="/" onClick={() => setOpen(false)} className="btn btn-g">FAQ</SectionLink>
            <button className="btn btn-p" onClick={() => { setOpen(false); setTimeout(() => jumpTo("contact", "/"), 350); }}>Contact</button>
          </div>
          <a href={BRAND.tel} className="btn btn-g mt-3">📞 {BRAND.phoneDisplay}</a>
        </nav>
      </div>
    </>
  );
}
