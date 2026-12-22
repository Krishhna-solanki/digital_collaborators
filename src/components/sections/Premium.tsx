"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { ContactForm } from "@/components/ContactForm";
import { SITE } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Thin gradient scroll-progress bar pinned to the top. */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.to(bar.current, {
      scaleX: 1, ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
    });
  });
  return (
    <div aria-hidden className="fixed inset-x-0 top-0 z-[90] h-[3px] bg-white/[0.06]">
      <div ref={bar} className="h-full origin-left scale-x-0" style={{ background: "var(--logo-gradient)" }} />
    </div>
  );
}

const MARQUEE = ["Websites", "Branding", "Social Media", "SEO & Ads", "E-commerce", "Automation"];

/** Infinite marquee strip between hero and the rest of the page. */
export function Marquee() {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div aria-hidden className="relative z-20 overflow-hidden border-y border-white/[0.08] bg-[#010a2e] py-5">
      <div className="flex w-max animate-[marquee_26s_linear_infinite] items-center gap-10 pr-10">
        {[...row, ...row].map((w, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-lg font-semibold uppercase tracking-[0.14em] text-white/85">
            {w}
            <span className="size-2 rotate-45 bg-orchid" />
          </span>
        ))}
      </div>
    </div>
  );
}

const PACKAGES = [
  {
    name: "Launch",
    blurb: "For new businesses that need a strong first presence online.",
    points: ["Business website or landing page", "Logo & basic brand identity", "Google Business Profile setup", "Launch support"],
  },
  {
    name: "Grow",
    blurb: "For businesses ready to get more enquiries and sales online.",
    points: ["Everything in Launch", "Social media management", "SEO & ads management", "Monthly growth reporting"],
    featured: true,
  },
  {
    name: "Scale",
    blurb: "For growing brands that need systems, stores and automation.",
    points: ["Everything in Grow", "E-commerce store", "Business automation & integrations", "Priority support"],
  },
];

