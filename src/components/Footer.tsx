import type { ReactNode } from "react";
import Logo from "./Logo";
import { Link, NAV, SectionLink } from "../lib/router";
import { BRAND } from "../lib/data";

const Social = ({ href, label, children }: { href: string; label: string; children: ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    aria-label={label}
    className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink transition-all hover:-translate-y-1 hover:border-sun hover:bg-sun hover:text-black"
  >
    {children}
  </a>
);

export default function Footer() {
  return (
    <footer className="relative border-t border-line bg-[#070708]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sun to-transparent opacity-60" />
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
        <div>
          <Link to="/" aria-label="One Bite home" className="inline-block">
            <Logo size={118} />
          </Link>
          <p className="mut mt-5 max-w-xs text-[15px]">
            Burgers, pizzas, loaves and wraps made fresh — veg and non-veg for everyone. Eat at One Bite, or own an outlet with a clear process behind you.
          </p>
          <div className="mt-5 flex gap-3">
            <Social href={BRAND.instagram} label="One Bite on Instagram">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
            </Social>
            <Social href={BRAND.facebook} label="One Bite on Facebook">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.2C16.7 2.1 15.8 2 14.8 2 12.5 2 11 3.4 11 6v2.5H8.5V12H11v10h3V12h2.4l.4-3.5H14Z" /></svg>
            </Social>
            <Social href={BRAND.youtube} label="One Bite on YouTube">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z" /></svg>
            </Social>
            <Social href={BRAND.whatsapp} label="Chat on WhatsApp">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 1-2.2.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2 1.3 2.3 1.4.3.2.5.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.1Z" /></svg>
            </Social>
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-lg text-sun">Explore</h4>
          <ul className="grid gap-2 text-[15px]">
            {NAV.map((n) => (
              <li key={n.path}>
                <Link to={n.path} className="text-ink/80 transition-colors hover:text-sun">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-lg text-sun">Franchise</h4>
          <ul className="grid gap-2 text-[15px]">
            <li><Link to="/franchise-model" className="text-ink/80 hover:text-sun">Franchise model & ROI</Link></li>
            <li><Link to="/franchise-enquiry" className="text-ink/80 hover:text-sun">Apply for a franchise</Link></li>
            <li><Link to="/launching-soon" className="text-ink/80 hover:text-sun">New outlets opening</Link></li>
            <li><SectionLink id="faq" fallback="/" className="text-ink/80 hover:text-sun">FAQ</SectionLink></li>
            <li><SectionLink id="contact" fallback="/" className="text-ink/80 hover:text-sun">Contact us</SectionLink></li>
          </ul>
          <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="btn btn-wa mt-6 !min-h-[44px] !text-[15px]">WhatsApp the team</a>
        </div>

        <div>
          <h4 className="mb-4 text-lg text-sun">Contact</h4>
          <ul className="grid gap-3 text-[15px] text-ink/80">
            <li><span className="text-mut">Franchise enquiry</span><br /><a className="text-lg font-semibold text-ink hover:text-sun" href={BRAND.tel}>{BRAND.phoneDisplay}</a></li>
            <li><span className="text-mut">Sales</span><br /><a className="hover:text-sun" href={`mailto:${BRAND.salesMail}`}>{BRAND.salesMail}</a></li>
            <li><span className="text-mut">General</span><br /><a className="hover:text-sun" href={`mailto:${BRAND.infoMail}`}>{BRAND.infoMail}</a></li>
            <li><span className="text-mut">Office</span><br />{BRAND.address}</li>
            <li><span className="text-mut">Hours</span><br />{BRAND.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="wrap flex flex-col items-start justify-between gap-2 py-6 text-[13px] text-mut sm:flex-row sm:items-center">
          <p className="m-0">© {new Date().getFullYear()} One Bite · Satiate your crave. All rights reserved.</p>
          <p className="m-0 max-w-xl sm:text-right">
            Concept redesign with placeholder content & stock photography. Investment and return figures are indicative and to be confirmed by the brand; returns are never guaranteed.
          </p>
        </div>
      </div>
    </footer>
  );
}
