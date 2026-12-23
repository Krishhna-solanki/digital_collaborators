/* eslint-disable */
// @ts-nocheck
/* Converted from the original site behaviour script; runs once on mount. */
export function initLegal() {

/* Privacy Policy / Terms open as in-page documents (footer hrefs kept for the live routes) */
(function(){
  "use strict";
  var DOCS = {
    privacy: { title:"Privacy Policy", html:
      "<h4>What we collect</h4><p>When you contact Digital Collaborators through this website, we only receive the details you choose to send us: your name, business name, email address, phone number, services required and project description.</p>" +
      "<h4>How we use it</h4><p>We use your details solely to respond to your enquiry, prepare a quote and deliver services you engage us for. We do not sell your personal information.</p>" +
      "<h4>How the form works</h4><p>When you submit the enquiry form, your details are sent through Google Apps Script directly to our inbox at digitalcollaboratorsagency@gmail.com. No email app opens on your device, and this website does not store form submissions.</p>" +
      "<h4>Storage &amp; sharing</h4><p>Enquiries we receive are kept for business correspondence. We share information only with service providers needed to deliver your project, or where required by law.</p>" +
      "<h4>Your choices</h4><p>You may ask us at any time to update or delete the personal information we hold about you by emailing digitalcollaboratorsagency@gmail.com or calling +91 83499 21209.</p>" },
    terms: { title:"Terms & Conditions", html:
      "<h4>Services &amp; quotes</h4><p>Digital Collaborators provides website development, branding and graphic design, social media management, digital marketing and SEO, business automation and e-commerce solutions. Every project is scoped and quoted individually; work begins once scope and quote are agreed in writing.</p>" +
      "<h4>Client responsibilities</h4><p>You agree to provide accurate information, content and feedback in a timely manner so we can deliver your project to schedule.</p>" +
      "<h4>Intellectual property</h4><p>On full payment, the final deliverables created for your project belong to you. We may showcase completed work unless agreed otherwise.</p>" +
      "<h4>Liability</h4><p>We deliver services with reasonable care and skill. To the extent permitted by law, our liability is limited to the fees paid for the relevant project.</p>" +
      "<h3>Contact</h3><p>Questions about these terms: digitalcollaboratorsagency@gmail.com · +91 83499 21209.</p>" }
  };
  var modal=document.getElementById("legalModal"), closeBtn=document.getElementById("legalClose"), lastFocus=null;
  function open(key,trigger){
    var doc=DOCS[key]; if(!doc) return;
    lastFocus=trigger||document.activeElement;
    document.getElementById("legalTitle").textContent=doc.title;
    document.getElementById("legalContent").innerHTML=doc.html;
    modal.hidden=false; document.body.classList.add("modal-open");
    modal.querySelector(".modal-panel").scrollTop=0; closeBtn.focus();
  }
  function close(){
    modal.hidden=true; document.body.classList.remove("modal-open");
    if(lastFocus&&lastFocus.focus) lastFocus.focus();
  }
  document.querySelectorAll("[data-legal]").forEach(function(a){
    a.addEventListener("click",function(e){ e.preventDefault(); open(a.dataset.legal,a); });
  });
  closeBtn.addEventListener("click",close);
  modal.addEventListener("click",function(e){ if(e.target===modal) close(); });
  document.addEventListener("keydown",function(e){ if(!modal.hidden&&e.key==="Escape") close(); });
})();

}
