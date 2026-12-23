/* eslint-disable */
// @ts-nocheck
/* Converted from the original site behaviour script; runs once on mount. */
export function initMain() {

(function(){
  "use strict";
  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FINE = window.matchMedia("(pointer: fine)").matches;
  var HAS_GSAP = typeof window.gsap !== "undefined";
  if (HAS_GSAP && typeof window.ScrollTrigger !== "undefined") gsap.registerPlugin(ScrollTrigger);
  if (HAS_GSAP) gsap.ticker.lagSmoothing(0); /* animations finish in real time */

  var ICONS = {
    web:'<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18M8 21h8M12 18v3"/>',
    brand:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/>',
    social:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/><path d="M10.2 9.2l4 2.3-4 2.3z"/>',
    marketing:'<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/><path d="M3 21h18"/>',
    automation:'<circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><circle cx="18" cy="6" r="3"/><path d="M8.5 7.5l7 8M15 6H9M18 9v6"/>',
    ecommerce:'<path d="M4 7h16l-1.5 9h-12z"/><path d="M4 7L3 3H1.5"/><circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/>'
  };
  function icon(name,size){
    return '<svg width="'+(size||28)+'" height="'+(size||28)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICONS[name]+'</svg>';
  }

  var SERVICES = [
    { id:"website", icon:"web", title:"Website Development", short:"Business websites & web applications",
      desc:"Fast, modern websites that turn visitors into enquiries — designed around your brand and built to grow with your business.",
      detail:"From a first business website to a custom web application, we design and build sites that load fast, look established on every device and make it easy for visitors to contact you. Redesigns and ongoing maintenance keep your site current long after launch.",
      items:["Business Websites","Landing Pages","Corporate Websites","Portfolio Websites","Web Applications","Website Redesign","Website Maintenance"] },
    { id:"branding", icon:"brand", title:"Branding & Graphic Design", short:"Logos, identity & marketing design",
      desc:"A complete visual identity that makes your business look established — consistent across every touchpoint.",
      detail:"Your logo is only the beginning. We build a complete brand identity — colours, typography and guidelines — then carry it through social media creatives, business cards, brochures, flyers and presentations so your business looks consistent everywhere.",
      items:["Logo Design","Brand Identity","Social Media Creatives","Marketing Materials","Business Cards","Brochures & Flyers","Presentation Design"] },
    { id:"social", icon:"social", title:"Social Media Management", short:"Instagram, Facebook & LinkedIn, handled",
      desc:"Planned, designed and managed social media that keeps your business visible and worth following.",
      detail:"We plan your content month by month, design posts and reels in your brand voice, write captions that sound like you and manage Instagram, Facebook and LinkedIn — so your profiles stay active and professional without eating your week.",
      items:["Instagram Management","Facebook Management","LinkedIn Management","Content Planning","Reels & Short Videos","Caption Writing","Monthly Content Calendar"] },
    { id:"marketing", icon:"marketing", title:"Digital Marketing & SEO", short:"Search, ads & lead generation",
      desc:"Get found on Google, reach the right audience with ads and turn clicks into enquiries.",
      detail:"We improve your search visibility with SEO and local SEO, set up and optimise your Google Business Profile, and run Meta and Google ad campaigns focused on lead generation — with website analytics so you can see what is working.",
      items:["Search Engine Optimisation","Local SEO","Google Business Profile","Meta Ads","Google Ads","Lead Generation","Website Analytics"] },
    { id:"automation", icon:"automation", title:"Business Automation & Technology", short:"Chat, CRM & workflow automation",
      desc:"Systems that replace repetitive manual work — follow-ups, reports and processes that run themselves.",
      detail:"From chat automation and CRM setup to Excel automation, API integrations and custom dashboards, we connect your tools and digitise manual processes so your team spends time on customers, not copy-pasting.",
      items:["Chat Automation","CRM Setup","Excel Automation","API Integrations","Workflow Automation","Custom Dashboards","Business Process Automation"] },
    { id:"ecommerce", icon:"ecommerce", title:"E-commerce Solutions", short:"Shopify & WooCommerce stores",
      desc:"Online stores that are easy to shop and easy to run — catalogue, payments, orders and growth.",
      detail:"We build Shopify and WooCommerce stores with product upload and management, payment gateway setup and order management done right — then support you with e-commerce SEO and store maintenance as sales grow.",
      items:["Shopify Stores","WooCommerce Stores","Product Upload & Management","Payment Gateway Setup","Order Management","E-commerce SEO","Store Maintenance"] }
  ];

  var FAQS = [
    { q:"How do we start working together?",
      a:"Fill in the enquiry form on this page, or write to digitalcollaboratorsagency@gmail.com. We\u2019ll reply with questions if needed, then a clear scope, timeline and fixed quote before any work begins." },
    { q:"I only need a logo / only a website. Is that okay?",
      a:"Absolutely. Every service can be taken on its own. Many clients start with a logo or a website and add social media, SEO or automation once they see the results." },
    { q:"Can you redesign my existing website or store?",
      a:"Yes — website redesign & maintenance is one of our core services, including Shopify and WooCommerce store customisation and optimisation. We'll first review what you have and suggest what to keep, fix or rebuild." },
    { q:"Do you support us after launch?",
      a:"Yes — launch is the start, not the finish. We help with SEO, website optimisation, updates and ongoing improvements, and we can keep building new features as your business grows." },
    { q:"What kind of automation can you build for my business?",
      a:"Common examples: Excel / Google Sheets that update and report automatically, custom dashboards, CRM setup, API integrations between your tools, and digitising paper-based processes into simple custom tools." },
    { q:"How much will my project cost?",
      a:"It depends on scope — a landing page and a full e-commerce store are very different builds. That's why we quote per project after understanding your goals, instead of hiding behind one-size-fits-all prices. A few details in the contact form help us quote accurately." }
  ];

  var activeId = SERVICES[0].id;

  /* Marquee */
  var words = ["Website Development","Branding & Graphic Design","Social Media Management","Digital Marketing & SEO","Business Automation","E-commerce Solutions"];
  var track = document.getElementById("marqueeTrack");
  var seq = words.map(function(w){ return "<span>"+w+"</span>"; }).join("");
  track.innerHTML = seq + seq;

  /* Nav */
  var nav = document.getElementById("nav");
  window.addEventListener("scroll", function(){ nav.classList.toggle("scrolled", window.scrollY > 24); }, {passive:true});
  nav.classList.toggle("scrolled", window.scrollY > 24);
  var menuBtn = document.getElementById("menuBtn");
  var mobileMenu = document.getElementById("mobileMenu");
  menuBtn.addEventListener("click", function(){
    var open = mobileMenu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.textContent = open ? "✕" : "☰";
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.add("scrolled");
    /* CSS menuIn animation handles the open transition; links stay visible */
  });
  document.addEventListener("click", function(e){
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a || !mobileMenu.classList.contains("open")) return;
    mobileMenu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded","false");
    menuBtn.setAttribute("aria-label","Open menu");
    menuBtn.textContent = "☰";
  });
  mobileMenu.querySelectorAll("a").forEach(function(a){
    a.addEventListener("click", function(){
      mobileMenu.classList.remove("open");
      menuBtn.setAttribute("aria-expanded","false");
      menuBtn.setAttribute("aria-label","Open menu");
      menuBtn.textContent = "☰";
    });
  });

  /* Toast */
  var toast = document.getElementById("toast"), toastTimer = null;
  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove("show"); }, 3200);
  }

  /* Services — six sticky stacked cards; each card opens a detail
     modal, and its Enquire CTA pre-selects that service in the form. */
  var stackEl = document.getElementById("serviceStack");
  var ARROW = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  SERVICES.forEach(function(sv, idx){
    var card = document.createElement("article");
    card.className = "svc-card rim";
    card.dataset.id = sv.id;
    card.style.setProperty("--i", idx);
    card.innerHTML =
      '<div class="svc-main">' +
        '<div class="svc-top"><span class="svc-icon">' + icon(sv.icon, 27) + '</span></div>' +
        '<h3>' + sv.title + '</h3>' +
        '<p class="svc-short">' + sv.short + '</p>' +
        '<p class="svc-desc">' + sv.desc + '</p>' +
      '</div>' +
      '<div class="svc-side">' +
        '<p class="svc-side-label">WHAT\'S INCLUDED</p>' +
        '<ul class="svc-chips">' + sv.items.map(function(it){ return "<li>" + it + "</li>"; }).join("") + '</ul>' +
      '</div>' +
      '<div class="svc-actions">' +
        '<button type="button" class="btn btn-outline svc-discuss" aria-haspopup="dialog" aria-label="View details: ' + sv.title + '">View Details' + ARROW + '</button>' +
        '<button type="button" class="btn btn-grad svc-enquire" aria-label="Enquire about ' + sv.title + '">Enquire</button>' +
      '</div>' +
      '<span class="svc-dim" aria-hidden="true"></span>';
    card.querySelector(".svc-discuss").addEventListener("click", function(){
      openServiceModal(sv, this);
    });
    card.querySelector(".svc-enquire").addEventListener("click", function(){
      preselectService(sv);
    });
    stackEl.appendChild(card);
  });

  /* Services multi-select: chip toggles, any number can be chosen */
  function serviceInputs(){
    return Array.prototype.slice.call(document.querySelectorAll('input[name="service"]'));
  }
  function refreshServiceField(){
    var chosen = serviceInputs().filter(function(i){ return i.checked; });
    var count = document.getElementById("svcCount");
    if (count) count.innerHTML = chosen.length
      ? "&middot; " + chosen.length + " selected"
      : "&middot; select all that apply";
    var wrap = document.getElementById("serviceField");
    if (wrap){
      wrap.classList.toggle("is-valid", chosen.length > 0);
      if (chosen.length) wrap.classList.remove("is-invalid");
    }
    if (chosen.length){
      var err = document.getElementById("errService");
      if (err){ err.textContent = ""; err.classList.remove("show"); }
    }
    return chosen;
  }
  serviceInputs().forEach(function(input){
    input.addEventListener("change", function(){
      refreshServiceField();
      if (input.checked){
        var match = SERVICES.filter(function(sv){ return sv.title === input.value; })[0];
        if (match) highlightService(match.id, false);
      }
    });
  });

  /* Add a service to the multi-select and scroll to the form */
  function preselectService(sv){
    var input = serviceInputs().filter(function(i){ return i.value === sv.title; })[0];
    if (input) input.checked = true;
    refreshServiceField();
    highlightService(sv.id, false);
    showFormView();
    document.getElementById("contact").scrollIntoView({behavior: REDUCED ? "auto" : "smooth"});
    showToast(sv.title + " added \u2014 pick any others, then tell us about your project");
    setTimeout(function(){
      var name = document.getElementById("fName");
      if (name) name.focus({preventScroll:true});
    }, REDUCED ? 50 : 700);
  }

  /* Service detail modal */
  var svcModal = document.getElementById("serviceModal");
  var svcModalClose = document.getElementById("svcModalClose");
  var svcModalLastFocus = null;
  var svcModalCurrent = null;
  function openServiceModal(sv, trigger){
    svcModalCurrent = sv;
    svcModalLastFocus = trigger || document.activeElement;
    document.getElementById("svcModalIcon").innerHTML = icon(sv.icon, 29);
    document.getElementById("svcModalShort").textContent = sv.short;
    document.getElementById("svcModalTitle").textContent = sv.title;
    document.getElementById("svcModalDesc").textContent = sv.detail;
    document.getElementById("svcModalItems").innerHTML =
      sv.items.map(function(it){ return "<li>" + it + "</li>"; }).join("");
    document.getElementById("svcModalEmail").href = "mailto:digitalcollaboratorsagency@gmail.com";
    svcModal.hidden = false;
    document.body.classList.add("modal-open");
    svcModal.querySelector(".modal-panel").scrollTop = 0;
    svcModalClose.focus();
  }
  function closeServiceModal(){
    svcModal.hidden = true;
    document.body.classList.remove("modal-open");
    if (svcModalLastFocus && svcModalLastFocus.focus) svcModalLastFocus.focus();
  }
  svcModalClose.addEventListener("click", closeServiceModal);
  svcModal.addEventListener("click", function(e){ if (e.target === svcModal) closeServiceModal(); });
  document.addEventListener("keydown", function(e){
    if (svcModal.hidden) return;
    if (e.key === "Escape"){ closeServiceModal(); return; }
    if (e.key === "Tab"){
      var focusables = svcModal.querySelectorAll("button, a[href]");
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
    }
  });
  document.getElementById("svcModalEnquire").addEventListener("click", function(){
    var sv = svcModalCurrent;
    closeServiceModal();
    if (sv) preselectService(sv);
  });

  /* Highlight a service card and optionally scroll it into view */
  function highlightService(id, scrollToCard){
    activeId = id;
    var cards = stackEl.querySelectorAll(".svc-card");
    var target = null;
    cards.forEach(function(c){
      var match = c.dataset.id === id;
      c.classList.toggle("active", match);
      if (match) target = c;
    });
    if (!scrollToCard || !target) return;
    /* Sticky stacked cards: neither scrollIntoView nor offsetTop works
       from below the stack — a stuck card reports its pushed-to-the-
       container-bottom position, so every target overshoots to the last
       card. Compute the card's true layout position instead: stack top
       (stack itself is not sticky) + heights/margins of previous cards.
       Scroll just past the point where the target sticks at its sticky
       top (102px + i*14 desktop / 86px + i*10 mobile, from CSS), well
       before the next card (a full card height + 15vh later) covers it. */
    var idx = Array.prototype.indexOf.call(cards, target);
    var layoutTop = stackEl.getBoundingClientRect().top + window.scrollY;
    for (var k = 0; k < idx; k++){
      layoutTop += cards[k].offsetHeight +
        (parseFloat(getComputedStyle(cards[k]).marginBottom) || 0);
    }
    var stickyTop = parseFloat(getComputedStyle(target).top) || 102;
    var y = layoutTop - stickyTop + 40;
    window.scrollTo({top: Math.max(0, y), behavior: REDUCED ? "auto" : "smooth"});
    setTimeout(function(){
      target.classList.remove("flash");
      void target.offsetWidth;
      target.classList.add("flash");
      setTimeout(function(){ target.classList.remove("flash"); }, 1700);
    }, REDUCED ? 0 : 650);
  }

  /* Goto-service buttons + footer links */
  document.querySelectorAll("[data-goto-service]").forEach(function(b){
    b.addEventListener("click", function(){
      highlightService(b.dataset.gotoService, true);
    });
  });
  var foot = document.getElementById("footServices");
  SERVICES.forEach(function(s){
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = s.title;
    b.addEventListener("click", function(){
      highlightService(s.id, true);
    });
    foot.appendChild(b);
  });

  /* Packages: note the choice in the contact message, then scroll to the form */
  document.querySelectorAll("[data-package]").forEach(function(b){
    b.addEventListener("click", function(){
      var msg = document.getElementById("fMessage");
      var note = "I'm interested in the " + b.dataset.package + " package. ";
      if (!msg.value.trim() || msg.value.indexOf("I'm interested in the ") === 0){
        msg.value = note;
        clearError(msg, "errMessage");
      }
      showFormView();
      document.getElementById("contact").scrollIntoView({behavior: REDUCED ? "auto" : "smooth"});
      showToast(b.dataset.package + " noted — now tell us about your project");
    });
  });

  /* FAQ */
  var faqList = document.getElementById("faqList");
  FAQS.forEach(function(f, i){
    var item = document.createElement("div");
    item.className = "faq-item reveal";
    item.innerHTML =
      '<button type="button" class="faq-q" aria-expanded="false"><span>'+f.q+'</span><span class="fx">+</span></button>' +
      '<div class="faq-a"><p>'+f.a+'</p></div>';
    var q = item.querySelector(".faq-q"), a = item.querySelector(".faq-a");
    q.addEventListener("click", function(){
      var isOpen = item.classList.contains("open");
      faqList.querySelectorAll(".faq-item.open").forEach(function(o){
        o.classList.remove("open");
        o.querySelector(".faq-a").style.maxHeight = "0px";
        o.querySelector(".faq-q").setAttribute("aria-expanded","false");
      });
      if (!isOpen){
        item.classList.add("open");
        a.style.maxHeight = a.scrollHeight + "px";
        q.setAttribute("aria-expanded","true");
      }
      if (HAS_GSAP && typeof ScrollTrigger !== "undefined") setTimeout(function(){ ScrollTrigger.refresh(); }, 450);
    });
    if (i === 0){
      item.classList.add("open");
      q.setAttribute("aria-expanded","true");
      requestAnimationFrame(function(){ a.style.maxHeight = a.scrollHeight + "px"; });
    }
    faqList.appendChild(item);
  });

  /* ---- Project enquiry form: validation + email send ---- */
  var fields = {
    name: document.getElementById("fName"),
    phone: document.getElementById("fPhone"),
    email: document.getElementById("fEmail"),
    company: document.getElementById("fCompany"),
    message: document.getElementById("fMessage")
  };
  function selectedServices(){
    return serviceInputs().filter(function(i){ return i.checked; })
      .map(function(i){ return i.value; });
  }
  /* Indian mobile: optional +91 / 91 prefix, then 10 digits starting 6-9 */
  function indianMobile(value){
    var digits = value.replace(/[^\d]/g, "");
    if (digits.length === 12 && digits.indexOf("91") === 0) digits = digits.slice(2);
    return /^[6-9]\d{9}$/.test(digits) ? digits : null;
  }

  function fieldWrap(input){ return input.closest ? input.closest(".field") : null; }
  function setError(input, errId, msg){
    var err = document.getElementById(errId);
    if (err){ err.textContent = msg; err.classList.add("show"); }
    if (input.setAttribute) input.setAttribute("aria-invalid", "true");
    var w = fieldWrap(input);
    if (w){ w.classList.add("is-invalid"); w.classList.remove("is-valid"); }
  }
  function clearError(input, errId){
    var err = document.getElementById(errId);
    if (err){ err.textContent = ""; err.classList.remove("show"); }
    if (input.removeAttribute) input.removeAttribute("aria-invalid");
    var w = fieldWrap(input);
    if (w) w.classList.remove("is-invalid");
  }
  function fieldOk(el){
    var v = el.value.trim();
    if (el.id === "fName") return v.length >= 2;
    if (el.id === "fEmail") return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    if (el.id === "fPhone") return !!indianMobile(v);
    if (el.id === "fMessage") return v.length >= 10;
    if (el.id === "fCompany") return v.length >= 2;
    return !!v;
  }
  var FIELD_MSGS = {
    fName: "Please enter your full name.",
    fPhone: "Please enter a valid Indian mobile number \u2014 10 digits starting with 6, 7, 8 or 9 (with or without +91).",
    fEmail: "Please enter a valid email address.",
    fMessage: "Tell us a little about your project (at least 10 characters).",
    fService: "Please select at least one service."
  };
  [["fName","errName"],["fPhone","errPhone"],["fEmail","errEmail"],["fMessage","errMessage"],["fCompany",null]]
  .forEach(function(pair){
    var el = document.getElementById(pair[0]);
    function refresh(){
      if (pair[1]) clearError(el, pair[1]);
      var w = fieldWrap(el);
      if (w) w.classList.toggle("is-valid", fieldOk(el));
    }
    el.addEventListener("input", refresh);
    el.addEventListener("change", refresh);
    el.addEventListener("blur", function(){
      if (pair[1] && el.value.trim() && !fieldOk(el)) setError(el, pair[1], FIELD_MSGS[pair[0]]);
    });
  });
  function validateForm(){
    var firstBad = null;
    function check(input, errId, ok, msg){
      if (ok){ clearError(input, errId); }
      else { setError(input, errId, msg); if (!firstBad) firstBad = input; }
    }
    check(fields.name, "errName", fields.name.value.trim().length >= 2, FIELD_MSGS.fName);
    check(fields.email, "errEmail",
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.value.trim()), FIELD_MSGS.fEmail);
    check(fields.phone, "errPhone", !!indianMobile(fields.phone.value), FIELD_MSGS.fPhone);
    check(serviceInputs()[0], "errService", selectedServices().length > 0, FIELD_MSGS.fService);
    check(fields.message, "errMessage", fields.message.value.trim().length >= 10, FIELD_MSGS.fMessage);
    if (firstBad){
      firstBad.focus({ preventScroll: false });
      if (HAS_GSAP && !REDUCED)
        gsap.fromTo(fieldWrap(firstBad) || firstBad, {x:-6}, {x:0, duration:.45, ease:"elastic.out(1,0.35)"});
      showToast("Please fix the highlighted fields, then send again.");
      return false;
    }
    return true;
  }
  var contactForm = document.getElementById("contactForm");
  var formFields = document.getElementById("formFields");
  var thankYou = document.getElementById("thankYou");

  /* Bring the form back if the thank-you state is showing */
  function showFormView(){
    if (thankYou && !thankYou.hidden){
      thankYou.hidden = true;
      formFields.hidden = false;
    }
  }

  function showThankYou(){
    var firstName = fields.name.value.trim().split(/\s+/)[0];
    document.getElementById("tyTitle").textContent = "Thank you, " + firstName + "!";
    document.getElementById("tyMeta").textContent =
      selectedServices().join(" \u00b7 ");
    formFields.hidden = true;
    thankYou.hidden = false;
    contactForm.scrollIntoView({behavior: REDUCED ? "auto" : "smooth", block: "center"});
    if (HAS_GSAP && !REDUCED){
      var circle = thankYou.querySelector(".ty-circle");
      var tick = thankYou.querySelector(".ty-tick");
      var cLen = circle.getTotalLength(), tLen = tick.getTotalLength();
      gsap.set(circle, {strokeDasharray: cLen, strokeDashoffset: cLen});
      gsap.set(tick, {strokeDasharray: tLen, strokeDashoffset: tLen});
      gsap.timeline()
        .fromTo(".ty-check", {scale: 0.55, opacity: 0},
          {scale: 1, opacity: 1, duration: 0.55, ease: "back.out(2)"})
        .to(circle, {strokeDashoffset: 0, duration: 0.7, ease: "power2.inOut"}, "-=0.25")
        .to(tick, {strokeDashoffset: 0, duration: 0.45, ease: "power2.out"}, "-=0.15")
        .fromTo("#tyTitle, .thankyou p, .ty-actions", {y: 18},
          {y: 0, duration: 0.55, stagger: 0.09, ease: "power3.out", clearProps: "transform"}, "-=0.2");
      setTimeout(function(){
        gsap.set([circle, tick], {strokeDashoffset: 0});
        gsap.set(".ty-check", {opacity: 1, scale: 1, clearProps: "transform,opacity"});
      }, 2200);
    }
    document.getElementById("tyTitle").focus({preventScroll: true});
    if (HAS_GSAP && typeof ScrollTrigger !== "undefined"){
      setTimeout(function(){ ScrollTrigger.refresh(); }, 500);
    }
  }

  var sendBtn = document.getElementById("sendBtn");
  var sendBtnHTML = sendBtn.innerHTML;
  var sending = false;
  var ENQUIRY_ENDPOINT = "https://script.google.com/macros/s/AKfycbzPJw0glMzq7gbryzrgS7YPZugbh-EE6AsS5wYXNQxDU0H4TeIDaBhJvnVHhXUlzd38/exec";
  function showFormError(){
    var err = document.getElementById("formError");
    if (!err){
      err = document.createElement("p");
      err.id = "formError"; err.className = "field-error"; err.setAttribute("role", "alert");
      formFields.appendChild(err);
    }
    if (err){
      err.textContent = "Sorry, your enquiry could not be sent just now. Please try again, or reach us at digitalcollaboratorsagency@gmail.com / +91 83499 21209.";
      err.classList.add("show");
    }
    showToast("Enquiry could not be sent \u2014 please try again.");
  }
  function hideFormError(){
    var err = document.getElementById("formError");
    if (!err){
      err = document.createElement("p");
      err.id = "formError"; err.className = "field-error"; err.setAttribute("role", "alert");
      formFields.appendChild(err);
    }
    if (err){ err.textContent = ""; err.classList.remove("show"); }
  }
  contactForm.addEventListener("submit", function(e){
    e.preventDefault();
    if (sending) return;
    /* Honeypot: bots fill the hidden field \u2014 quietly drop the submission */
    var hp = document.getElementById("fWebsite");
    if (hp && hp.value){ showThankYou(); return; }
    if (!validateForm()) return;
    hideFormError();
    sending = true;
    sendBtn.disabled = true;
    sendBtn.setAttribute("aria-busy", "true");
    sendBtn.innerHTML = '<span class="spinner" aria-hidden="true"></span>Sending\u2026';
    var payload = {
      name: fields.name.value.trim(),
      company: fields.company.value.trim(),
      email: fields.email.value.trim(),
      phone: fields.phone.value.trim(),
      services: selectedServices(),
      message: fields.message.value.trim(),
      website: hp ? hp.value : ""
    };
    /* text/plain avoids a CORS preflight; Apps Script parses the JSON body */
    fetch(ENQUIRY_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    }).then(function(res){
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json().catch(function(){ return { ok: true }; });
    }).then(function(data){
      if (data && data.ok === false) throw new Error(data.error || "Send failed");
      showThankYou();
    }).catch(function(){
      showFormError();
    }).then(function(){
      sending = false;
      sendBtn.disabled = false;
      sendBtn.removeAttribute("aria-busy");
      sendBtn.innerHTML = sendBtnHTML;
    });
  });

  document.getElementById("sendAnotherBtn").addEventListener("click", function(){
    contactForm.reset();
    [["fName","errName"],["fPhone","errPhone"],["fEmail","errEmail"],["fMessage","errMessage"]]
    .forEach(function(pair){ clearError(document.getElementById(pair[0]), pair[1]); });
    var svcErr = document.getElementById("errService");
    if (svcErr){ svcErr.textContent = ""; svcErr.classList.remove("show"); }
    contactForm.querySelectorAll(".field.is-valid,.field.is-invalid").forEach(function(f){
      f.classList.remove("is-valid", "is-invalid");
    });
    refreshServiceField();
    showFormView();
    fields.name.focus();
    if (HAS_GSAP && typeof ScrollTrigger !== "undefined"){
      setTimeout(function(){ ScrollTrigger.refresh(); }, 100);
    }
  });


  document.getElementById("year").textContent = new Date().getFullYear();
  highlightService(activeId, false);

  /* ============================================================
     Animated video-style scenes replacing the illustration images.
     Looping GSAP timelines: build -> hold -> fade -> replay.
     Paused offscreen via IntersectionObserver; reduced motion
     gets a static composed frame. Without GSAP the SVG base
     state is already the composed frame.
     ============================================================ */
  (function initScenes(){
    var roots = document.querySelectorAll("[data-scene]");
    if (!roots.length || !HAS_GSAP) return;
    function q(root, sel){ return root.querySelector(sel); }
    function qa(root, sel){ return Array.prototype.slice.call(root.querySelectorAll(sel)); }
    function drawPrep(el){
      if (!el || !el.getTotalLength) return 0;
      var len = el.getTotalLength();
      el.style.strokeDasharray = len;
      el.style.strokeDashoffset = len;
      return len;
    }
    function finish(tl, root){
      tl.to(q(root, ".scene-inner"), { opacity: 0, duration: .28, ease: "power2.in" });
      return tl;
    }
    function base(root){
      var tl = gsap.timeline({ repeat: -1, paused: true, defaults: { ease: "power3.out" } });
      tl.fromTo(q(root, ".scene-inner"), { opacity: 0 }, { opacity: 1, duration: .18, ease: "power2.out" }, 0);
      return tl;
    }

    function heroScene(root){
      var tl = base(root);
      var chart = q(root, ".h-chart"); drawPrep(chart);
      tl.fromTo(q(root, ".h-panel"), { y: 46, opacity: 0, scale: .97, transformOrigin: "50% 50%" },
          { y: 0, opacity: 1, scale: 1, duration: .8 }, 0)
        .fromTo(q(root, ".h-phone"), { x: -48, opacity: 0, rotation: -14, svgOrigin: "78 288" },
          { x: 0, opacity: 1, rotation: -7, duration: .8 }, .15)
        .fromTo(qa(root, ".h-nav"), { y: -12, opacity: 0 },
          { y: 0, opacity: 1, duration: .5, stagger: .08 }, .45)
        .fromTo(qa(root, ".h-line"), { x: -26, opacity: 0 },
          { x: 0, opacity: 1, duration: .55, stagger: .08 }, .6)
        .fromTo(q(root, ".h-imgcard"), { scale: .9, opacity: 0, transformOrigin: "50% 50%" },
          { scale: 1, opacity: 1, duration: .6 }, .85)
        .fromTo(q(root, ".h-cta"), { scale: .8, opacity: 0, transformOrigin: "50% 50%" },
          { scale: 1, opacity: 1, duration: .5, ease: "back.out(1.8)" }, 1.0)
        .fromTo(q(root, ".h-cta2"), { opacity: 0, x: 16 }, { opacity: 1, x: 0, duration: .5 }, 1.12)
        .fromTo(q(root, ".h-growth"), { y: 48, opacity: 0, scale: .96, transformOrigin: "50% 50%" },
          { y: 0, opacity: 1, scale: 1, duration: .7 }, 1.25)
        .fromTo(qa(root, ".h-bars rect"), { scaleY: 0, transformOrigin: "50% 100%" },
          { scaleY: 1, duration: .55, stagger: .07, ease: "back.out(1.6)" }, 1.55)
        .to(chart, { strokeDashoffset: 0, duration: 1.0, ease: "power2.inOut" }, 1.7)
        .fromTo(q(root, ".h-chart-dot"), { scale: 0, transformOrigin: "50% 50%" },
          { scale: 1, duration: .4, ease: "back.out(2.2)" }, 2.55)
        .fromTo(q(root, ".h-cursor"), { x: 604, y: 502, opacity: 0 },
          { x: 198, y: 381, opacity: 1, duration: .9, ease: "power2.inOut" }, 2.0)
        .to(q(root, ".h-cursor"), { scale: .8, transformOrigin: "0% 0%", duration: .11, yoyo: true, repeat: 1, ease: "power2.inOut" }, 2.95)
        .fromTo(q(root, ".h-ripple"), { scale: .35, opacity: .85, transformOrigin: "50% 50%" },
          { scale: 2.9, opacity: 0, duration: .6, ease: "power2.out" }, 2.97)
        .fromTo(q(root, ".h-notif"), { y: -28, opacity: 0, scale: .93, transformOrigin: "50% 50%" },
          { y: 0, opacity: 1, scale: 1, duration: .55, ease: "back.out(1.7)" }, 3.15)
        .to(q(root, ".h-bell"), { rotation: 16, svgOrigin: "56 74", duration: .1, ease: "power2.out" }, 3.55)
        .to(q(root, ".h-bell"), { rotation: -12, svgOrigin: "56 74", duration: .12 }, 3.65)
        .to(q(root, ".h-bell"), { rotation: 0, svgOrigin: "56 74", duration: .16 }, 3.77)
        .fromTo(q(root, ".h-tag"), { x: -32, opacity: 0 },
          { x: 0, opacity: 1, duration: .55, ease: "back.out(1.6)" }, 3.4)
        .fromTo(q(root, ".h-chip-seo"), { y: -26, opacity: 0 },
          { y: 0, opacity: 1, duration: .55, ease: "back.out(1.6)" }, 3.55)
        .fromTo(q(root, ".h-chip-web"), { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: .55, ease: "back.out(1.6)" }, 3.7)
        .to(qa(root, ".h-chip"), { y: -5, duration: .9, yoyo: true, repeat: 1, ease: "sine.inOut", stagger: .12 }, 4.35)
        .fromTo(qa(root, ".h-spark"), { scale: 0, opacity: 0, transformOrigin: "50% 50%" },
          { scale: 1, opacity: 1, duration: .45, stagger: .1, ease: "back.out(2)" }, 3.6)
        .fromTo(q(root, ".h-shine"), { x: 0 }, { x: 780, duration: 1.1, ease: "power2.inOut" }, 3.8)
        .to(q(root, ".h-growth"), { y: -6, duration: .9, yoyo: true, repeat: 1, ease: "sine.inOut" }, 4.15)
        .to(q(root, ".h-notif"), { y: -5, duration: .85, yoyo: true, repeat: 1, ease: "sine.inOut" }, 4.25)
        .to({}, { duration: 1.2 });
      return finish(tl, root);
    }

    function brandScene(root){
      var tl = base(root);
      var ring = q(root, ".b-logo-ring"); drawPrep(ring);
      tl.fromTo(q(root, ".b-card"), { y: 38, opacity: 0, scale: .97, transformOrigin: "50% 50%" },
        { y: 0, opacity: 1, scale: 1, duration: .75 }, 0)
        .fromTo(q(root, ".b-head"), { y: -14, opacity: 0 }, { y: 0, opacity: 1, duration: .5 }, .4)
        .fromTo(q(root, ".b-visual"), { scale: .93, opacity: 0, transformOrigin: "50% 50%" },
          { scale: 1, opacity: 1, duration: .65 }, .55)
        .to(ring, { strokeDashoffset: 0, duration: .95, ease: "power2.inOut" }, .8)
        .fromTo(q(root, ".b-logo"), { scale: .55, opacity: 0, transformOrigin: "50% 50%" },
          { scale: 1, opacity: 1, duration: .55, ease: "back.out(1.9)" }, 1.05)
        .fromTo(qa(root, ".b-post-line"), { x: -20, opacity: 0 },
          { x: 0, opacity: 1, duration: .5, stagger: .1 }, 1.3)
        .fromTo(q(root, ".b-swatches"), { x: -34, opacity: 0 }, { x: 0, opacity: 1, duration: .6 }, .75)
        .fromTo(qa(root, ".b-swatch"), { scale: .6, opacity: 0, transformOrigin: "50% 50%" },
          { scale: 1, opacity: 1, duration: .45, stagger: .09, ease: "back.out(1.8)" }, 1.0)
        .fromTo(q(root, ".b-tools"), { x: 34, opacity: 0 }, { x: 0, opacity: 1, duration: .6 }, .85)
        .fromTo(qa(root, ".b-tool"), { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: .45, stagger: .09 }, 1.1)
        .fromTo(qa(root, ".b-story"), { scale: .45, opacity: 0, transformOrigin: "50% 50%" },
          { scale: 1, opacity: 1, duration: .5, stagger: .12, ease: "back.out(1.9)" }, 1.45)
        .fromTo(q(root, ".b-select"), { opacity: 0 }, { opacity: 1, duration: .45 }, 1.7)
        .to(q(root, ".b-select rect"), { strokeDashoffset: -56, duration: 1.7, ease: "none" }, 1.85)
        .fromTo(q(root, ".b-actions"), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: .5 }, 1.85)
        .fromTo(qa(root, ".b-caption"), { x: -18, opacity: 0 },
          { x: 0, opacity: 1, duration: .5, stagger: .1 }, 2.0)
        .fromTo(q(root, ".b-heart"), { fill: "rgba(124,58,237,0)" },
          { fill: "#7C3AED", duration: .3, immediateRender: false }, 3.02)
        .fromTo(q(root, ".b-cursor"), { x: 428, y: 138, opacity: 0 },
          { x: 184, y: 336, opacity: 1, duration: .85, ease: "power2.inOut" }, 2.2)
        .to(q(root, ".b-cursor"), { scale: .8, transformOrigin: "0% 0%", duration: .11, yoyo: true, repeat: 1, ease: "power2.inOut" }, 3.09)
        .to(q(root, ".b-heart-wrap"), { scale: 1.38, transformOrigin: "50% 50%", duration: .16, ease: "power2.out" }, 3.12)
        .to(q(root, ".b-heart-wrap"), { scale: 1, transformOrigin: "50% 50%", duration: .34, ease: "back.out(2.4)" }, 3.28)
        .fromTo(qa(root, ".b-float-heart"), { y: 36, opacity: 0 },
          { y: -26, opacity: 1, duration: .85, stagger: .13, ease: "power2.out" }, 3.18)
        .to(qa(root, ".b-float-heart"), { y: -52, opacity: 0, duration: .55, stagger: .13, ease: "power2.in" }, 4.0)
        .fromTo(q(root, ".b-comment"), { y: 26, opacity: 0, scale: .93, transformOrigin: "50% 50%" },
          { y: 0, opacity: 1, scale: 1, duration: .55, ease: "back.out(1.7)" }, 3.45)
        .fromTo(qa(root, ".b-spark"), { scale: 0, opacity: 0, transformOrigin: "50% 50%" },
          { scale: 1, opacity: 1, duration: .45, stagger: .1, ease: "back.out(2)" }, 3.7)
        .to({}, { duration: 1.35 });
      return finish(tl, root);
    }

    function storeScene(root){
      var tl = base(root);
      var check = q(root, ".e-check"); drawPrep(check);
      qa(root, ".e-link").forEach(drawPrep);
      tl.fromTo(q(root, ".e-store"), { y: 38, opacity: 0, scale: .97, transformOrigin: "50% 50%" },
        { y: 0, opacity: 1, scale: 1, duration: .75 }, 0)
        .fromTo(qa(root, ".e-stripe"), { scaleY: 0, transformOrigin: "50% 0%" },
          { scaleY: 1, duration: .5, stagger: .055, ease: "back.out(1.5)" }, .35)
        .fromTo(qa(root, ".e-product"), { y: 28, opacity: 0, scale: .94, transformOrigin: "50% 50%" },
          { y: 0, opacity: 1, scale: 1, duration: .55, stagger: .11, ease: "back.out(1.45)" }, .6)
        .fromTo(q(root, ".e-pay"), { x: 48, y: -20, opacity: 0, rotation: 6, transformOrigin: "50% 50%" },
          { x: 0, y: 0, opacity: 1, rotation: 0, duration: .65 }, 1.15)
        .fromTo(q(root, ".e-cart"), { scale: .55, opacity: 0, transformOrigin: "50% 50%" },
          { scale: 1, opacity: 1, duration: .55, ease: "back.out(1.9)" }, 1.35)
        .to(q(root, ".e-add"), { scale: 1.45, transformOrigin: "50% 50%", duration: .18, yoyo: true, repeat: 1, ease: "power2.out" }, 1.8)
        .fromTo(q(root, ".e-fly"), { attr: { cx: 182, cy: 190 }, opacity: 0 },
          { attr: { cx: 268, cy: 132 }, opacity: 1, duration: .32, ease: "power2.out" }, 1.95)
        .to(q(root, ".e-fly"), { attr: { cx: 352, cy: 206 }, opacity: 0, duration: .34, ease: "power2.in" }, 2.27)
        .to(q(root, ".e-cart"), { rotation: 9, svgOrigin: "352 214", duration: .1, ease: "power2.out" }, 2.58)
        .to(q(root, ".e-cart"), { rotation: -7, svgOrigin: "352 214", duration: .13 }, 2.68)
        .to(q(root, ".e-cart"), { rotation: 0, svgOrigin: "352 214", duration: .16 }, 2.81)
        .fromTo(q(root, ".e-badge"), { scale: 0, transformOrigin: "50% 50%" },
          { scale: 1, duration: .45, ease: "back.out(2.4)" }, 2.6)
        .fromTo(q(root, ".e-order"), { y: 26, opacity: 0, scale: .93, transformOrigin: "50% 50%" },
          { y: 0, opacity: 1, scale: 1, duration: .55, ease: "back.out(1.7)" }, 2.8)
        .fromTo(q(root, ".e-flow"), { y: 32, opacity: 0 }, { y: 0, opacity: 1, duration: .6 }, 3.0)
        .fromTo(qa(root, ".e-node-bg"), { fill: "#0A1B5E" },
          { fill: "#2563EB", duration: .45, stagger: .3, immediateRender: false }, 3.3)
        .to(qa(root, ".e-link"), { strokeDashoffset: 0, duration: .5, stagger: .3, ease: "power2.inOut" }, 3.35)
        .fromTo(q(root, ".e-pulse"), { attr: { cx: 116 }, opacity: 0 },
          { attr: { cx: 464 }, opacity: 1, duration: 1.35, ease: "power1.inOut" }, 3.4)
        .to(q(root, ".e-pulse"), { opacity: 0, duration: .3 }, 4.72)
        .to(check, { strokeDashoffset: 0, duration: .5, ease: "power2.out" }, 4.45)
        .fromTo(qa(root, ".e-spark"), { scale: 0, opacity: 0, transformOrigin: "50% 50%" },
          { scale: 1, opacity: 1, duration: .45, stagger: .1, ease: "back.out(2)" }, 4.6)
        .to({}, { duration: 1.35 });
      return finish(tl, root);
    }

    var builders = { hero: heroScene, brand: brandScene, store: storeScene };
    var scenes = [];
    roots.forEach(function(root){
      var build = builders[root.getAttribute("data-scene")];
      if (!build) return;
      var tl = build(root);
      var starts = { hero: 1.3, brand: .95, store: 1.85 };
      var entry = { root: root, tl: tl, visible: false, started: false,
        startAt: starts[root.getAttribute("data-scene")] || 0 };
      scenes.push(entry);
      /* Poster frame: composed scene while offscreen / before first play */
      tl.progress(.72);
      tl.pause();
      root.setAttribute("data-scene-state", REDUCED ? "static" : "paused");
    });
    if (REDUCED || !scenes.length) return;
    function sync(entry){
      if (entry.visible && !document.hidden){
        /* Hero scene starts building as the preloader lifts */
        var pre = document.getElementById("preloader");
        if (!entry.started && entry.root.getAttribute("data-scene") === "hero" &&
            pre && !pre.classList.contains("done") && !entry.gateTimer && !entry.gateWaited){
          entry.gateTimer = setInterval(function(){
            if (pre.classList.contains("done")){
              clearInterval(entry.gateTimer); entry.gateTimer = null; sync(entry);
            }
          }, 200);
          setTimeout(function(){
            entry.gateWaited = true;
            if (entry.gateTimer){ clearInterval(entry.gateTimer); entry.gateTimer = null; }
            sync(entry);
          }, 4200);
          return;
        }
        if (!entry.started){ entry.started = true; entry.tl.play(entry.startAt); }
        else entry.tl.play();
        entry.root.setAttribute("data-scene-state", "playing");
      } else {
        entry.tl.pause();
        entry.root.setAttribute("data-scene-state", "paused");
      }
    }
    if ("IntersectionObserver" in window){
      var io = new IntersectionObserver(function(entries){
        entries.forEach(function(en){
          scenes.forEach(function(entry){
            if (entry.root === en.target){ entry.visible = en.isIntersecting; sync(entry); }
          });
        });
      }, { threshold: .15 });
      scenes.forEach(function(entry){ io.observe(entry.root); });
    } else {
      scenes.forEach(function(entry){ entry.visible = true; sync(entry); });
    }
    document.addEventListener("visibilitychange", function(){
      scenes.forEach(sync);
    });
  })();

  /* ============================================================
     GSAP — preloader, hero intro, ScrollTrigger choreography
     ============================================================ */
  var preloader = document.getElementById("preloader");
  var preFinished = false, preTl = null, preRaf = null, heroIntroDone = false;
  function killPreloader(){
    if (preloader) preloader.classList.add("done");
    document.body.classList.remove("pre-lock");
    if (preRaf) cancelAnimationFrame(preRaf);
    preRaf = null;
    /* On a mid-page reload the browser restores the scroll position
       while the preloader locks scrolling, and that jump may not fire
       a scroll event ScrollTrigger can react to. Refresh once the lock
       lifts (and again shortly after, once restoration settles) so
       scrubbed dimming — mission quote, stacked service cards, hero
       fade — matches where the visitor actually landed instead of
       leaving fonts dull with their colour washed out. */
    if (typeof ScrollTrigger !== "undefined"){
      requestAnimationFrame(function(){ ScrollTrigger.refresh(); });
      setTimeout(function(){ ScrollTrigger.refresh(); }, 160);
      setTimeout(function(){ ScrollTrigger.refresh(); }, 520);
    }
  }
  function finishPreloader(instant){
    if (preFinished) return;
    preFinished = true;
    if (preTl) preTl.kill();
    if (HAS_GSAP && !REDUCED && !instant){
      /* inner content drifts up first, then the curtain lifts with a
         cyan edge and the hero headline rises into the reveal */
      gsap.to(".pre-inner", { y: -30, opacity: 0, duration: 0.28, ease: "power2.in" });
      gsap.to(".pre-hud, .pre-skip", { opacity: 0, duration: 0.22, ease: "power1.out" });
      gsap.to(preloader, {
        yPercent: -100, duration: 0.58, delay: 0.08, ease: "power4.inOut",
        onComplete: function(){
          killPreloader();
          if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
        }
      });
      setTimeout(heroIntro, 190);
    } else if (HAS_GSAP && REDUCED && !instant){
      gsap.to(preloader, { opacity: 0, duration: 0.3, ease: "power1.out",
        onComplete: killPreloader });
    } else {
      killPreloader();
      if (HAS_GSAP){
        gsap.set(".hero-anim", { opacity: 1, clearProps: "transform" });
        gsap.set(".hero h1 .line-inner", { yPercent: 0, rotate: 0 });
      }
    }
  }
  /* hard cap: the loader never blocks content beyond ~3s */
  setTimeout(function(){ finishPreloader(true); }, 3000);
  if (preloader){
    preloader.addEventListener("pointerdown", function(){ finishPreloader(false); });
  }
  document.addEventListener("keydown", function(e){
    if (!preFinished && (e.key === "Escape" || e.key === "Enter")) finishPreloader(false);
  });
  setTimeout(function(){ /* failsafe: hero content always ends up visible */
    if (HAS_GSAP && !heroIntroDone){
      gsap.killTweensOf(".hero-anim, .hero h1 .line-inner");
      gsap.set(".hero-anim", { opacity: 1, clearProps: "transform" });
      gsap.set(".hero h1 .line-inner", { yPercent: 0, rotate: 0 });
    }
  }, 3400);

  function heroIntro(){
    if (!HAS_GSAP || REDUCED || heroIntroDone) return;
    heroIntroDone = true;
    var tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(".hero h1 .line-inner",
        { yPercent: 115, rotate: 2.5 },
        { yPercent: 0, rotate: 0, duration: 0.7, stagger: 0.09, ease: "power4.out", immediateRender: false })
      .fromTo(".hero-anim",
        { y: 36 },
        { y: 0, duration: 0.55, stagger: 0.07, immediateRender: false, clearProps: "transform" }, "-=0.45")
      .fromTo(".hud, .scroll-hint",
        { opacity: 0 },
        { opacity: 1, duration: 0.8, clearProps: "opacity" }, "-=0.4");
  }

  if (HAS_GSAP && !REDUCED){
    /* Premium preloader: DC logo assembles from pixel tiles inside a
       cyan progress ring, the agency name reveals letter by letter,
       then a curtain lift hands over to the hero intro. ~2.3s total,
       tap/click skips, hard cap above force-hides at 3s. */
    var counter = { v: 0 };
    var preCount = document.getElementById("preCount");
    var preBar = document.getElementById("preBar");
    var preDot = document.getElementById("preDot");
    var preRing = document.getElementById("preRing");
    var preStatus = document.getElementById("preStatus");
    var statuses = ["BUILDING THE EXPERIENCE…", "LOADING WEBGL SCENE…", "TUNING ANIMATIONS…", "READY."];
    var RING_C = 477.5;

    /* drifting cyan particles behind the logo */
    (function preParticles(){
      var canvas = document.getElementById("preParticles");
      if (!canvas || !canvas.getContext) return;
      var ctx = canvas.getContext("2d");
      var W = canvas.width = window.innerWidth;
      var H = canvas.height = window.innerHeight;
      var dots = [];
      var COUNT = window.innerWidth < 640 ? 38 : 64;
      for (var i = 0; i < COUNT; i++){
        dots.push({
          x: Math.random() * W, y: Math.random() * H,
          r: 0.8 + Math.random() * 2.1,
          vy: -(0.12 + Math.random() * 0.4),
          vx: (Math.random() - 0.5) * 0.16,
          a: 0.18 + Math.random() * 0.6,
          white: Math.random() < 0.22,
          ph: Math.random() * Math.PI * 2
        });
      }
      var t0 = performance.now();
      (function draw(now){
        if (preFinished) return;
        preRaf = requestAnimationFrame(draw);
        var t = ((now || t0) - t0) / 1000;
        ctx.clearRect(0, 0, W, H);
        for (var j = 0; j < dots.length; j++){
          var d = dots[j];
          d.y += d.vy; d.x += d.vx + Math.sin(t * 0.9 + d.ph) * 0.14;
          if (d.y < -6){ d.y = H + 6; d.x = Math.random() * W; }
          if (d.x < -6) d.x = W + 6;
          if (d.x > W + 6) d.x = -6;
          var tw = 0.65 + 0.35 * Math.sin(t * 2 + d.ph * 3);
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
          ctx.fillStyle = d.white
            ? "rgba(219,234,254," + (d.a * tw * 0.8) + ")"
            : "rgba(34,211,238," + (d.a * tw) + ")";
          ctx.fill();
        }
      })(t0);
    })();

    gsap.set(".pre-stage", { scale: 0.92 });
    gsap.set(".pre-tagline", { y: 14 });
    preTl = gsap.timeline();
    preTl
      /* logo pixel build-up, centre out */
      .to(".pre-stage", { scale: 1, duration: 1.1, ease: "power3.out" }, 0)
      .to(".pre-tile", {
        opacity: 1, scale: 1, duration: 0.55, ease: "power3.out",
        startAt: { opacity: 0, scale: 0.22 },
        stagger: { amount: 0.5, from: "center", grid: [10, 10] }
      }, 0.05)
      /* crisp logo crossfades over the assembled tiles */
      .to(".pre-logo-img", { opacity: 1, duration: 0.4, ease: "power2.out" }, 1.0)
      .to(".pre-tile", { opacity: 0, duration: 0.35, ease: "power2.out" }, 1.0)
      /* agency name, letter by letter */
      .to(".pre-word-1 .pre-letter", {
        yPercent: 0, duration: 0.62, stagger: 0.05, ease: "power4.out",
        startAt: { yPercent: 118 }
      }, 0.26)
      .to(".pre-word-2 .pre-letter", {
        yPercent: 0, duration: 0.52, stagger: 0.028, ease: "power4.out",
        startAt: { yPercent: 118 }
      }, 0.5)
      .to(".pre-tagline", { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, 0.85)
      .to(".pre-hud, .pre-skip", { opacity: 1, duration: 0.6, ease: "power2.out" }, 0.4)
      /* smooth counter drives bar, glow dot and the logo ring */
      .to(counter, {
        v: 100, duration: 1.42, ease: "power2.inOut",
        onUpdate: function(){
          var v = Math.round(counter.v);
          preCount.textContent = v;
          preBar.style.transform = "scaleX(" + (counter.v / 100) + ")";
          preDot.style.left = counter.v + "%";
          preRing.style.strokeDashoffset = RING_C * (1 - counter.v / 100);
          preStatus.textContent = statuses[Math.min(statuses.length - 1, Math.floor(v / 30))];
        }
      }, 0.08)
      .add(function(){ finishPreloader(false); }, 1.66);
  } else if (REDUCED){
    /* reduced motion: static logo + name, brief hold, short fade */
    setTimeout(function(){ finishPreloader(false); }, 450);
  } else {
    finishPreloader(true);
  }

  if (HAS_GSAP && typeof ScrollTrigger !== "undefined" && !REDUCED){

    /* One-shot entrance animations that also survive a mid-page reload:
       if the restored scroll position is already past the trigger, jump
       straight to the final (full-colour) state on refresh instead of
       waiting for an enter event that may never fire. */
    function entranceOnce(targets, fromVars, toVars, triggerEl, start){
      var vars = { paused: true, immediateRender: false };
      for (var k in toVars) vars[k] = toVars[k];
      var tween = gsap.fromTo(targets, fromVars, vars);
      ScrollTrigger.create({
        trigger: triggerEl, start: start, once: true,
        onEnter: function(){ tween.play(); },
        onRefresh: function(self){
          if (window.scrollY >= self.start) tween.progress(1);
        }
      });
      return tween;
    }

    /* Scroll progress bar */
    gsap.to("#progressBar", {
      scaleX: 1, ease: "none",
      scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 }
    });

    /* Hero content drifts/fades as you leave */
    gsap.to(".hero-copy", {
      y: -70, opacity: 0.25, ease: "none",
      scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true }
    });
    gsap.to(".hero-visual", {
      y: 60, scale: 0.965, ease: "none",
      scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true }
    });

    /* Infinite marquee with scroll-velocity kick */
    var marqueeTween = gsap.to("#marqueeTrack", { xPercent: -50, duration: 20, ease: "none", repeat: -1 });
    ScrollTrigger.create({
      onUpdate: function(self){
        var v = Math.abs(self.getVelocity()) / 900;
        gsap.to(marqueeTween, { timeScale: 1 + Math.min(v, 3.2), duration: 0.25, overwrite: true });
        gsap.to(marqueeTween, { timeScale: 1, duration: 0.9, delay: 0.3, overwrite: false });
      }
    });

    /* Section reveals — IntersectionObserver driven so content can
       never get stuck invisible, however the visitor scrolls. */
    var revealEls = gsap.utils.toArray(".reveal");
    if ("IntersectionObserver" in window){
      var rio = new IntersectionObserver(function(entries){
        entries.forEach(function(en, idx){
          if (!en.isIntersecting) return;
          rio.unobserve(en.target);
          gsap.fromTo(en.target,
            { y: 46, scale: 0.985 },
            { y: 0, scale: 1, duration: 0.95, delay: Math.min(idx, 5) * 0.07,
              ease: "power3.out", clearProps: "transform" });
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });
      revealEls.forEach(function(el){ rio.observe(el); });
    }

    /* Giant outline words drift sideways */
    gsap.utils.toArray("[data-drift]").forEach(function(el, i){
      gsap.fromTo(el,
        { x: i % 2 ? -160 : 40 },
        { x: i % 2 ? 40 : -260, ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: 1.1 } });
    });

    /* Mission quote: word-by-word illumination on scrub */
    var quote = document.getElementById("missionQuote");
    (function splitWords(node){
      Array.prototype.slice.call(node.childNodes).forEach(function(child){
        if (child.nodeType === 3){
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function(part){
            if (!part) return;
            if (/^\s+$/.test(part)){ frag.appendChild(document.createTextNode(" ")); }
            else {
              var s = document.createElement("span");
              s.className = "w"; s.textContent = part;
              frag.appendChild(s);
            }
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1){
          splitWords(child);
          Array.prototype.forEach.call(child.querySelectorAll(".w"), function(w){ w.classList.add("grad"); });
        }
      });
    })(quote);
    gsap.to("#missionQuote .w", {
      opacity: 1, stagger: 0.06, ease: "none",
      scrollTrigger: { trigger: quote, start: "top 82%", end: "bottom 45%", scrub: 0.6 }
    });

    /* Animated counters */
    gsap.utils.toArray("[data-count]").forEach(function(el){
      var target = parseInt(el.getAttribute("data-count"), 10);
      var obj = { v: 0 };
      ScrollTrigger.create({
        trigger: el, start: "top 94%", once: true,
        onEnter: function(){
          gsap.to(obj, {
            v: target, duration: 1.5, ease: "power2.out",
            onUpdate: function(){ el.textContent = Math.round(obj.v); }
          });
        }
      });
    });


    /* Giant hero word drifts against the scroll */
    gsap.to("#heroBgWord", {
      xPercent: -58, ease: "none",
      scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 1 }
    });

    /* Split-word headline reveals */
    gsap.utils.toArray(".sec-head h2, .split h3").forEach(function(h){
      (function splitWords(node){
        Array.prototype.slice.call(node.childNodes).forEach(function(child){
          if (child.nodeType === 3){
            var frag = document.createDocumentFragment();
            child.textContent.split(/(\s+)/).forEach(function(part){
              if (!part) return;
              if (/^\s+$/.test(part)){ frag.appendChild(document.createTextNode(" ")); }
              else {
                var sp = document.createElement("span");
                sp.className = "split-word"; sp.textContent = part;
                frag.appendChild(sp);
              }
            });
            node.replaceChild(frag, child);
          } else if (child.nodeType === 1){ splitWords(child); }
        });
      })(h);
      h.querySelectorAll(".grad .split-word").forEach(function(w){ w.classList.add("grad"); });
      var words = h.querySelectorAll(".split-word");
      entranceOnce(words,
        { yPercent: 70, rotate: 2 },
        { yPercent: 0, rotate: 0, duration: 0.85, stagger: 0.055, ease: "power4.out",
          clearProps: "transform" },
        h, "top 88%");
    });

    /* ---- Stacked service cards: each card scales back and dims
       as the next card stacks over it ---- */
    var svcCards = gsap.utils.toArray("#serviceStack .svc-card");
    svcCards.forEach(function(card, i){
      var next = svcCards[i + 1];
      if (!next) return;
      gsap.to(card, {
        scale: 0.94, ease: "none",
        scrollTrigger: { trigger: next, start: "top bottom", end: "top top+=140", scrub: true }
      });
      var dim = card.querySelector(".svc-dim");
      if (dim) gsap.to(dim, {
        opacity: 0.5, ease: "none",
        scrollTrigger: { trigger: next, start: "top bottom", end: "top top+=140", scrub: true }
      });
    });

    /* Nav link follows the section you are reading */
    ["about", "why", "services", "process", "packages", "faq"].forEach(function(id){
      var link = document.querySelector('.nav-links a[href="#' + id + '"]');
      var sec = document.getElementById(id);
      if (!link || !sec) return;
      ScrollTrigger.create({
        trigger: sec, start: "top 45%", end: "bottom 45%",
        toggleClass: { targets: link, className: "active" }
      });
    });

    /* Frameless showcase scenes settle in on scroll */
    gsap.utils.toArray(".split-media").forEach(function(media){
      gsap.fromTo(media,
        { scale: 0.96, y: 34 },
        { scale: 1, y: 0, ease: "none",
          scrollTrigger: { trigger: media, start: "top bottom", end: "top 42%", scrub: 0.8 } });
    });
    gsap.utils.toArray(".check-list").forEach(function(list){
      entranceOnce(list.querySelectorAll("li"),
        { x: -26, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: "power3.out",
          clearProps: "transform,opacity" },
        list, "top 86%");
    });

    /* Mission logo + pillars */
    gsap.fromTo(".mission-logo",
      { scale: 0.93, y: 46 },
      { scale: 1, y: 0, ease: "none",
        scrollTrigger: { trigger: ".mission-logo", start: "top bottom", end: "top 38%", scrub: 0.8 } });
    /* Contact fields cascade in */
    entranceOnce(".contact-form .field, .contact-form .form-actions",
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.75, stagger: 0.09, ease: "power3.out",
        clearProps: "transform,opacity" },
      "#contactForm", "top 84%");

    /* Giant footer word drifts across as you reach the end */
    gsap.fromTo(".foot-word",
      { xPercent: 2.5 },
      { xPercent: -4.5, ease: "none",
        scrollTrigger: { trigger: "footer", start: "top bottom", end: "bottom bottom", scrub: 0.8 } });

    /* Scramble-decode eyebrows when they enter */
    var GLYPHS = "!<>-_\\/[]{}=+*^?#01";
    gsap.utils.toArray("[data-scramble]").forEach(function(el){
      var original = el.textContent;
      ScrollTrigger.create({
        trigger: el, start: "top 90%", once: true,
        onEnter: function(){
          var frame = 0, total = 26;
          var iv = setInterval(function(){
            frame++;
            var reveal = Math.floor((frame / total) * original.length);
            var out = "";
            for (var i = 0; i < original.length; i++){
              out += i < reveal || original[i] === " "
                ? original[i]
                : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            }
            el.textContent = out;
            if (frame >= total){ clearInterval(iv); el.textContent = original; }
          }, 34);
        }
      });
    });

    /* Web fonts swap in after first paint and shift section heights;
       refresh once they (and the full page) settle so trigger positions
       — and the dim/bright states tied to them — stay accurate,
       including when the browser restores a mid-page scroll position. */
    window.addEventListener("load", function(){ ScrollTrigger.refresh(); });
    if (document.fonts && document.fonts.ready){
      document.fonts.ready.then(function(){ ScrollTrigger.refresh(); });
    }
  } else {
    /* No GSAP / reduced motion: everything simply visible, counters final */
    document.querySelectorAll("[data-count]").forEach(function(el){
      el.textContent = el.getAttribute("data-count");
    });
    var q = document.getElementById("missionQuote");
    if (q) q.querySelectorAll(".w").forEach(function(w){ w.style.opacity = "1"; });
    var track2 = document.getElementById("marqueeTrack");
    if (track2 && !REDUCED){
      track2.style.animation = "none";
    }
  }

  /* ---------- Pointer micro-interactions (desktop) ---------- */
  if (FINE && !REDUCED){
    /* Cursor glow follows with lag */
    var glow = document.getElementById("cursorGlow");
    if (HAS_GSAP){
      var gx = gsap.quickTo(glow, "x", { duration: 0.55, ease: "power3.out" });
      var gy = gsap.quickTo(glow, "y", { duration: 0.55, ease: "power3.out" });
      window.addEventListener("pointermove", function(e){
        glow.style.opacity = "1";
        gx(e.clientX); gy(e.clientY);
      }, { passive: true });
    }


    /* Custom cursor: instant dot + lagging ring that grows on interactive elements */
    var cDot = document.getElementById("cursorDot");
    var cRing = document.getElementById("cursorRing");
    if (HAS_GSAP && cDot && cRing){
      var rx = gsap.quickTo(cRing, "x", { duration: 0.38, ease: "power3.out" });
      var ry = gsap.quickTo(cRing, "y", { duration: 0.38, ease: "power3.out" });
      window.addEventListener("pointermove", function(e){
        cDot.style.opacity = "1"; cRing.style.opacity = "1";
        gsap.set(cDot, { x: e.clientX, y: e.clientY });
        rx(e.clientX); ry(e.clientY);
      }, { passive: true });
      document.addEventListener("pointerover", function(e){
        cRing.classList.toggle("grow", !!(e.target.closest && e.target.closest("a, button, input, select, textarea")));
      }, { passive: true });
    }

    /* Pointer-tracked cyan rim light on glass cards */
    document.addEventListener("pointermove", function(e){
      var card = e.target.closest ? e.target.closest(".rim") : null;
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    }, { passive: true });

    /* Magnetic buttons */
    if (HAS_GSAP){
      document.querySelectorAll(".magnetic").forEach(function(btn){
        btn.addEventListener("pointermove", function(e){
          var r = btn.getBoundingClientRect();
          gsap.to(btn, {
            x: (e.clientX - r.left - r.width / 2) * 0.28,
            y: (e.clientY - r.top - r.height / 2) * 0.34,
            duration: 0.4, ease: "power3.out"
          });
        });
        btn.addEventListener("pointerleave", function(){
          gsap.to(btn, { x: 0, y: 0, duration: 0.65, ease: "elastic.out(1, 0.45)" });
        });
      });
    }

    /* 3D tilt cards */
    if (HAS_GSAP){
      document.querySelectorAll("[data-tilt]").forEach(function(card){
        card.addEventListener("pointermove", function(e){
          var r = card.getBoundingClientRect();
          var px = (e.clientX - r.left) / r.width - 0.5;
          var py = (e.clientY - r.top) / r.height - 0.5;
          gsap.to(card, {
            rotateY: px * 9, rotateX: -py * 9, y: -5,
            transformPerspective: 900, duration: 0.45, ease: "power2.out"
          });
        });
        card.addEventListener("pointerleave", function(){
          gsap.to(card, { rotateY: 0, rotateX: 0, y: 0, duration: 0.7, ease: "power3.out" });
        });
      });

      /* Hero scene depth parallax: frameless layers drift at different rates */
      var heroEl = document.getElementById("hero");
      var layers = heroEl ? heroEl.querySelectorAll("[data-depth]") : [];
      if (heroEl && layers.length){
        heroEl.addEventListener("pointermove", function(e){
          var r = heroEl.getBoundingClientRect();
          var px = (e.clientX - r.left) / r.width - 0.5;
          var py = (e.clientY - r.top) / r.height - 0.5;
          layers.forEach(function(layer){
            var d = parseFloat(layer.getAttribute("data-depth")) || 0;
            gsap.to(layer, { x: px * d, y: py * d, duration: 0.7, ease: "power2.out", overwrite: "auto" });
          });
        }, { passive: true });
        heroEl.addEventListener("pointerleave", function(){
          layers.forEach(function(layer){
            gsap.to(layer, { x: 0, y: 0, duration: 0.9, ease: "power3.out", overwrite: "auto" });
          });
        });
      }
    }
  }
})();

}
