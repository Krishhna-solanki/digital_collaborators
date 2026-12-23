/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element -- exact converted site markup */
import { LOGO_DATA } from "@/lib/site/images";
/* Digital Collaborators — Footer section (React component, exact site markup/design). */
export function Footer() {
  return (
    <>
<footer data-particles="network">
  <div className="wrap">
    <div className="foot-grid">
      <div className="foot-brand">
        <img src={LOGO_DATA} alt="Digital Collaborators logo" loading="lazy" />
        <p><b style={{color: "#FFFFFF"}}>Your Vision. Our Digital Expertise.</b></p>
        <p style={{marginTop: "10px"}}>Creative Technology &amp; Digital Growth Agency — websites, branding, social media, marketing, automation and e-commerce for ambitious businesses.</p>
        <div className="foot-social">
          <a href="https://www.linkedin.com/company/digital-collaborators/" target="_blank" rel="noopener" aria-label="Digital Collaborators on LinkedIn">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8.09h4.56V23H.22zM8.34 8.09h4.37v2.04h.06c.61-1.15 2.1-2.37 4.32-2.37 4.62 0 5.47 3.04 5.47 7v8.24h-4.55v-7.3c0-1.74-.03-3.99-2.43-3.99-2.44 0-2.81 1.9-2.81 3.86V23H8.34z" /></svg>
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
      <div>
        <h3>Quick Navigation</h3>
        <div className="foot-links">
          <a href="#about">About</a>
          <a href="#why">Why Choose Us</a>
          <a href="#services">Services</a>
          <a href="#process">How It Works</a>
          <a href="#packages">Packages</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
      <div>
        <h3>Services</h3>
        <div className="foot-links" id="footServices"></div>
      </div>
      <div>
        <h3>Contact</h3>
        <div className="foot-contact">
          <a href="tel:+918349921209"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg><span>+91 83499 21209</span></a>
          <a href="mailto:digitalcollaboratorsagency@gmail.com"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg><span>digitalcollaboratorsagency@gmail.com</span></a>
        </div>
      </div>
    </div>
    <div className="foot-bottom">
      <span>© <span id="year"></span> <b>Digital Collaborators</b>. All rights reserved.</span>
      <span className="foot-legal"><a href="/privacy-policy" data-legal="privacy">Privacy Policy</a><a href="/terms" data-legal="terms">Terms &amp; Conditions</a></span>
      <span className="mono" style={{fontSize: ".78rem", letterSpacing: ".12em"}}>WEB · BRANDING · SOCIAL · MARKETING · AUTOMATION · E-COMMERCE</span>
    </div>
    <div className="foot-word" aria-hidden="true">DIGITAL COLLABORATORS</div>
  </div>
</footer>


<div className="modal-backdrop" id="serviceModal" hidden>
  <div className="modal-panel svc-modal-panel" role="dialog" aria-modal="true" aria-labelledby="svcModalTitle">
    <button type="button" className="modal-close" id="svcModalClose" aria-label="Close service details">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
    </button>
    <div className="modal-body">
      <span className="svc-modal-icon" id="svcModalIcon" aria-hidden="true"></span>
      <p className="modal-cat mono" id="svcModalShort"></p>
      <h3 id="svcModalTitle"></h3>
      <p className="svc-modal-desc" id="svcModalDesc"></p>
      <h4>What&rsquo;s included</h4>
      <ul className="svc-modal-items" id="svcModalItems"></ul>
      <div className="svc-modal-actions">
        <button type="button" className="btn btn-grad" id="svcModalEnquire">Enquire Now</button>
        <a className="btn btn-outline" id="svcModalEmail" href="mailto:digitalcollaboratorsagency@gmail.com">Email Us</a>
      </div>
    </div>
  </div>
</div>

<div className="toast" id="toast" role="status" aria-live="polite"></div>

<div className="modal-backdrop" id="legalModal" hidden>
  <div className="modal-panel" role="dialog" aria-modal="true" aria-labelledby="legalTitle">
    <button type="button" className="modal-close" id="legalClose" aria-label="Close">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
    </button>
    <div className="modal-body legal-body">
      <p className="modal-cat mono">Digital Collaborators</p>
      <h3 id="legalTitle"></h3>
      <div id="legalContent"></div>
    </div>
  </div>
</div>
    </>
  );
}
