import { useEffect, useState, type AnchorHTMLAttributes, type MouseEvent } from "react";

export const NAV = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About us" },
  { path: "/influencers", label: "Influencers" },
  { path: "/gallery", label: "Gallery" },
  { path: "/franchise-model", label: "Franchise Model" },
  { path: "/menu", label: "Menu" },
  { path: "/launching-soon", label: "Launching Soon" },
  { path: "/franchise-enquiry", label: "Franchise Enquiry" },
  { path: "/news", label: "News / Blogs" },
] as const;

function readHash() {
  const raw = window.location.hash.replace(/^#/, "");
  const [path, query = ""] = raw.split("?");
  return { path: path.startsWith("/") ? path : "/", query };
}

export function useRoute() {
  const [route, setRoute] = useState(readHash);
  useEffect(() => {
    const on = () => setRoute(readHash());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}

/* ---- smooth scrolling to in-page sections (FAQ, Contact …) ------------- */
let pendingId: string | null = null;
export const takePending = () => {
  const p = pendingId;
  pendingId = null;
  return p;
};

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  const offset = window.innerWidth < 1180 ? 78 : 86;
  const y = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  return true;
}

/** Scroll to a section on the current page, or go to `fallback` page first and scroll there. */
export function jumpTo(id: string, fallback = "/") {
  if (scrollToId(id)) return;
  pendingId = id;
  window.location.hash = fallback;
}

export function navigate(to: string) {
  window.location.hash = to;
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { to: string };

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    const cur = readHash();
    if (cur.path === to.split("?")[0] && !to.includes("?")) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  return (
    <a href={`#${to}`} onClick={handle} {...rest}>
      {children}
    </a>
  );
}

/** Anchor that smooth-scrolls to a section id (works from any page). */
export function SectionLink({
  id,
  fallback = "/",
  onClick,
  children,
  ...rest
}: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { id: string; fallback?: string }) {
  return (
    <a
      href={`#${fallback}`}
      onClick={(e) => {
        e.preventDefault();
        onClick?.(e);
        jumpTo(id, fallback);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
