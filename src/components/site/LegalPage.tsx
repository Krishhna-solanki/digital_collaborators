/* eslint-disable @next/next/no-html-link-for-pages, @next/next/no-img-element -- logo data URI, matches homepage */
import type { ReactNode } from "react";
import { LOGO_ICON_DATA } from "@/lib/site/images";

/** Legal pages in the current homepage design (blue theme, same nav/footer links). */
export function LegalPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <div className="legal-page">
      <div className="legal-wrap">
        <header className="legal-head">
          <a className="brand" href="/" aria-label="Digital Collaborators — home">
            <img src={LOGO_ICON_DATA} alt="" />
            <span><b>DIGITAL</b><small>COLLABORATORS</small></span>
          </a>
          <nav className="legal-nav" aria-label="Main">
            <a href="/#about">About</a>
            <a href="/#services">Services</a>
            <a href="/#process">Process</a>
            <a href="/#packages">Packages</a>
            <a href="/#faq">FAQ</a>
            <a href="/#contact">Contact</a>
          </nav>
        </header>
        <main className="legal-main">
          <p className="eyebrow">Legal</p>
          <h1>{title}</h1>
          <p className="legal-intro">{intro}</p>
          <div className="legal-sections">{children}</div>
        </main>
        <footer className="legal-foot">
          <span>© 2026 <b>Digital Collaborators</b>. All rights reserved.</span>
          <span>
            <a href="https://www.linkedin.com/company/digital-collaborators/" target="_blank" rel="noopener">LinkedIn</a>
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/terms">Terms &amp; Conditions</a>
            <a href="mailto:digitalcollaboratorsagency@gmail.com">digitalcollaboratorsagency@gmail.com</a>
          </span>
        </footer>
      </div>
    </div>
  );
}
