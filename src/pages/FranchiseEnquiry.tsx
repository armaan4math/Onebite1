import EnquiryForm from "../components/EnquiryForm";
import { FaqSection } from "../components/sections";
import { PageHero, Reveal, Tilt } from "../components/ui";
import { BRAND } from "../lib/data";

export default function FranchiseEnquiry() {
  return (
    <>
      <PageHero
        crumb="Franchise Enquiry"
        eyebrow="Franchise enquiry"
        line1="Let's open your"
        line2="One Bite."
        sub="Are you interested in a One Bite franchise? Share your details and the franchise team will call you — usually within one working day."
        img={9951885}
        items={[
          { e: "📞", x: "74%", y: "22%", size: 64, d: 24, rot: 10 },
          { e: "🍔", x: "90%", y: "58%", size: 70, d: 18, rot: -12 },
          { e: "🍕", x: "60%", y: "76%", size: 56, d: 30, rot: 8 },
        ]}
        aside={
          <div className="grid grid-cols-3 gap-3 text-center">
            {[["400+", "outlets"], ["125+", "varieties"], ["2 mo", "support"]].map(([a, b]) => (
              <div key={b} className="glass rounded-2xl p-4"><div className="font-display text-3xl text-sun">{a}</div><div className="mut text-xs uppercase tracking-wider">{b}</div></div>
            ))}
          </div>
        }
      />

      <section className="sec !pt-4">
        <div className="wrap grid gap-10 lg:grid-cols-[1.15fr_.85fr]">
          <Reveal dir="left"><EnquiryForm id="enquiry" /></Reveal>

          <div className="grid content-start gap-6">
            <Reveal dir="right">
              <Tilt className="card p-7">
                <div className="eb !text-xs">What happens next</div>
                <ol className="z1 mt-5 grid gap-5">
                  {[
                    ["We call you", "A franchise manager reaches out to understand your goals."],
                    ["You get the pack", "Cost breakup, terms and timelines — in writing."],
                    ["We survey your site", "Our surveyors visit the properties you shortlist."],
                    ["Sign & launch", "Setup, two months of training and a grand opening."],
                  ].map(([t, d], i) => (
                    <li key={t} className="flex gap-4">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-sun/50 bg-sun/10 font-display text-lg text-sun">{i + 1}</span>
                      <span><b className="block text-lg">{t}</b><span className="mut text-[15px]">{d}</span></span>
                    </li>
                  ))}
                </ol>
              </Tilt>
            </Reveal>

            <Reveal dir="right" delay={100}>
              <div className="card p-7">
                <div className="eb !text-xs">Prefer to talk?</div>
                <a href={BRAND.tel} className="mt-3 block font-display text-4xl text-sun hover:underline">{BRAND.phoneDisplay}</a>
                <p className="mut mb-0 mt-1 text-sm">{BRAND.hours}</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="btn btn-wa">WhatsApp</a>
                  <a href={`mailto:${BRAND.salesMail}`} className="btn btn-g">Email sales</a>
                </div>
                <p className="mut mb-0 mt-4 text-sm">📍 {BRAND.address}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FaqSection />
    </>
  );
}
