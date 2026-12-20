"use client";

import { useEffect, useRef } from "react";
import { heroState } from "@/lib/heroState";

// Brand gradient stops: violet #7c3aed → blue #2563eb → cyan #06b6d4
const STOPS: [number, number, number][] = [
  [124, 58, 237],
  [37, 99, 235],
  [6, 182, 212],
];
function gradient(t: number): [number, number, number] {
  const x = Math.min(1, Math.max(0, t));
  const [a, b, k] = x < 0.5 ? [STOPS[0], STOPS[1], x * 2] : [STOPS[1], STOPS[2], (x - 0.5) * 2];
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
}

/**
 * The DC mark sampled into a 28 × 24 pixel mask (digit = alpha coverage 0–9),
 * generated from public/brand/logo-icon.png. The board's own cells light up
 * through this mask, so the logo is *made of* the board's pixels instead of
 * being a flat image pasted on top of it.
 */
const LOGO_MASK = [
  "0055555555555555554200000000",
  "0089999999999999999973000000",
  "0059999999999999999999600000",
  "0018999999999999999999970000",
  "0002999999999999999999996000",
  "0000279999999999999999999300",
  "0000001333333333359999999800",
  "0000000000000000001799999930",
  "0000002333333333320189999960",
  "0000589999999999994049999980",
  "0018999999999999996019999991",
  "0079999999999999995008999992",
  "0499999999999999992008999991",
  "0899999999999999950019999990",
  "1999999988888887400059999970",
  "1999973100000000000189999950",
  "1999400000000000001899999910",
  "1993022210022222359999999600",
  "1962899992499999999999998100",
  "1917999993599999999999992000",
  "1619999993599999999999820000",
  "1319999993599999999996100000",
  "1119999992399999998520000000",
  "0002222210011111110000000000",
];
const MASK_COLS = LOGO_MASK[0].length;
const MASK_ROWS = LOGO_MASK.length;

/**
 * Interactive pixel board with the DC logo built into it: board pixels
 * assemble diagonally (bottom-left → top-right, "growth") when scrolled into
 * view, the logo cells glow in the brand gradient, and pixels light up under
 * the pointer / finger, ripple on tap, and shimmer with scroll speed.
 * One canvas, no DOM cells; the rAF loop only runs while on screen.
 */
