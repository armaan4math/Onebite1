import { useEffect, useState, type ComponentType } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ContactCTA from "./components/ContactCTA";
import Floating from "./components/Floating";
import Splash from "./components/Splash";
import Commercial from "./components/Commercial";
import Home from "./pages/Home";
import About from "./pages/About";
import Influencers from "./pages/Influencers";
import Gallery from "./pages/Gallery";
import FranchiseModel from "./pages/FranchiseModel";
import Menu from "./pages/Menu";
import LaunchingSoon from "./pages/LaunchingSoon";
import FranchiseEnquiry from "./pages/FranchiseEnquiry";
import News from "./pages/News";
import { scrollToId, takePending, useRoute } from "./lib/router";
import { useParallaxVars } from "./lib/hooks";
import { commercial } from "./lib/bus";

const PAGES: Record<string, { C: ComponentType; title: string; cta?: { title: string; accent: string } }> = {
  "/": { C: Home, title: "One Bite — Satiate Your Crave | Premium Fast-Food Franchise India" },
  "/about": { C: About, title: "About us | One Bite" },
  "/influencers": { C: Influencers, title: "Influencers | One Bite" },
  "/gallery": { C: Gallery, title: "Gallery | One Bite" },
  "/franchise-model": { C: FranchiseModel, title: "Franchise Model & ROI | One Bite", cta: { title: "Ready to own a", accent: "One Bite?" } },
  "/menu": { C: Menu, title: "Menu — 125+ Varieties | One Bite" },
  "/launching-soon": { C: LaunchingSoon, title: "Launching Soon | One Bite" },
  "/franchise-enquiry": { C: FranchiseEnquiry, title: "Franchise Enquiry | One Bite", cta: { title: "Prefer a quick", accent: "chat?" } },
  "/news": { C: News, title: "News / Blogs | One Bite" },
};

export default function App() {
  const { path } = useRoute();
  const [ad, setAd] = useState(false);
  useParallaxVars();

  const page = PAGES[path] ?? PAGES["/"];
  const Page = page.C;

  useEffect(() => commercial.on(() => setAd(true)), []);

  // title + scroll handling on route change (deep-links to #faq / #contact supported)
  useEffect(() => {
    document.title = page.title;
    const id = takePending();
    if (id) {
      const t = window.setTimeout(() => scrollToId(id), 160);
      // settle-check: if layout shifted while smooth-scrolling, re-align once
      const t2 = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el && Math.abs(el.getBoundingClientRect().top - 86) > 14) scrollToId(id);
      }, 1500);
      return () => {
        window.clearTimeout(t);
        window.clearTimeout(t2);
      };
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [path, page.title]);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <Splash />
      <Header path={PAGES[path] ? path : "/"} />
      <main id="main" tabIndex={-1} key={path} className="outline-none" style={{ animation: "fadeIn .5s ease both" }}>
        <Page />
      </main>
      <ContactCTA title={page.cta?.title} accent={page.cta?.accent} />
      <Footer />
      <Floating />
      {ad && <Commercial onClose={() => setAd(false)} />}
    </div>
  );
}
