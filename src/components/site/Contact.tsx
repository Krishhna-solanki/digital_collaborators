/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element -- exact converted site markup */
/* Digital Collaborators — Contact section (React component, exact site markup/design). */
export function Contact() {
  return (
    <>
<section className="section contact" id="contact" data-particles="envelope">
    <div className="big-word" data-drift="" aria-hidden="true">Let's Build — Let's Build</div>
    <div className="wrap">
      <div className="sec-head reveal">
        <p className="eyebrow" data-scramble="">Start a project</p>
        <h2>Let's Build Something <span className="grad">Great Together.</span></h2>
        <p>Have an idea, a business challenge or a project in mind? Tell us about it. Let's turn your vision into a digital solution.</p>
      </div>
      <div className="contact-shell">
        <aside className="contact-panel reveal rim" aria-label="What happens after you enquire">
          <h3>What happens next?</h3>
          <p className="panel-sub">Send the enquiry form and we will reply with the next steps for your project.</p>
          <a className="btn btn-grad panel-cta" href="#contactForm"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>Book a Free Consultation</a>
          <div className="panel-divider" aria-hidden="true"></div>
          <ol className="next-steps">
            <li>
              <span className="ns-icon"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12z" /><path d="M8.5 11h.01M12 11h.01M15.5 11h.01" /></svg></span>
              <span><b>We reply &amp; ask questions</b><p>We go through your enquiry and clarify anything we need to understand your goals.</p></span>
            </li>
            <li>
              <span className="ns-icon"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 2h9l5 5v15H6z" /><path d="M14 2v6h6M9.5 13h6M9.5 17h6" /></svg></span>
              <span><b>Clear scope &amp; quote</b><p>You get a defined scope, timeline and fixed quote for your project before any work begins.</p></span>
            </li>
            <li>
              <span className="ns-icon"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 15c-1.5 1.2-2 5-2 5s3.8-.5 5-2M14 4c3-2 7-2 7-2s0 4-2 7l-8 8-5-5z" /><circle cx="15" cy="9" r="2" /></svg></span>
              <span><b>Design, build &amp; launch</b><p>We design and build with regular updates, then launch and keep supporting you after go-live.</p></span>
            </li>
          </ol>
          <a className="panel-linkedin" href="https://www.linkedin.com/company/digital-collaborators/" target="_blank" rel="noopener" aria-label="Digital Collaborators on LinkedIn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8.09h4.56V23H.22zM8.34 8.09h4.37v2.04h.06c.61-1.15 2.1-2.37 4.32-2.37 4.62 0 5.47 3.04 5.47 7v8.24h-4.55v-7.3c0-1.74-.03-3.99-2.43-3.99-2.44 0-2.81 1.9-2.81 3.86V23H8.34z" /></svg>
            <span>Connect on LinkedIn</span>
          </a>
        </aside>
        <form className="contact-form reveal rim" id="contactForm" autoComplete="on" noValidate>
          <div id="formFields">
            <div className="form-intro">
              <h3>Tell us about your project</h3>
              <p>A few details help us reply with the right questions and an accurate quote.</p>
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="fName">Full Name <span className="req" aria-hidden="true">*</span></label>
                <div className="input-wrap">
                  <span className="f-icon"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.2-3.6 4.2-5.5 8-5.5s6.8 1.9 8 5.5" /></svg></span>
                  <input id="fName" name="name" type="text" placeholder="Aarav Sharma" autoComplete="name" required aria-required="true" aria-describedby="errName" />
                  <span className="f-tick" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg></span>
                </div>
                <p className="field-error" id="errName" role="alert"></p>
              </div>
              <div className="field">
                <label htmlFor="fCompany">Business / Company Name <span className="opt">(optional)</span></label>
                <div className="input-wrap">
                  <span className="f-icon"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M2 21h20M16 9h4v12" /><path d="M8 7h.01M12 7h.01M8 11h.01M12 11h.01M8 15h.01M12 15h.01" /></svg></span>
                  <input id="fCompany" name="company" type="text" placeholder="Sharma Textiles" autoComplete="organization" />
                  <span className="f-tick" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg></span>
                </div>
              </div>
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="fEmail">Email Address <span className="req" aria-hidden="true">*</span></label>
                <div className="input-wrap">
                  <span className="f-icon"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg></span>
                  <input id="fEmail" name="email" type="email" placeholder="you@business.com" autoComplete="email" inputMode="email" required aria-required="true" aria-describedby="errEmail" />
                  <span className="f-tick" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg></span>
                </div>
                <p className="field-error" id="errEmail" role="alert"></p>
              </div>
              <div className="field">
                <label htmlFor="fPhone">Phone Number <span className="req" aria-hidden="true">*</span></label>
                <div className="input-wrap">
                  <span className="f-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg></span>
                  <input id="fPhone" name="phone" type="tel" placeholder="+91 98765 43210" autoComplete="tel" inputMode="tel" required aria-required="true" aria-describedby="errPhone" />
                  <span className="f-tick" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg></span>
                </div>
                <p className="field-error" id="errPhone" role="alert"></p>
              </div>
            </div>
            <fieldset className="field svc-field" id="serviceField">
              <legend>Services Required <span className="req" aria-hidden="true">*</span> <span className="svc-count" id="svcCount">&middot; select all that apply</span></legend>
              <div className="svc-chip-grid">
                <label className="chip-check svc-chip"><input type="checkbox" name="service" value="Website Development" /><span>Website Development</span></label>
                <label className="chip-check svc-chip"><input type="checkbox" name="service" value="Branding & Graphic Design" /><span>Branding &amp; Design</span></label>
                <label className="chip-check svc-chip"><input type="checkbox" name="service" value="Social Media Management" /><span>Social Media</span></label>
                <label className="chip-check svc-chip"><input type="checkbox" name="service" value="Digital Marketing & SEO" /><span>Marketing &amp; SEO</span></label>
                <label className="chip-check svc-chip"><input type="checkbox" name="service" value="Business Automation & Technology" /><span>Automation</span></label>
                <label className="chip-check svc-chip"><input type="checkbox" name="service" value="E-commerce Solutions" /><span>E-commerce</span></label>
                <label className="chip-check svc-chip"><input type="checkbox" name="service" value="Other" /><span>Other</span></label>
              </div>
              <p className="field-error" id="errService" role="alert"></p>
            </fieldset>
            <div className="field-row pref-row">
              <div className="field">
                <label htmlFor="fProjectType">Project Type</label>
                <div className="input-wrap">
                  <span className="f-icon"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg></span>
                  <select id="fProjectType" name="projectType">
                    <option value="">Select type&hellip;</option>
                    <option>New Project</option>
                    <option>Redesign / Revamp</option>
                    <option>Ongoing Support</option>
                    <option>Not Sure Yet</option>
                  </select>
                  <span className="f-chevron" aria-hidden="true"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg></span>
                </div>
              </div>
              <fieldset className="field contact-method">
                <legend>Preferred Contact</legend>
                <div className="radio-row" role="radiogroup" aria-label="Preferred contact method">
                  <label className="radio-pill"><input type="radio" name="contactMethod" value="Call" checked /><span>Call</span></label>
                  <label className="radio-pill"><input type="radio" name="contactMethod" value="Email" /><span>Email</span></label>
                </div>
              </fieldset>
            </div>
            <div className="field">
              <label htmlFor="fMessage">Project Description <span className="req" aria-hidden="true">*</span></label>
              <div className="input-wrap is-textarea">
                <span className="f-icon"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" /></svg></span>
                <textarea id="fMessage" name="message" placeholder="Tell us about your project — what you need, your goals and any timeline you have in mind…" required aria-required="true" aria-describedby="errMessage"></textarea>
                <span className="f-tick" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg></span>
              </div>
              <p className="field-error" id="errMessage" role="alert"></p>
            </div>
            <div className="hp-field" aria-hidden="true">
              <label htmlFor="fWebsite">Leave this field empty</label>
              <input id="fWebsite" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <div className="form-actions">
              <button className="btn btn-grad magnetic" id="sendBtn" type="submit"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 2L11 13" /><path d="M22 2l-7 20-4-9-9-4z" /></svg><span id="sendBtnText">Send</span></button>
            </div>
          </div>
          <div className="thankyou" id="thankYou" hidden>
            <div className="ty-check" aria-hidden="true">
              <svg viewBox="0 0 72 72"><circle className="ty-circle" cx="36" cy="36" r="32" /><path className="ty-tick" d="M22.5 37.5l9.5 9.5L50 27.5" /></svg>
            </div>
            <h3 id="tyTitle" tabIndex={-1}>Thank you!</h3>
            <p>Thanks for reaching out. We will reply with the next steps soon.</p>
            <p className="ty-meta" id="tyMeta"></p>
            <div className="ty-actions">
              <a className="btn btn-outline" id="directMail" href="mailto:digitalcollaborators@gmail.com">Email us directly</a>
              <button type="button" className="btn btn-ghost" id="sendAnotherBtn">Send another enquiry</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </section>
    </>
  );
}