export function PixelGrid({ className = "" }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = cv.current;
    const el = wrap.current;
    if (!canvas || !el) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const cvEl = canvas;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const N = window.innerWidth < 768 ? 34 : 42;
    const cover = new Float32Array(N * N); // logo coverage per board cell
    const energy = new Float32Array(N * N);
    const delay = new Float32Array(N * N);
    const tint = new Float32Array(N * N * 3); // precomputed gradient colour

    // Logo rect in board-cell coordinates, centred, aligned to the cell grid
    const logoW = N * 0.74;
    const logoH = (logoW * MASK_ROWS) / MASK_COLS;
    const logoX = (N - logoW) / 2;
    const logoY = (N - logoH) / 2 - N * 0.015;

    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const i = y * N + x;
        delay[i] = ((N - 1 - y + x) / (2 * N)) * 1.1 + Math.random() * 0.2;
        const mx = Math.floor(((x + 0.5 - logoX) / logoW) * MASK_COLS);
        const my = Math.floor(((y + 0.5 - logoY) / logoH) * MASK_ROWS);
        if (mx >= 0 && mx < MASK_COLS && my >= 0 && my < MASK_ROWS) {
          const c = Number(LOGO_MASK[my][mx]) / 9;
          cover[i] = c < 0.34 ? 0 : c; // crisp pixel-art edges, no stray specks
          if (cover[i] > 0) delay[i] += 0.12; // board first, logo forms into it
        }
        // logo cells take the full gradient across the mark itself
        // (violet bottom-left → cyan top-right); board cells use board coords
        const t =
          cover[i] > 0
            ? ((mx + 0.5) / MASK_COLS + (1 - (my + 0.5) / MASK_ROWS)) / 2
            : (x + (N - y)) / (2 * N);
        const [r, g, b] = gradient(t);
        tint[i * 3] = r;
        tint[i * 3 + 1] = g;
        tint[i * 3 + 2] = b;
      }
    }

    // drop isolated low-coverage cells so the mark's edge never looks eroded
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const i = y * N + x;
        if (cover[i] === 0 || cover[i] >= 0.6) continue;
        let neighbours = 0;
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++) {
            const nx = x + dx;
            const ny = y + dy;
            if ((dx || dy) && nx >= 0 && nx < N && ny >= 0 && ny < N && cover[ny * N + nx] > 0) neighbours++;
          }
        if (neighbours <= 2) cover[i] = 0;
      }
    }

    let size = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = el.clientWidth;
      canvas.width = canvas.height = Math.round(size * dpr);
      canvas.style.width = canvas.style.height = `${size}px`;
      if (reduced) drawStatic();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const pointer = { x: -99, y: -99, inside: false };
    const ripples: { x: number; y: number; t: number }[] = [];
    const toCell = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: ((e.clientX - r.left) / r.width) * N, y: ((e.clientY - r.top) / r.height) * N };
    };
    const onMove = (e: PointerEvent) => {
      const c = toCell(e);
      pointer.x = c.x;
      pointer.y = c.y;
      pointer.inside = true;
    };
    const onLeave = () => {
      pointer.inside = false;
    };
    const onDown = (e: PointerEvent) => {
      const c = toCell(e);
      ripples.push({ x: c.x, y: c.y, t: performance.now() / 1000 });
      if (ripples.length > 5) ripples.shift();
      onMove(e);
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointercancel", onLeave);

    let visible = false;
    let start = -1;
    let raf = 0;
    let vel = 0;

    const cellGeom = () => {
      const cell = cvEl.width / N;
      const gap = Math.max(1, cell * 0.16);
      return { cell, gap, sz: cell - gap };
    };

    function drawStatic() {
      if (!cvEl.width) return;
      const { cell, gap, sz } = cellGeom();
      ctx!.clearRect(0, 0, cvEl.width, cvEl.height);
      for (let y = 0; y < N; y++) {
        for (let x = 0; x < N; x++) {
          const i = y * N + x;
          const ox = x * cell + gap / 2;
          const oy = y * cell + gap / 2;
          if (cover[i] > 0) {
            const s = sz * (0.55 + 0.45 * Math.sqrt(cover[i]));
            ctx!.fillStyle = `rgba(${tint[i * 3] | 0},${tint[i * 3 + 1] | 0},${tint[i * 3 + 2] | 0},${0.35 + 0.65 * cover[i]})`;
            ctx!.beginPath();
            ctx!.roundRect(ox + (sz - s) / 2, oy + (sz - s) / 2, s, s, s * 0.22);
            ctx!.fill();
          } else {
            ctx!.fillStyle = "rgba(255,255,255,0.05)";
            ctx!.fillRect(ox, oy, sz, sz);
          }
        }
      }
    }

    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (!visible || !cvEl.width) return;
      const now = performance.now() / 1000;
      const t = now - start;
      const { cell, gap, sz } = cellGeom();
      vel += (Math.abs(heroState.velocity) - vel) * 0.1;
      const scrollE = Math.min(1, vel / 35);

      // when nobody is touching, a "ghost" cursor wanders so the board is never still
      const ghost = !pointer.inside;
      const gx = N / 2 + Math.sin(now * 0.55) * N * 0.34;
      const gy = N / 2 + Math.cos(now * 0.41) * N * 0.3;
      const ix = pointer.inside ? pointer.x : gx;
      const iy = pointer.inside ? pointer.y : gy;
      const radius = ghost ? 3 : 4;
      const live = ripples.filter((r) => now - r.t < 1.6);

      ctx.clearRect(0, 0, cvEl.width, cvEl.height);
      for (let y = 0; y < N; y++) {
        for (let x = 0; x < N; x++) {
          const i = y * N + x;
          const cx = x + 0.5;
          const cy = y + 0.5;

          const d = Math.hypot(cx - ix, cy - iy);
          if (d < radius) energy[i] = Math.max(energy[i], (1 - d / radius) * (ghost ? 0.5 : 1));
          for (const r of live) {
            const age = now - r.t;
            const k = 1 - Math.abs(Math.hypot(cx - r.x, cy - r.y) - age * 18) / 1.8;
            if (k > 0) energy[i] = Math.max(energy[i], k * (1 - age / 1.6));
          }
          energy[i] *= 0.93;

          const reveal = Math.min(1, Math.max(0, (t - delay[i]) / 0.35));
          if (reveal <= 0) continue;
          const e = energy[i];
          const wave = 0.5 + 0.5 * Math.sin((x - y) * 0.42 - now * 1.8);
          const ox0 = x * cell + gap / 2;
          const oy0 = y * cell + gap / 2;

          if (cover[i] > 0) {
            // logo pixel: brand gradient, breathes with the wave, lifts with energy
            let r = tint[i * 3];
            let g = tint[i * 3 + 1];
            let b = tint[i * 3 + 2];
            const lift = e * 0.5;
            r += (255 - r) * lift;
            g += (255 - g) * lift;
            b += (255 - b) * lift;
            const a = Math.min(1, (0.55 + 0.45 * cover[i]) * (0.82 + wave * 0.18) + e * 0.35);
            const s = sz * (0.55 + 0.45 * Math.sqrt(cover[i])) * (0.35 + 0.65 * reveal) * (1 + e * 0.1);
            ctx.fillStyle = `rgba(${r | 0},${g | 0},${b | 0},${a * reveal})`;
            ctx.beginPath();
            ctx.roundRect(ox0 + (sz - s) / 2, oy0 + (sz - s) / 2 - e * cell * 0.16, s, s, s * 0.22);
            ctx.fill();
          } else if (e > 0.03) {
            const s = sz * (0.35 + 0.65 * reveal);
            ctx.fillStyle = `rgba(${tint[i * 3] | 0},${tint[i * 3 + 1] | 0},${tint[i * 3 + 2] | 0},${Math.min(0.85, 0.04 + e * 0.8) * reveal})`;
            ctx.beginPath();
            ctx.roundRect(ox0 + (sz - s) / 2, oy0 + (sz - s) / 2 - e * cell * 0.16, s, s, s * 0.22);
            ctx.fill();
          } else {
            // quiet board cell (cheap fillRect — most cells, most frames)
            const s = sz * (0.35 + 0.65 * reveal);
            ctx.fillStyle = `rgba(190,205,240,${(0.04 + wave * 0.03 + scrollE * 0.07 * wave) * reveal})`;
            ctx.fillRect(ox0 + (sz - s) / 2, oy0 + (sz - s) / 2, s, s);
          }
        }
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          if (start < 0) start = performance.now() / 1000;
          if (!reduced && !raf) raf = requestAnimationFrame(draw);
          if (reduced) drawStatic();
        } else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    resize();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointercancel", onLeave);
    };
  }, []);

  return (
    <div
      ref={wrap}
      role="img"
      aria-label="Digital Collaborators DC logo formed from interactive pixels"
      className={`relative aspect-square w-full ${className}`}
    >
      <canvas ref={cv} className="absolute inset-0 touch-pan-y" aria-hidden />
    </div>
  );
}
