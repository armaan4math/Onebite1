import { useState, type FormEvent, type ReactNode } from "react";
import { BRAND, STATES } from "../lib/data";
import { cn } from "./ui";

interface Values { name: string; phone: string; email: string; city: string; state: string; budget: string; exp: string; msg: string; consent: boolean }
const empty: Values = { name: "", phone: "", email: "", city: "", state: "", budget: "", exp: "", msg: "", consent: false };

function validate(v: Values, compact: boolean) {
  const e: Partial<Record<keyof Values, string>> = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^(\+?91[\s-]?)?[6-9]\d{9}$/.test(v.phone.replace(/\s|-/g, ""))) e.phone = "Enter a valid 10-digit Indian mobile number.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = "Enter a valid email address.";
  if (v.city.trim().length < 2) e.city = "Tell us your preferred city.";
  if (!v.budget) e.budget = "Select an investment budget.";
  if (!compact && !v.state) e.state = "Select a state.";
  if (!v.consent) e.consent = "Please allow us to contact you.";
  return e;
}

export default function EnquiryForm({ compact = false, id }: { compact?: boolean; id?: string }) {
  const [v, setV] = useState<Values>(empty);
  const [err, setErr] = useState<Partial<Record<keyof Values, string>>>({});
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    setV((o) => ({ ...o, [k]: val }));
    if (err[k]) setErr((o) => ({ ...o, [k]: undefined }));
  };

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate(v, compact);
    setErr(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      (document.getElementById(`${id ?? "enq"}-${first}`) as HTMLElement | null)?.focus();
      return;
    }
    setBusy(true);
    // Placeholder: wire this to your CRM / e-mail endpoint.
    setTimeout(() => {
      setBusy(false);
      setDone(true);
    }, 900);
  };

  const waText = encodeURIComponent(
    `Hi One Bite team, I'd like franchise details.\nName: ${v.name}\nCity: ${v.city}${v.state ? ", " + v.state : ""}\nBudget: ${v.budget}\nPhone: ${v.phone}`,
  );

  if (done)
    return (
      <div id={id} className="card p-8 text-center sm:p-12" role="status">
        <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-sun text-5xl text-black" style={{ animation: "pop .7s cubic-bezier(.2,1.4,.3,1) both" }}>✓</div>
        <h3 className="mt-6 text-4xl">Thank you, {v.name.split(" ")[0] || "friend"}!</h3>
        <p className="mut mx-auto mt-3 max-w-md">
          Your enquiry is in. The franchise team will call you on <b className="text-ink">{v.phone}</b> to discuss {v.city || "your city"}. (Demo form — connect it to your CRM or email.)
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a className="btn btn-wa" href={`${BRAND.whatsapp}&text=${waText}`} target="_blank" rel="noreferrer">Continue on WhatsApp</a>
          <button className="btn btn-g" onClick={() => { setV(empty); setDone(false); }}>Submit another</button>
        </div>
      </div>
    );

  const field = (k: keyof Values, label: string, node: ReactNode, span?: boolean) => (
    <div key={k} className={cn("field", err[k] && "bad", span && "sm:col-span-2")}>
      <label htmlFor={`${id ?? "enq"}-${k}`}>{label}</label>
      {node}
      {err[k] && <div className="err" role="alert">{err[k]}</div>}
    </div>
  );
  const fid = (k: string) => `${id ?? "enq"}-${k}`;

  return (
    <form id={id} onSubmit={submit} noValidate className="card p-6 sm:p-9" aria-label="Franchise enquiry form">
      <h3 className="text-3xl sm:text-4xl">{compact ? "Quick enquiry" : "Franchise enquiry"}</h3>
      <p className="mut mt-1">Share your details and the team will call you.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {field("name", "Full name", (<input id={fid("name")} autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} placeholder="Your name" />))}
        {field("phone", "Mobile number", (<input id={fid("phone")} inputMode="tel" autoComplete="tel" value={v.phone} onChange={(e) => set("phone", e.target.value)} placeholder="98XXXXXXXX" />))}
        {field("email", "Email", (<input id={fid("email")} type="email" autoComplete="email" value={v.email} onChange={(e) => set("email", e.target.value)} placeholder="you@email.com" />))}
        {field("city", "Preferred city", (<input id={fid("city")} value={v.city} onChange={(e) => set("city", e.target.value)} placeholder="e.g. Lucknow" />))}
        {!compact &&
          field("state", "State", (
            <select id={fid("state")} value={v.state} onChange={(e) => set("state", e.target.value)}>
              <option value="">Select a state</option>
              {STATES.map((s) => <option key={s}>{s}</option>)}
              <option>Other</option>
            </select>
          ))}
        {field("budget", "Investment budget", (<select id={fid("budget")} value={v.budget} onChange={(e) => set("budget", e.target.value)}>
            <option value="">Select a budget</option>
            <option>₹8–9 lakh</option>
            <option>₹10–12 lakh</option>
            <option>₹13–15 lakh</option>
          </select>))}
        {!compact && (
          <>
            {field("exp", "Business experience", (<select id={fid("exp")} value={v.exp} onChange={(e) => set("exp", e.target.value)}>
                <option value="">Select (optional)</option>
                <option>First-time entrepreneur</option>
                <option>Own another business</option>
                <option>Food & beverage experience</option>
              </select>))}
            {field("msg", "Message (optional)", (<textarea id={fid("msg")} rows={3} value={v.msg} onChange={(e) => set("msg", e.target.value)} placeholder="Tell us about your site or plans…" />), true)}
          </>
        )}
      </div>
      <div className={cn("field mt-4", err.consent && "bad")}>
        <label className="!m-0 flex cursor-pointer items-start gap-3 !normal-case !tracking-normal !text-[15px] !font-medium !text-ink/85">
          <input id={fid("consent")} type="checkbox" className="!mt-1 !h-5 !w-5 !shrink-0 !p-0 accent-[#ffc61a]" checked={v.consent} onChange={(e) => set("consent", e.target.checked)} />
          I agree to be contacted by the One Bite franchise team by call, SMS or WhatsApp.
        </label>
        {err.consent && <div className="err" role="alert">{err.consent}</div>}
      </div>
      <button type="submit" disabled={busy} className="btn btn-p btn-lg mt-6 w-full disabled:opacity-70 sm:w-auto">
        {busy ? "Sending…" : <>Send enquiry <span className="arr">→</span></>}
      </button>
    </form>
  );
}
