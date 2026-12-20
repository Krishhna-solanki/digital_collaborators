import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

/** Shared shell for inner pages: navbar, branded heading block and footer. */
export function SubPage({
  kicker,
  title,
  intro,
  children,
}: {
  kicker: string;
  title: ReactNode;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full opacity-25 blur-[140px]"
          style={{ background: "var(--logo-gradient)" }}
        />
        <div className="relative mx-auto w-full max-w-[1100px] px-5 pb-28 pt-40 sm:px-8 md:pt-48">
          <p className="font-display text-[11px] font-medium tracking-[0.3em] text-lavender">
            <span className="text-orchid">(</span>
            {kicker}
            <span className="text-orchid">)</span>
          </p>
          <h1 className="mt-6 font-display text-[clamp(2.4rem,6vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.03em]">
            {title}
          </h1>
          {intro ? <p className="mt-6 max-w-2xl text-lg leading-relaxed text-lavender">{intro}</p> : null}
          <div className="mt-14">{children}</div>
        </div>
      </main>
      <Footer />
    </>
  );
}
