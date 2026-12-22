"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { finishIntro, heroState, onSceneReady } from "@/lib/heroState";
import { LOGO_ICON, SITE } from "@/lib/site";

const SEGMENTS = 28;
const COVER_COLS = 12; // pixel tiles over the DC mark (≈ 9:8)
const COVER_ROWS = 11;
const MIN_SHOW_MS = 1350; // let the mark land and breathe before entry
const MAX_WAIT_MS = 3000; // never block the page longer than this, scene or not

/**
 * Preloader, kept deliberately cheap so it never lags:
 * one canvas paints the pixel-tile backdrop (no hundreds of DOM tiles),
 * progress only touches styles that actually change, and the exit is a
 * single canvas dissolve that overlaps the hero entry — a calm ~2.6s
 * entry instead of waiting on the 3D scene.
 */
export function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const cover = useRef<HTMLDivElement>(null);
  const pct = useRef<HTMLSpanElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const skipRef = useRef<(() => void) | null>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = root.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const ctx2d = cv.getContext("2d");
    if (!ctx2d) {
      finishIntro();
      setGone(true);
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // lock scroll (touch included) until the curtain opens
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";

    /* ---- pixel-tile backdrop on one canvas ---- */
    const tile = window.innerWidth < 768 ? 56 : 88;
    const cols = Math.ceil(window.innerWidth / tile);
    const rows = Math.ceil(window.innerHeight / tile);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    cv.width = Math.round(cols * tile * dpr);
    cv.height = Math.round(rows * tile * dpr);
    cv.style.width = `${cols * tile}px`;
    cv.style.height = `${rows * tile}px`;
    ctx2d.scale(dpr, dpr);

    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const maxD = Math.hypot(cx, cy);
    const tileDelay = new Float32Array(cols * rows);
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const d = Math.hypot((x + 0.5) * tile - cx, (y + 0.5) * tile - cy) / maxD;
        tileDelay[y * cols + x] = d * 0.5 + Math.random() * 0.05;
      }
    }

    const paintTiles = (exitT: number) => {
      // exitT: 0 = fully covered, 1 = fully dissolved
      ctx2d.clearRect(0, 0, cols * tile, rows * tile);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          const local = Math.min(1, Math.max(0, (exitT - tileDelay[i]) / 0.42));
          if (local >= 1) continue;
          const shrink = local * local;
          const inset = (tile * shrink) / 2;
          if (local > 0) {
            // flash brand violet → cyan as the tile dissolves
            const t = (x / cols + (rows - y) / rows) / 2;
            const r = Math.round(124 + (6 - 124) * t);
            const g = Math.round(58 + (182 - 58) * t);
            const b = Math.round(237 + (212 - 237) * t);
            ctx2d.fillStyle = `rgb(${r},${g},${b})`;
          } else {
            ctx2d.fillStyle = "#010a2e";
          }
          ctx2d.fillRect(x * tile + inset + 0.5, y * tile + inset + 0.5, tile - inset * 2 - 1, tile - inset * 2 - 1);
        }
      }
    };
    paintTiles(0);

    /* ---- progress: cover tiles uncover + segment bar, change-only writes ---- */
    const counter = { v: 0 };
    const segs = Array.from(bar.current?.children ?? []) as HTMLElement[];
    const coverCells = Array.from(cover.current?.children ?? []) as HTMLElement[];
    const thresholds = coverCells.map((_, i) => {
      const col = i % COVER_COLS;
      return 2 + ((col / COVER_COLS) * 0.65 + Math.random() * 0.35) * 94;
    });
    const coverOn = new Array<boolean>(coverCells.length).fill(false);
    let litCount = -1;
    const render = () => {
      for (let i = 0; i < coverCells.length; i++) {
        const on = counter.v >= thresholds[i];
        if (on !== coverOn[i]) {
          coverOn[i] = on;
          coverCells[i].style.opacity = on ? "0" : "1";
          coverCells[i].style.transform = on ? "scale(0.4) rotate(45deg)" : "scale(1)";
        }
      }
      if (pct.current) pct.current.textContent = `${Math.round(counter.v)}%`;
      if (ring.current) {
        const c = 2 * Math.PI * 46;
        ring.current.style.strokeDashoffset = `${c * (1 - counter.v / 100)}`;
      }
      const lit = Math.round((counter.v / 100) * segs.length);
      if (lit !== litCount) {
        litCount = lit;
        segs.forEach((s, i) => {
          s.style.opacity = i < lit ? "1" : "0.12";
        });
      }
    };
    render();

    let ready = false;
    let minShown = false;
    let exiting = false;
    let raf = 0;

    const exit = () => {
      if (exiting) return;
      exiting = true;
      html.style.overflow = prevOverflow;

      if (reduced) {
        gsap.to(el, {
          opacity: 0,
          duration: 0.25,
          ease: "power1.out",
          onComplete: () => setGone(true),
        });
        gsap.to(heroState, { intro: 1, duration: 0.01 });
        finishIntro();
        return;
      }

      // hero entry overlaps the dissolve so there is no dead frame or jump
      gsap.to(heroState, { intro: 1, duration: 2.6, ease: "sine.inOut", delay: 0.15 });
      gsap.to(counter, { v: 100, duration: 0.55, ease: "power2.inOut", onUpdate: render });
      gsap.to(content.current, { y: -18, opacity: 0, duration: 0.7, ease: "power2.inOut" });
      gsap.delayedCall(0.35, finishIntro);

      const t0 = performance.now();
      const DISSOLVE_MS = 1250;
      const step = () => {
        const t = Math.min(1, (performance.now() - t0) / DISSOLVE_MS);
        paintTiles(t * t * (3 - 2 * t)); // smoothstep: gentle start and landing
        if (t < 1) {
          raf = requestAnimationFrame(step);
        } else {
          setGone(true);
        }
      };
      raf = requestAnimationFrame(step);
    };
    skipRef.current = () => { ready = true; minShown = true; exit(); };
    const maybeExit = () => {
      if (ready && minShown) exit();
    };

    const progressTween = gsap.to(counter, {
      v: 88,
      duration: reduced ? 0.01 : 1.45,
      ease: "power2.inOut",
      onUpdate: render,
    });
    const markTween = gsap.from("[data-loader-mark]", {
      opacity: 0,
      scale: 0.97,
      duration: 0.9,
      ease: "power2.out",
    });
    const lineTween = gsap.from("[data-loader-line]", {
      yPercent: 120,
      duration: 1.05,
      ease: "power3.out",
      stagger: 0.1,
      delay: 0.15,
    });

    const minTimer = setTimeout(
      () => {
        minShown = true;
        maybeExit();
      },
      reduced ? 120 : MIN_SHOW_MS,
    );
    const capTimer = setTimeout(() => {
      ready = true;
      minShown = true;
      exit();
    }, MAX_WAIT_MS);
    const off = onSceneReady(() => {
      ready = true;
      maybeExit();
    });

    return () => {
      off();
      clearTimeout(minTimer);
      clearTimeout(capTimer);
      if (raf) cancelAnimationFrame(raf);
      progressTween.kill();
      markTween.kill();
      lineTween.kill();
      html.style.overflow = prevOverflow;
    };
  }, []);

  if (gone) return null;

  return (
    <div
      ref={root}
      role="status"
      aria-label="Loading Digital Collaborators"
      className="fixed inset-0 z-[100] cursor-pointer overflow-hidden bg-obsidian"
      onClick={() => skipRef.current?.()}
      title="Tap to skip"
    >
      <canvas ref={canvas} aria-hidden className="absolute left-0 top-0" />

      <div ref={content} className="relative z-10 flex h-full flex-col justify-between p-5 will-change-transform sm:p-8 md:p-10">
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
            <svg aria-hidden viewBox="0 0 100 100" className="absolute left-1/2 top-1/2 w-[min(62vw,300px)] -translate-x-1/2 -translate-y-1/2 -rotate-90">
              <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
              <circle ref={ring} cx="50" cy="50" r="46" fill="none" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 46} strokeDashoffset={2 * Math.PI * 46} />
            </svg>
            <div
              className="absolute inset-[30%] -z-10 rounded-full opacity-25 blur-2xl"
              style={{ background: "var(--logo-gradient)" }}
            />
            <div className="relative">
              {/* the logo's DC mark */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={LOGO_ICON}
                alt={SITE.name}
                width={618}
                height={478}
                fetchPriority="high"
                className="h-auto w-[min(40vw,190px)]"
              />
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
                    className="bg-[#010a2e] transition-[opacity,transform] duration-[450ms] ease-out"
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
                className="h-[6px] flex-1 rounded-[1px]"
                style={{
                  opacity: 0.12,
                  background: `color-mix(in oklab, #7c3aed ${100 - (i / (SEGMENTS - 1)) * 100}%, #06b6d4)`,
                }}
              />
            ))}
          </div>
          <div className="mt-4 flex items-center justify-center gap-5 font-display text-[11px] tracking-[0.3em] text-lavender">
            <span ref={pct} className="text-orchid">0%</span>
            <span aria-hidden className="size-1 rotate-45 bg-electric" />
            <span>TAP TO SKIP</span>
          </div>
        </div>
      </div>
    </div>
  );
}
