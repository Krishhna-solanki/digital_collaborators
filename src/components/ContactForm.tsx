"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";

const inputCls =
  "w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3.5 text-white placeholder:text-lavender/50 outline-none transition-colors focus:border-orchid";
const labelCls = "mb-2 block font-display text-[11px] font-medium tracking-[0.25em] text-lavender";
const errCls = "mt-2 text-sm text-rose-300";
type Errors = Partial<Record<"name" | "phone" | "email" | "service" | "message", string>>;

/** Simple contact form: one Send button -> email app prefilled -> thank-you. */
export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [service, setService] = useState(() => {
    if (typeof window === "undefined") return "";
    const q = new URLSearchParams(window.location.search).get("service");
    return SERVICES.find((x) => x.slug === q || x.title === q)?.title ?? "";
  });
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const onEnquire = (e: Event) => {
      const t = (e as CustomEvent<string>).detail;
      if (t) setService(t);
    };
    window.addEventListener("dc:enquire", onEnquire);
    return () => window.removeEventListener("dc:enquire", onEnquire);
  }, []);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const svc = String(data.get("service") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const next: Errors = {};
    if (!name) next.name = "Please enter your name.";
    if (!phone) next.phone = "Please enter your phone / WhatsApp number.";
    else if (phone.replace(/\D/g, "").length < 10) next.phone = "Please enter a valid phone number.";
    if (!email) next.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Please enter a valid email address.";
    if (!svc) next.service = "Please choose a service.";
    if (!message) next.message = "Please tell us a little about your project.";
    setErrors(next);
    if (Object.keys(next).length) return;
    const subject = `New enquiry from ${name} — ${SITE.name}`;
    const body = [`Name: ${name}`, `Phone / WhatsApp: ${phone}`, `Email: ${email}`, `Service: ${svc}`, "", message].join("\n");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="grid place-items-center rounded-[28px] border border-orchid/30 bg-[#071638] p-10 text-center sm:p-14" role="status">
        <span className="grid size-16 place-items-center rounded-full border border-orchid/40 bg-orchid/10 text-3xl text-orchid" aria-hidden>✓</span>
        <h3 className="mt-6 font-display text-3xl font-bold tracking-tight">Thank you!</h3>
        <p className="mt-3 max-w-md leading-relaxed text-lavender">
          Your message is ready in your email app — just press send there and we&apos;ll get back to you soon.
        </p>
        <button type="button" onClick={() => { setSent(false); setErrors({}); }}
          className="mt-8 rounded-full border border-white/15 px-6 py-3 font-display text-sm font-semibold transition-colors hover:border-orchid hover:text-orchid">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="grid gap-6 rounded-[28px] border border-white/[0.08] bg-[#071638] p-6 sm:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelCls}>YOUR NAME</label>
          <input id="name" name="name" placeholder="Your name" className={inputCls} aria-invalid={!!errors.name} />
          {errors.name ? <p className={errCls}>{errors.name}</p> : null}
        </div>
        <div>
          <label htmlFor="phone" className={labelCls}>PHONE / WHATSAPP</label>
          <input id="phone" name="phone" type="tel" placeholder="+91 98765 43210" className={inputCls} aria-invalid={!!errors.phone} />
          {errors.phone ? <p className={errCls}>{errors.phone}</p> : null}
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className={labelCls}>EMAIL</label>
          <input id="email" name="email" type="email" placeholder="you@example.com" className={inputCls} aria-invalid={!!errors.email} />
          {errors.email ? <p className={errCls}>{errors.email}</p> : null}
        </div>
        <div>
          <label htmlFor="service" className={labelCls}>SERVICE</label>
          <select id="service" name="service" value={service} onChange={(e) => setService(e.target.value)}
            className={`${inputCls} [&>option]:bg-[#071638]`} aria-invalid={!!errors.service}>
            <option value="">Choose a service</option>
            {SERVICES.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
            <option value="Something else">Something else</option>
          </select>
          {errors.service ? <p className={errCls}>{errors.service}</p> : null}
        </div>
      </div>
      <div>
        <label htmlFor="message" className={labelCls}>YOUR MESSAGE</label>
        <textarea id="message" name="message" rows={5} placeholder="Tell us about your project, goals and timeline…" className={inputCls} aria-invalid={!!errors.message} />
        {errors.message ? <p className={errCls}>{errors.message}</p> : null}
      </div>
      <button type="submit" className="inline-flex w-fit items-center gap-3 rounded-full px-9 py-4 font-display text-sm font-semibold uppercase tracking-[0.14em] text-white transition-transform hover:scale-[1.03]" style={{ background: "var(--logo-gradient)" }}>
        Send →
      </button>
    </form>
  );
}