/** Launch / Grow / Scale packages — custom quote, no fixed prices. */
export function Packages() {
  const section = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-pkg-card]", {
          y: 60, opacity: 0, duration: 1.05, ease: "expo.out", stagger: 0.14,
          scrollTrigger: { trigger: section.current, start: "top 70%" },
        });
        gsap.to("[data-pkg-ghost]", {
          xPercent: 14, ease: "none",
          scrollTrigger: { trigger: section.current, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: section },
  );
  return (
    <section ref={section} id="packages" aria-labelledby="packages-title"
      className="relative overflow-clip bg-obsidian px-5 py-24 sm:px-8 md:px-10 md:py-32">
      <div data-pkg-ghost aria-hidden
        className="pointer-events-none absolute top-10 right-[2vw] select-none whitespace-nowrap font-display text-[18vw] font-bold leading-none tracking-[-0.05em] text-transparent"
        style={{ WebkitTextStroke: "1px rgba(255,255,255,0.05)" }}>
        GROW · GROW
      </div>
      <div className="relative mx-auto max-w-6xl">
        <div className="flex items-center gap-4 font-display text-[11px] tracking-[0.3em] text-lavender sm:text-xs">
          <span className="text-orchid">(07)</span><span>PACKAGES</span>
        </div>
        <h2 id="packages-title" className="mt-8 font-display text-[clamp(2.6rem,6vw,5.5rem)] font-bold uppercase leading-[0.92] tracking-[-0.04em]">
          Launch. Grow. <span className="text-gradient">Scale.</span>
        </h2>
        <p className="mt-6 max-w-xl leading-relaxed text-lavender sm:text-lg">
          Pick where you are today — every package is a custom quote shaped around your goals, no fixed price list.
        </p>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PACKAGES.map((p) => (
            <article key={p.name} data-pkg-card
              className={`relative overflow-hidden rounded-[28px] border p-8 ${p.featured ? "border-orchid/50 bg-[#0a1b4d]" : "border-white/[0.09] bg-[#071638]"}`}>
              {p.featured ? (
                <span className="absolute right-6 top-6 rounded-full px-3 py-1 font-display text-[10px] font-semibold tracking-[0.2em] text-white" style={{ background: "var(--logo-gradient)" }}>
                  POPULAR
                </span>
              ) : null}
              <h3 className="font-display text-3xl font-bold tracking-tight">{p.name}</h3>
              <p className="mt-3 leading-relaxed text-lavender">{p.blurb}</p>
              <ul className="mt-7 space-y-3 text-sm text-lavender">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span className="mt-0.5 text-orchid" aria-hidden>✓</span>{pt}
                  </li>
                ))}
              </ul>
              <p className="mt-8 font-display text-xs tracking-[0.25em] text-lavender">CUSTOM QUOTE</p>
              <a href="#contact"
                className={`mt-4 inline-flex rounded-full px-7 py-3.5 font-display text-sm font-semibold transition-transform hover:scale-[1.03] ${p.featured ? "text-white" : "border border-white/15 hover:border-orchid hover:text-orchid"}`}
                style={p.featured ? { background: "var(--logo-gradient)" } : undefined}>
                Start with {p.name} →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Contact section: simple email form + direct contact details. */
export function ContactSection() {
  const section = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-contact-fade]", {
          y: 40, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.12,
          scrollTrigger: { trigger: section.current, start: "top 72%" },
        });
      });
    },
    { scope: section },
  );
  return (
    <section ref={section} id="contact" aria-labelledby="contact-title"
      className="relative overflow-clip bg-[#010a2e] px-5 py-24 sm:px-8 md:px-10 md:py-32">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-0 size-[480px] rounded-full bg-electric/20 blur-[140px]" />
      <div aria-hidden className="pointer-events-none absolute -right-40 bottom-0 size-[480px] rounded-full bg-orchid/15 blur-[140px]" />
      <div className="relative mx-auto max-w-6xl">
        <div data-contact-fade className="flex items-center gap-4 font-display text-[11px] tracking-[0.3em] text-lavender sm:text-xs">
          <span className="text-orchid">(09)</span><span>CONTACT</span>
        </div>
        <h2 id="contact-title" className="mt-8 font-display text-[clamp(2.6rem,6vw,5.5rem)] font-bold uppercase leading-[0.92] tracking-[-0.04em]">
          Let&apos;s make it <span className="text-gradient">real.</span>
        </h2>
        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_320px]">
          <div data-contact-fade><ContactForm /></div>
          <aside data-contact-fade className="space-y-6 text-sm leading-relaxed text-lavender">
            <div className="rounded-[28px] border border-white/[0.08] bg-white/[0.02] p-6">
              <p className="font-display text-[11px] tracking-[0.3em] text-white">DIRECT CONTACT</p>
              <ul className="mt-4 space-y-3">
                <li>
                  <span className="block text-[11px] tracking-[0.25em] text-lavender/70">PHONE / WHATSAPP</span>
                  <a className="text-base text-white hover:text-orchid" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer">
                    {SITE.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <span className="block text-[11px] tracking-[0.25em] text-lavender/70">EMAIL</span>
                  <a className="break-all text-base text-white hover:text-orchid" href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </li>
                <li>
                  <span className="block text-[11px] tracking-[0.25em] text-lavender/70">LINKEDIN</span>
                  <a className="text-base text-white hover:text-orchid" href="https://www.linkedin.com/company/digital-collaborators/" target="_blank" rel="noreferrer">
                    Digital Collaborators
                  </a>
                </li>
              </ul>
            </div>
            <div className="rounded-[28px] border border-white/[0.08] bg-white/[0.02] p-6">
              <p className="font-display text-[11px] tracking-[0.3em] text-white">WHAT HAPPENS NEXT</p>
              <ol className="mt-4 list-decimal space-y-2 pl-5">
                <li>We read your message and goals.</li>
                <li>We suggest the right package and timeline.</li>
                <li>We design, build and launch — together.</li>
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
