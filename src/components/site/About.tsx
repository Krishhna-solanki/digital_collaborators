/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element -- exact converted site markup */
import { LOGO_DATA } from "@/lib/site/images";
/* Digital Collaborators — About section (React component, exact site markup/design). */
export function About() {
  return (
    <>
<section className="section mission" id="about" data-particles="circles">
    <div className="big-word" data-drift="" aria-hidden="true">Collaborate — Collaborate</div>
    <div className="wrap">
      <div className="about-layout">
        <div className="about-intro reveal">
          <p className="eyebrow" data-scramble="">About us</p>
          <h2>More Than an Agency. <span className="grad">Your Digital Growth Partner.</span></h2>
          <p>Digital Collaborators combines strategy, design and technology to build digital experiences that mean something to your customers — and measurable progress for your business.</p>
          <ul className="about-disciplines" aria-label="What we bring together">
            <li>Strategy</li>
            <li>Design</li>
            <li>Technology</li>
          </ul>
          <div className="cta-row">
            <a className="btn btn-grad magnetic" href="#contact">Start Your Project</a>
            <a className="btn btn-outline magnetic" href="#contact">Discuss Your Requirements</a>
          </div>
        </div>
        <div className="about-main">
          <div className="about-brand-panel reveal">
            <img src={LOGO_DATA} alt="Digital Collaborators logo — DC monogram with connected nodes, Creative Technology and Digital Growth Agency" loading="lazy" />
            <div className="about-quote">
              <span className="about-quote-mark" aria-hidden="true">&ldquo;</span>
              <p className="mission-quote" id="missionQuote">We help businesses build a <span className="grad">powerful digital presence</span> through creative design, modern technology and smart digital solutions.</p>
              <p className="about-tagline">Your Vision. <span>Our Digital Expertise.</span></p>
            </div>
          </div>
          <div className="about-grid">
        <article className="about-block reveal">
          <span className="about-icon"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.9-3.2 3.4-5 6.5-5s5.6 1.8 6.5 5" /><path d="M16 5.2a3.5 3.5 0 0 1 0 5.9M18.6 15.4c1.5.8 2.5 2.3 2.9 4.6" /></svg></span>
          <h3>Who We Are</h3>
          <p>A creative technology and digital growth agency working with businesses that want more than a website — they want a digital presence that earns trust and brings in customers. Strategy, design and development sit at the same table from day one.</p>
        </article>
        <article className="about-block reveal">
          <span className="about-icon"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /><circle cx="12" cy="12" r=".8" fill="currentColor" /></svg></span>
          <h3>What We Believe</h3>
          <p>Good design is business thinking made visible. Every layout, word and interaction should answer one question: does this help the visitor take the next step? If it doesn't serve your customer, it doesn't ship.</p>
        </article>
        <article className="about-block reveal">
          <span className="about-icon"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="6" cy="19" r="2.6" /><circle cx="18" cy="5" r="2.6" /><path d="M8.6 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h.4" strokeDasharray="3.2 3.2" /></svg></span>
          <h3>Our Approach</h3>
          <p>We start with your goals and audience, design around real user journeys, then build fast, responsive and scalable solutions. Launch is a milestone, not the finish line — we keep refining after go-live.</p>
        </article>
        <article className="about-block reveal">
          <span className="about-icon"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7.1 0l2.4-2.4a5 5 0 0 0-7.1-7.1L11 5.9" /><path d="M14 10a5 5 0 0 0-7.1 0L4.5 12.4a5 5 0 0 0 7.1 7.1L13 18.1" /></svg></span>
          <h3>Why Work With Us</h3>
          <p>You get one accountable partner instead of juggling freelancers: clear communication, honest timelines, custom work — never a recycled template — and support that continues long after launch.</p>
        </article>
          </div>
        </div>
      </div>
    </div>
  </section>
    </>
  );
}
