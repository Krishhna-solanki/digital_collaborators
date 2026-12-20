"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { finishIntro, heroState, onSceneReady } from "@/lib/heroState";
import { LOGO_ICON, SITE } from "@/lib/site";

const COLS = 28;
const ROWS = 18;
const MAX_WAIT_MS = 6000; // never block the page longer than this
const SEGMENTS = 28;
const COVER_COLS = 12; // pixel tiles over the D mark (≈ 9:8)
const COVER_ROWS = 11;

/**
 * Preloader: pixel tiles uncover the logo (and a pixel-block bar fills)
 * while the 3D scene compiles, then the screen
 * breaks into pixels that flash violet and cyan and dissolve outward from the centre,
 * revealing the hero as its camera flies in.
 */
export function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const cover = useRef<HTMLDivElement>(null);
  const progress = useRef({ v: 0 });
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const tiles = Array.from(el.querySelectorAll<HTMLElement>("[data-tile]"));
    const onScreen: HTMLElement[] = [];
    const delays: number[] = [];
    const cx = vw / 2;
    const cy = vh / 2;
    const maxD = Math.hypot(cx, cy);
    tiles.forEach((t) => {
      const r = t.getBoundingClientRect();
      if (r.left < vw && r.top < vh) {
        onScreen.push(t);
        const d = Math.hypot(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy) / maxD;
        delays.push(d * 0.75 + Math.random() * 0.12);
      } else {
        t.style.visibility = "hidden";
      }
    });

    const counter = progress.current;
    counter.v = 0;
    const segs = Array.from(bar.current?.children ?? []) as HTMLElement[];
    // pixel tiles covering the logo: each uncovers at its own progress threshold (left → right, jittered)
    const coverCells = Array.from(cover.current?.children ?? []) as HTMLElement[];
    const thresholds = coverCells.map((_, i) => {
      const x = i % COVER_COLS;
      return 2 + ((x / COVER_COLS) * 0.65 + Math.random() * 0.35) * 94;
    });
    const render = () => {
      coverCells.forEach((c, i) => {
        const on = counter.v >= thresholds[i];
        c.style.opacity = on ? "0" : "1";
        c.style.transform = on ? "scale(0.4) rotate(45deg)" : "scale(1)";
      });
      const lit = Math.round((counter.v / 100) * segs.length);
      segs.forEach((s, i) => {
        s.style.opacity = i < lit ? "1" : "0.12";
        s.style.transform = i === lit - 1 && counter.v < 100 ? "translateY(-3px)" : "translateY(0)";
      });
    };

    const ctx = gsap.context(() => {}, el);
    let ready = false;
    let filled = false;
    let exiting = false;

    const exit = () => {
      if (exiting) return;
      exiting = true;
      ctx.add(() => {
        const tl = gsap.timeline({ onComplete: () => setGone(true) });
        tl.to(counter, { v: 100, duration: reduced ? 0 : 0.5, ease: "power2.out", onUpdate: render })
          // hold so the last pixels land and the shine sweeps across the logo
          .to(content.current, { yPercent: -8, opacity: 0, duration: 0.55, ease: "power3.in" }, reduced ? "+=0" : "+=1")
          // hero camera starts flying in just before the pixels open
          .add(() => {
            gsap.to(heroState, { intro: 1, duration: reduced ? 0.01 : 2.8, ease: "expo.out" });
          }, "-=0.2")
          .to(
            onScreen,
            reduced
              ? { opacity: 0, duration: 0.3 }
              : {
                  keyframes: [
                    { backgroundColor: "#071638", duration: 0.14, ease: "none" },
                    { scale: 0, rotate: 45, duration: 0.55, ease: "power3.in" },
                  ],
                  stagger: (i: number) => delays[i],
                },
            "<",
          )
          .call(finishIntro, [], reduced ? "<" : "<0.6");
      });
    };
    const maybeExit = () => ready && filled && exit();

    ctx.add(() => {
      gsap.to(counter, {
        v: 86,
        duration: reduced ? 0 : 1.6,
        ease: "power2.inOut",
        onUpdate: render,
        onComplete: () => {
          filled = true;
          maybeExit();
        },
      });
      gsap.from("[data-loader-mark]", { opacity: 0, duration: 0.6, ease: "power2.out" });
      gsap.from("[data-loader-line]", { yPercent: 120, duration: 1, ease: "expo.out", stagger: 0.08, delay: 0.15 });
    });

    const off = onSceneReady(() => {
      ready = true;
      maybeExit();
    });
    const cap = setTimeout(() => {
      ready = true;
      maybeExit();
    }, MAX_WAIT_MS);

    return () => {
      off();
      clearTimeout(cap);
      ctx.revert();
    };
  }, []);

  if (gone) return null;

  return (
    <div
      ref={root}
      role="status"
      aria-label="Loading Digital Collaborators"
      className="pp-tiles fixed inset-0 z-[100] overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute left-0 top-0 grid"
        style={{ gridTemplateColumns: `repeat(${COLS}, var(--tile))`, gridAutoRows: "var(--tile)" }}
      >
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <div key={i} data-tile className="bg-obsidian" style={{ boxShadow: "0 0 0 1px #000c3e" }} />
        ))}
      </div>

      <div ref={content} className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-8 md:p-10">
        <div className="flex items-center justify-between">
          <span className="overflow-hidden font-display text-[11px] tracking-[0.3em] text-lavender">
            <span data-loader-line className="block">
              DIGITAL COLLABORATORS
            </span>
          </span>
          <span className="overflow-hidden font-display text-[11px] tracking-[0.3em] text-lavender">
            <span data-loader-line className="block">
              LOADING EXPERIENCE
            </span>
          </span>
        </div>

        <div className="grid place-items-center">
          <div data-loader-mark className="relative">
            <div
              className="absolute inset-[30%] -z-10 rounded-full opacity-30 blur-3xl"
              style={{ background: "var(--logo-gradient)" }}
            />
            <div className="relative">
              {/* the logo's DC mark */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LOGO_ICON} alt={SITE.name} className="h-auto w-[min(42vw,200px)]" />
              {/* pixel tiles that uncover the logo as loading progresses */}
              <div
                ref={cover}
                aria-hidden
                className="absolute inset-0 grid"
                style={{
                  gridTemplateColumns: `repeat(${COVER_COLS}, 1fr)`,
                  gridTemplateRows: `repeat(${COVER_ROWS}, 1fr)`,
                }}
              >
                {Array.from({ length: COVER_COLS * COVER_ROWS }, (_, i) => (
                  <span
                    key={i}
                    className="bg-obsidian transition-[opacity,transform] duration-500 ease-out"
                    style={{ boxShadow: "0 0 0 1px #000c3e" }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="flex justify-center">
            <span className="overflow-hidden font-display text-[11px] tracking-[0.3em] text-lavender">
              <span data-loader-line className="block">
                YOUR VISION. OUR DIGITAL EXPERTISE.
              </span>
            </span>
          </div>
          {/* pixel-block progress bar */}
          <div ref={bar} className="mx-auto mt-5 flex max-w-md justify-between gap-[3px]">
            {Array.from({ length: SEGMENTS }, (_, i) => (
              <span
                key={i}
                className="h-[6px] flex-1 rounded-[1px] transition-[opacity,transform] duration-300"
                style={{
                  opacity: 0.12,
                  background: `color-mix(in oklab, #7c3aed ${100 - (i / (SEGMENTS - 1)) * 100}%, #06b6d4)`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
