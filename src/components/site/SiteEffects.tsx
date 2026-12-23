/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element -- exact converted site markup */
"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initPreloader } from "@/lib/site/preloader";
import { initMain } from "@/lib/site/main";
import { initLegal } from "@/lib/site/legal";
import { initParticles } from "@/lib/site/particles";

let started = false;

/**
 * Runs the site's behaviour layer once after mount: preloader, GSAP scroll
 * animations (stacked service cards, staircase, reveals), contact form,
 * service modal, legal modal and the whole-site particle canvas.
 */
export function SiteEffects() {
  useEffect(() => {
    if (started) return;
    started = true;
    gsap.registerPlugin(ScrollTrigger);
    const w = window as unknown as Record<string, unknown>;
    w.gsap = gsap;
    w.ScrollTrigger = ScrollTrigger;
    initPreloader();
    initMain();
    initLegal();
    initParticles();
  }, []);
  return null;
}
