"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useRef } from "react";
import { SERVICES, type Service } from "@/lib/services";
import { PixelIcon } from "./PixelIcon";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * What We Do — stacked cards scroll (no side scroll): each service card
 * sticks and the next slides over it, previous scales/dims behind.
 */
function ServiceCard({ s, i }: { s: Service; i: number }) {
  const enquire = () => {
    window.dispatchEvent(new CustomEvent("dc:enquire", { detail: s.title }));
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <article
      data-stack-card
      className="sticky mx-auto w-full max-w-5xl"
      style={{ top: `calc(5.75rem + ${i * 14}px)` }}
    >
      <div
        data-stack-inner
        className="relative overflow-hidden rounded-[28px] border border-white/[0.1] p-6 shadow-[0_-18px_60px_rgba(0,0,0,0.45)] sm:p-10"
        style={{
          background: `linear-gradient(150deg, ${i % 2 ? "#0a1b4d" : "#071638"} 0%, #000c3e 70%)`,
        }}
      >
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full opacity-25 blur-3xl"
          style={{ background: i % 2 ? "#22d3ee" : "#7c3aed" }} />
        <div aria-hidden className="pointer-events-none absolute inset-x-10 top-0 h-px" style={{ background: "var(--logo-gradient)" }} />
        <div className="relative grid items-center gap-6 md:grid-cols-[1fr_auto] md:gap-10">
          <div>
            <div className="flex items-center gap-4 font-display text-xs tracking-[0.25em] text-lavender">
              <span className="text-orchid">0{i + 1}</span>
              <span>/ 0{SERVICES.length}</span>
              <span className="h-px w-12 bg-white/15" aria-hidden />
              <span>WHAT WE DO</span>
            </div>
            <h3 className="mt-5 font-display text-[clamp(1.9rem,4.5vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.02em]">
              {s.title}
            </h3>
            <p className="mt-4 max-w-xl leading-relaxed text-lavender sm:text-lg">{s.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {s.tags.map((t) => (
                <li key={t} className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs text-lavender">{t}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button type="button" onClick={enquire}
                className="rounded-full px-7 py-3.5 font-display text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
                style={{ background: "var(--logo-gradient)" }}>
                Enquire →
              </button>
              <Link href={`/services/${s.slug}`}
                className="rounded-full border border-white/15 px-7 py-3.5 font-display text-sm font-semibold transition-colors hover:border-orchid hover:text-orchid">
                Learn more
              </Link>
            </div>
          </div>
          <div className="relative hidden shrink-0 md:block" aria-hidden>
            <span className="pointer-events-none absolute -top-16 right-0 select-none font-display text-[7rem] font-bold leading-none text-transparent"
              style={{ WebkitTextStroke: "1px rgba(255,255,255,0.14)" }}>
              0{i + 1}
            </span>
            <PixelIcon cubes={s.icon} />
          </div>
        </div>
      </div>
    </article>
  );
}

export function Services() {
  const section = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-sv-word]", {
          yPercent: 110, rotate: 5, duration: 1.2, ease: "expo.out", stagger: 0.08,
          scrollTrigger: { trigger: section.current, start: "top 75%" },
        });
        gsap.from("[data-sv-fade]", {
          y: 30, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.1, delay: 0.2,
          scrollTrigger: { trigger: section.current, start: "top 75%" },
        });
        gsap.to("[data-sv-ghost]", {
          xPercent: -18, ease: "none",
          scrollTrigger: { trigger: section.current, start: "top bottom", end: "bottom top", scrub: true },
        });
        const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          gsap.to(card.querySelector("[data-stack-inner]"), {
            scale: 0.9, opacity: 0.16, rotate: i % 2 ? 1.2 : -1.2, ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top 35%", scrub: true },
          });
        });
      });
    },
    { scope: section },
  );

  return (
    <section ref={section} id="services" aria-labelledby="services-title"
      className="relative z-30 overflow-clip rounded-t-[32px] border-t border-white/[0.08] bg-obsidian px-5 pb-28 pt-20 sm:px-8 md:rounded-t-[56px] md:px-10">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at 30% 20%, black 30%, transparent 75%)",
        }} />
      <div data-sv-ghost aria-hidden
        className="pointer-events-none absolute top-24 left-[2vw] select-none whitespace-nowrap font-display text-[20vw] font-bold leading-none tracking-[-0.05em] text-transparent"
        style={{ WebkitTextStroke: "1px rgba(255,255,255,0.05)" }}>
        SERVICES · SERVICES
      </div>
      <div className="relative mx-auto max-w-5xl">
        <div data-sv-fade className="flex items-center gap-4 font-display text-[11px] tracking-[0.3em] text-lavender sm:text-xs">
          <span className="text-orchid">(03)</span><span>OUR SERVICES</span>
        </div>
        <h2 id="services-title" className="mt-8 font-display text-[clamp(3rem,7.5vw,7rem)] font-bold uppercase leading-[0.9] tracking-[-0.045em]">
          {["What", "we", "do."].map((w, i) => (
            <span key={w} className="mr-[0.2em] inline-block overflow-hidden pb-[0.06em] align-top last:mr-0">
              <span data-sv-word className={`inline-block origin-bottom-left ${i === 2 ? "text-gradient" : ""}`}>{w}</span>
            </span>
          ))}
        </h2>
        <p data-sv-fade className="mt-6 max-w-xl text-base leading-relaxed text-lavender sm:text-lg">
          Six ways we help businesses look better, reach further and work smarter online. Keep scrolling — one card at a time.
        </p>
        <div className="mt-14 grid gap-6">
          {SERVICES.map((s, i) => <ServiceCard key={s.slug} s={s} i={i} />)}
        </div>
        <div className="relative mt-16 text-center">
          <p className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">Need something custom?</p>
          <p className="mt-3 text-lavender">Tell us what you have in mind and we&apos;ll shape the right solution.</p>
          <a href="#contact" className="mt-6 inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 font-display text-sm font-semibold text-obsidian transition-colors hover:bg-orchid hover:text-white">
            Talk to us →
          </a>
        </div>
      </div>
    </section>
  );
}
