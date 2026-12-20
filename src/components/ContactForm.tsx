"use client";

import { useState, type FormEvent } from "react";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";

const inputCls =
  "w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3.5 text-white placeholder:text-lavender/50 outline-none transition-colors focus:border-orchid";
const labelCls = "mb-2 block font-display text-[11px] font-medium tracking-[0.25em] text-lavender";

/**
 * Project brief form. Sends through WhatsApp or email when those are set in
 * src/lib/site.ts; until then it copies the brief so nothing is lost.
 */
export function ContactForm() {
  const [status, setStatus] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const brief = [
      `New project enquiry — ${SITE.name}`,
      `Name: ${data.get("name")}`,
      `Email / phone: ${data.get("contact")}`,
      `Service: ${data.get("service")}`,
      `Budget: ${data.get("budget") || "Not specified"}`,
      `Project details: ${data.get("message")}`,
    ].join("\n");

    if (SITE.whatsapp) {
      window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(brief)}`, "_blank");
      setStatus("Opening WhatsApp with your project brief…");
    } else if (SITE.email) {
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
        "New project enquiry",
      )}&body=${encodeURIComponent(brief)}`;
      setStatus("Opening your email app with your project brief…");
    } else {
      try {
        await navigator.clipboard.writeText(brief);
        setStatus(
          "Our direct contact details are being added. Your project brief has been copied — please share it with us on social media.",
        );
      } catch {
        setStatus("Our direct contact details are being added. Please reach us through our social profiles.");
      }
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-6 rounded-[28px] border border-white/[0.08] bg-[#071638] p-6 sm:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelCls}>YOUR NAME</label>
          <input id="name" name="name" required placeholder="Your name" className={inputCls} />
        </div>
        <div>
          <label htmlFor="contact" className={labelCls}>EMAIL OR PHONE</label>
          <input id="contact" name="contact" required placeholder="you@example.com" className={inputCls} />
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="service" className={labelCls}>SERVICE</label>
          <select id="service" name="service" className={`${inputCls} [&>option]:bg-[#071638]`}>
            {SERVICES.map((s) => (
              <option key={s.slug}>{s.title}</option>
            ))}
            <option>Something else</option>
          </select>
        </div>
        <div>
          <label htmlFor="budget" className={labelCls}>BUDGET (OPTIONAL)</label>
          <input id="budget" name="budget" placeholder="e.g. ₹25,000 – ₹50,000" className={inputCls} />
        </div>
      </div>
      <div>
        <label htmlFor="message" className={labelCls}>PROJECT DETAILS</label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell us about your project, goals and timeline…"
          className={inputCls}
        />
      </div>
      <button
        type="submit"
        className="inline-flex w-fit items-center gap-3 rounded-full bg-electric px-7 py-4 font-display text-sm font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-orchid hover:text-obsidian"
      >
        Send project brief →
      </button>
      {status ? <p className="text-sm text-lavender">{status}</p> : null}
    </form>
  );
}
