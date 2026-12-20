import { Floaters, Reveal, Tilt } from "./ui";
import { Link } from "../lib/router";
import { BRAND } from "../lib/data";
import { commercial } from "../lib/bus";

/** Contact call-to-action — appears at the bottom of every page (id="contact" for smooth-scroll). */
export default function ContactCTA({ title = "Own a One Bite outlet?", accent = "Let's talk." }: { title?: string; accent?: string }) {
  return (
    <section id="contact" className="sec scroll-mt-24 overflow-hidden">
      <div className="wrap">
        <Reveal dir="zoom">
          <Tilt max={3} className="relative overflow-hidden rounded-[34px] border border-sun/30 bg-[radial-gradient(90%_120%_at_85%_0%,rgba(255,198,26,.24),transparent_55%),linear-gradient(160deg,#1c1c21,#0e0e10)] p-7 shadow-[0_40px_100px_-40px_rgba(255,198,26,.35)] sm:p-12 lg:p-16">
            <Floaters
              className="!rounded-[34px] opacity-30"
              items={[
                { e: "🍔", x: "78%", y: "8%", size: 84, d: 18, rot: 12 },
                { e: "🍕", x: "90%", y: "56%", size: 64, d: 26, rot: -14 },
                { e: "🍟", x: "64%", y: "70%", size: 56, d: 14, rot: 8 },
              ]}
            />
            <div className="relative grid gap-10 lg:grid-cols-[1.25fr_.75fr] lg:items-center">
              <div>
                <div className="eb">Contact</div>
                <h2 className="h2 !text-[clamp(36px,6.6vw,76px)] leading-[.95]">
                  {title} <span className="grad">{accent}</span>
                </h2>
                <p className="lead mt-3 max-w-xl">
                  Share your details and the franchise team will call you. Prefer a quick chat? Message us on WhatsApp — we reply fast.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link to="/franchise-enquiry" className="btn btn-p btn-lg btn-pulse">Franchise enquiry <span className="arr">→</span></Link>
                  <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="btn btn-wa btn-lg">WhatsApp us</a>
                  <button onClick={() => commercial.open()} className="btn btn-g btn-lg">▶ Watch the ad</button>
                </div>
              </div>
              <ul className="grid gap-3 text-[16px]">
                {[
                  ["📞", "Phone", BRAND.phoneDisplay, BRAND.tel],
                  ["✉️", "Sales", BRAND.salesMail, `mailto:${BRAND.salesMail}`],
                  ["✉️", "General", BRAND.infoMail, `mailto:${BRAND.infoMail}`],
                  ["📍", "Office", BRAND.address, undefined],
                  ["🕙", "Hours", BRAND.hours, undefined],
                ].map(([i, l, v, h]) => (
                  <li key={l as string} className="glass flex items-center gap-4 rounded-2xl px-4 py-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sun/15 text-xl">{i}</span>
                    <span className="min-w-0">
                      <span className="block text-xs uppercase tracking-widest text-mut">{l}</span>
                      {h ? <a href={h as string} className="break-words font-semibold hover:text-sun">{v}</a> : <span className="font-semibold">{v}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Tilt>
        </Reveal>
      </div>
    </section>
  );
}
