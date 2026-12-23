/* eslint-disable */
// @ts-nocheck
/* Converted from the original site behaviour script; runs once on mount. */
export function initParticles() {

/* ============================================================
   Whole-site particle background + pinned staircase process.
   Particles morph between formations as sections enter:
   hero DC network, about circles, why check, services orbit
   (six service nodes around one core), showcase waves,
   process staircase, packages tiers, FAQ question,
   contact envelope with enquiry-flow pulses, footer network.
   ============================================================ */
(function(){
  "use strict";
  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Particle background ---------- */
  (function initParticles(){
    var canvas = document.getElementById("siteParticles");
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    var W = 0, H = 0, raf = null, running = false, shape = "network", start = null, last = null, morphT = 99;
    var COUNT = window.innerWidth < 700 ? 190 : 540;
    var RS = window.innerWidth < 700 ? .92 : 1.22;
    /* Soft ice/cyan palette: visible on the dark blue bg, highlight kept subtle */
    var COLORS = ["165,243,252","103,232,249","125,211,252","147,197,253","224,242,254","196,181,253"];
    var mouse = {x:-9999, y:-9999, a:0, on:false};
    var particles = [], i;
    for (i = 0; i < COUNT; i++){
      var z = .35 + Math.random() * .65; /* depth layer */
      particles.push({
        x: Math.random(), y: Math.random(), vx: 0, vy: 0, tx: .5, ty: .5,
        z: z,
        r: (.75 + z * 1.55) * RS,
        c: COLORS[i % 13 === 12 ? 5 : i % 5],
        a: .40 + z * .34,
        ph: Math.random() * Math.PI * 2,
        delay: 0
      });
    }
    function line(pts,x1,y1,x2,y2,n){
      for (var k=0;k<=n;k++) pts.push([x1+(x2-x1)*k/n, y1+(y2-y1)*k/n]);
    }
    function rect(pts,x,y,w,h,n){
      var per = 2*(w+h), k, d;
      for (k=0;k<n;k++){
        d = per*k/n;
        if (d < w) pts.push([x+d, y]);
        else if (d < w+h) pts.push([x+w, y+(d-w)]);
        else if (d < 2*w+h) pts.push([x+w-(d-w-h), y+h]);
        else pts.push([x, y+h-(d-2*w-h)]);
      }
    }
    function circle(pts,cx,cy,r,n,aspect){
      for (var k=0;k<n;k++){
        var t = k/n*Math.PI*2;
        pts.push([cx + Math.cos(t)*r/aspect, cy + Math.sin(t)*r]);
      }
    }
    function ellipse(pts,cx,cy,rx,ry,tilt,n){
      var ct = Math.cos(tilt), st = Math.sin(tilt), k, t, ex, ey;
      for (k=0;k<n;k++){
        t = k/n*Math.PI*2; ex = Math.cos(t)*rx; ey = Math.sin(t)*ry;
        pts.push([cx + ex*ct - ey*st, cy + ex*st + ey*ct]);
      }
    }
    var textCache = {};
    function textPoints(text,x0,y0,x1,y1){
      var key = text+x0+","+y0+","+x1+","+y1;
      if (textCache[key]) return textCache[key];
      var pts = [], off = document.createElement("canvas");
      off.width = 360; off.height = 220;
      var octx = off.getContext("2d");
      octx.font = '800 158px "Bricolage Grotesque", Arial, sans-serif';
      octx.textAlign = "center"; octx.textBaseline = "middle";
      octx.fillStyle = "#fff";
      octx.fillText(text, 180, 116);
      var data = octx.getImageData(0,0,360,220).data, x, y;
      for (y=0;y<220;y+=4) for (x=0;x<360;x+=4){
        if (data[(y*360+x)*4+3] > 120)
          pts.push([x0+(x/360)*(x1-x0), y0+(y/220)*(y1-y0)]);
      }
      textCache[key] = pts;
      return pts;
    }
    function buildShape(name){
      var pts = [], aspect = Math.max(.45, W/Math.max(1,H)), k, r, c;
      if (name === "circles"){
        [.13,.21,.29,.37].forEach(function(rad){ circle(pts,.80,.50,rad,90,aspect); });
        circle(pts,.80,.50,.045,26,aspect);
        line(pts,.80,.13,.80,.87,40);
      } else if (name === "check"){
        circle(pts,.80,.50,.27,130,aspect);
        circle(pts,.80,.50,.20,90,aspect);
        line(pts,.80-.10/aspect,.52,.80-.025/aspect,.615,34);
        line(pts,.80-.025/aspect,.615,.80+.115/aspect,.40,44);
      } else if (name === "orbit"){
        /* What We Do: six services orbiting one core — tilted rings
           framing the stacked cards, a node for every service */
        ellipse(pts,.5,.5,.445,.395,-.24,120);
        ellipse(pts,.5,.5,.335,.295,.17,94);
        ellipse(pts,.5,.5,.225,.195,-.10,68);
        for (k=0;k<6;k++){
          var ang = k*Math.PI/3 + .35;
          var ex2 = Math.cos(ang)*.445, ey2 = Math.sin(ang)*.395;
          var nx = .5 + ex2*Math.cos(-.24) - ey2*Math.sin(-.24);
          var ny = .5 + ex2*Math.sin(-.24) + ey2*Math.cos(-.24);
          line(pts,.5,.5,nx,ny,9);
          circle(pts,nx,ny,.034,20,aspect);
        }
        circle(pts,.5,.5,.058,26,aspect);
        circle(pts,.5,.5,.032,16,aspect);
        for (k=0;k<30;k++){
          var ox = Math.abs(Math.sin(k*149.3)*24634.6345) % 1;
          var oy = Math.abs(Math.sin(k*271.9)*18231.9182) % 1;
          pts.push([.03 + ox*.94, .05 + oy*.9]);
        }
      } else if (name === "wave"){
        /* Showcase: three flowing content waves with glowing nodes */
        for (var wv=0;wv<3;wv++){
          var baseY = .29 + wv*.21, amp = .09 - wv*.013, phase = wv*1.2;
          for (k=0;k<=108;k++){
            var wx = .04 + .92*k/108;
            pts.push([wx, baseY + Math.sin(wx*Math.PI*3 + phase)*amp]);
          }
        }
        [[.16,.29,0],[.50,.29,0],[.84,.29,0],[.33,.50,1.2],[.67,.50,1.2],[.16,.71,2.4],[.50,.71,2.4],[.84,.71,2.4]].forEach(function(nd){
          circle(pts,nd[0],nd[1] + Math.sin(nd[0]*Math.PI*3 + nd[2])*(.09 - (nd[1] > .6 ? .026 : nd[1] > .4 ? .013 : 0)),.03,18,aspect);
        });
        for (k=0;k<34;k++){
          var vx = Math.abs(Math.sin(k*173.7)*31415.9265) % 1;
          var vy = Math.abs(Math.sin(k*229.1)*27182.8182) % 1;
          pts.push([.03 + vx*.94, .05 + vy*.9]);
        }
      } else if (name === "stairs"){
        var nodes = [[.10,.84],[.26,.685],[.42,.53],[.58,.375],[.74,.22],[.90,.09]];
        for (k=0;k<nodes.length-1;k++){
          line(pts,nodes[k][0],nodes[k][1],nodes[k+1][0],nodes[k][1],30);
          line(pts,nodes[k+1][0],nodes[k][1],nodes[k+1][0],nodes[k+1][1],30);
        }
        nodes.forEach(function(nd){ rect(pts,nd[0]-.028,nd[1]-.045,.056,.09,30); });
      } else if (name === "tiers"){
        rect(pts,.14,.60,.17,.27,66);
        rect(pts,.415,.43,.17,.44,80);
        rect(pts,.69,.24,.17,.63,96);
        line(pts,.14,.52,.875,.15,60);
        line(pts,.80,.15,.875,.15,14);
        line(pts,.875,.15,.875,.235,14);
      } else if (name === "question"){
        pts = pts.concat(textPoints("?",.66,.10,.95,.82));
        line(pts,.06,.86,.94,.86,70);
        circle(pts,.14,.86,.028,22,aspect);
        circle(pts,.50,.86,.028,22,aspect);
        circle(pts,.86,.86,.028,22,aspect);
      } else if (name === "envelope"){
        rect(pts,.16,.20,.68,.60,150);
        line(pts,.16,.20,.50,.53,64);
        line(pts,.84,.20,.50,.53,64);
        line(pts,.16,.80,.38,.47,44);
        line(pts,.84,.80,.62,.47,44);
        circle(pts,.055,.50,.035,26,aspect);
        circle(pts,.945,.50,.035,26,aspect);
        line(pts,.09,.50,.16,.50,12);
        line(pts,.84,.50,.91,.50,12);
      } else { /* network / DC */
        pts = pts.concat(textPoints("DC",.53,.13,.97,.85));
        var hubs = [[.08,.22],[.20,.55],[.07,.82],[.32,.30],[.38,.74],[.47,.48],[.16,.12],[.28,.88],[.44,.14]];
        hubs.forEach(function(hb){ circle(pts,hb[0],hb[1],.028,22,aspect); });
        for (k=0;k<hubs.length-1;k++)
          line(pts,hubs[k][0],hubs[k][1],hubs[k+1][0],hubs[k+1][1],26);
        line(pts,.47,.48,.60,.48,20);
        /* ambient starfield so no part of the hero sits empty */
        for (k=0;k<120;k++){
          var ax = Math.abs(Math.sin(k*127.1)*43758.5453) % 1;
          var ay = Math.abs(Math.sin(k*311.7)*12543.1234) % 1;
          pts.push([.025 + ax*.95, .04 + ay*.92]);
        }
      }
      return pts.length ? pts : [[.5,.5]];
    }
    function assign(name, snap, noStagger){
      shape = name;
      canvas.setAttribute("data-shape", name);
      var pts = buildShape(name);
      morphT = 0;
      particles.forEach(function(pt, idx){
        var t = pts[Math.floor(idx * pts.length / particles.length) % pts.length];
        pt.tx = t[0] + (((idx*37)%13)-6)*.0007;
        pt.ty = t[1] + (((idx*53)%13)-6)*.0009;
        /* staggered release: the formation assembles in a smooth wave */
        pt.delay = (snap || noStagger) ? 0 : ((idx*29) % 100) / 100 * .38;
        if (snap){ pt.x = pt.tx; pt.y = pt.ty; pt.vx = 0; pt.vy = 0; }
      });
    }
    function draw(t){
      if (!W || !H) return;
      ctx.clearRect(0,0,W,H);
      var k, pt, px = [], py = [], boost = [];
      var parX = mouse.on ? (mouse.x/W - .5) : 0;
      var parY = mouse.on ? (mouse.y/H - .5) : 0;
      for (k=0;k<particles.length;k++){
        pt = particles[k];
        var fx = REDUCED ? 0 : Math.sin(t*.5 + pt.ph) * (1.2 + pt.z*2.2);
        var fy = REDUCED ? 0 : Math.cos(t*.42 + pt.ph) * (1.2 + pt.z*2.2);
        px[k] = pt.x*W + fx - parX * pt.z * 14;
        py[k] = pt.y*H + fy - parY * pt.z * 14;
        boost[k] = 0;
        if (mouse.a > .01){
          var mdx = px[k]-mouse.x, mdy = py[k]-mouse.y;
          var md = Math.sqrt(mdx*mdx + mdy*mdy);
          if (md < 150) boost[k] = (1 - md/150) * mouse.a;
        }
      }
      /* connecting lines along the formation, fading with distance */
      var maxD = W < 700 ? 48 : 66;
      ctx.lineWidth = 1;
      for (k=0;k<particles.length-1;k++){
        var dx = px[k+1]-px[k], dy = py[k+1]-py[k];
        var d2 = dx*dx + dy*dy;
        if (d2 < maxD*maxD){
          var la = .16 * (1 - Math.sqrt(d2)/maxD) + .03;
          ctx.strokeStyle = "rgba(103,232,249," + la.toFixed(3) + ")";
          ctx.beginPath(); ctx.moveTo(px[k],py[k]); ctx.lineTo(px[k+1],py[k+1]); ctx.stroke();
        }
      }
      /* cursor constellation lines */
      if (mouse.a > .01){
        for (k=0;k<particles.length;k++){
          if (boost[k] > .12){
            ctx.strokeStyle = "rgba(165,243,252," + (boost[k]*.18).toFixed(3) + ")";
            ctx.beginPath(); ctx.moveTo(mouse.x,mouse.y); ctx.lineTo(px[k],py[k]); ctx.stroke();
          }
        }
      }
      for (k=0;k<particles.length;k++){
        pt = particles[k];
        var tw = REDUCED ? 1 : .88 + .12*Math.sin(t*1.15 + pt.ph);
        var alpha = Math.min(1, pt.a*tw + boost[k]*.25);
        if (pt.z > .7){ /* soft halo on the nearest layers */
          ctx.fillStyle = "rgba(" + pt.c + "," + (alpha*.08).toFixed(3) + ")";
          ctx.beginPath(); ctx.arc(px[k],py[k],pt.r*2.4,0,Math.PI*2); ctx.fill();
        }
        ctx.fillStyle = "rgba(" + pt.c + "," + alpha.toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(px[k], py[k], pt.r * (1 + boost[k]*.35), 0, Math.PI*2);
        ctx.fill();
        if (pt.z > .9){ /* bright core */
          ctx.fillStyle = "rgba(255,255,255," + (alpha*.45).toFixed(3) + ")";
          ctx.beginPath(); ctx.arc(px[k],py[k],pt.r*.42,0,Math.PI*2); ctx.fill();
        }
      }
      if (shape === "envelope" && !REDUCED){
        /* Enquiry flow: pulses travel sender -> envelope -> reply */
        var flow = [[.055,.50],[.16,.50],[.50,.53],[.84,.50],[.945,.50]];
        var segs = [], total = 0, s2;
        for (s2=0;s2<flow.length-1;s2++){
          var len = Math.hypot((flow[s2+1][0]-flow[s2][0])*W,(flow[s2+1][1]-flow[s2][1])*H);
          segs.push(len); total += len;
        }
        for (var pulse=0;pulse<3;pulse++){
          var d = ((t*.14 + pulse/3) % 1) * total, acc = 0, qx = flow[0][0], qy = flow[0][1];
          for (s2=0;s2<segs.length;s2++){
            if (d <= acc + segs[s2]){
              var f = segs[s2] ? (d-acc)/segs[s2] : 0;
              qx = flow[s2][0] + (flow[s2+1][0]-flow[s2][0])*f;
              qy = flow[s2][1] + (flow[s2+1][1]-flow[s2][1])*f;
              break;
            }
            acc += segs[s2];
          }
          ctx.fillStyle = "rgba(224,242,254,.75)";
          ctx.shadowColor = "rgba(34,211,238,.55)"; ctx.shadowBlur = 10;
          ctx.beginPath(); ctx.arc(qx*W, qy*H, 3.6, 0, Math.PI*2); ctx.fill();
          ctx.shadowBlur = 0;
        }
        [.055,.945].forEach(function(nx2){
          ctx.strokeStyle = "rgba(103,232,249,.35)";
          ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.arc(nx2*W, .50*H, 13 + Math.sin(t*2.2)*2.5, 0, Math.PI*2); ctx.stroke();
        });
      }
    }
    function frame(now){
      if (!running) return;
      if (start === null) start = now;
      if (last === null) last = now;
      var dt = Math.min(.033, Math.max(.001, (now-last)/1000));
      last = now;
      morphT += dt;
      var t = (now-start)/1000;
      mouse.a += ((mouse.on ? 1 : 0) - mouse.a) * Math.min(1, dt*5);
      particles.forEach(function(pt){
        if (morphT < pt.delay) return;
        /* near-critically-damped spring: smooth glide, gentle settle */
        var stiff = 15 + pt.z*19;
        var damp = 2*Math.sqrt(stiff)*.92;
        pt.vx += ((pt.tx-pt.x)*stiff - pt.vx*damp) * dt;
        pt.vy += ((pt.ty-pt.y)*stiff - pt.vy*damp) * dt;
        if (mouse.a > .01){
          var dx = pt.x*W - mouse.x, dy = pt.y*H - mouse.y;
          var dist = Math.sqrt(dx*dx + dy*dy), R = 145;
          if (dist > 1 && dist < R){
            var force = (1 - dist/R) * .85 * mouse.a * pt.z;
            pt.vx += (dx/dist) * force * dt;
            pt.vy += (dy/dist) * force * dt;
          }
        }
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
      });
      draw(t);
      raf = requestAnimationFrame(frame);
    }
    function setRunning(on){
      if (REDUCED){ draw(0); canvas.setAttribute("data-state","static"); return; }
      if (on && !running){ running = true; last = null; raf = requestAnimationFrame(frame); }
      else if (!on && running){ running = false; if (raf) cancelAnimationFrame(raf); raf = null; }
      canvas.setAttribute("data-state", running ? "playing" : "paused");
    }
    function resize(){
      W = window.innerWidth; H = window.innerHeight;
      var dpr = Math.min(window.devicePixelRatio || 1, W < 700 ? 1.5 : 1.75);
      canvas.width = Math.max(1, Math.round(W*dpr));
      canvas.height = Math.max(1, Math.round(H*dpr));
      ctx.setTransform(dpr,0,0,dpr,0,0);
      assign(shape, REDUCED, true);
      if (REDUCED) draw(0);
    }
    var sections = Array.prototype.slice.call(document.querySelectorAll("[data-particles]"));
    var checkQueued = false;
    function checkShape(){
      checkQueued = false;
      var lineY = window.innerHeight * .62, current = null;
      sections.forEach(function(sec){
        var r = sec.getBoundingClientRect();
        if (r.top <= lineY && r.bottom >= lineY) current = sec;
      });
      if (current){
        var name = current.getAttribute("data-particles");
        if (name && name !== shape){
          assign(name, REDUCED);
          if (REDUCED) draw(0);
        }
      }
    }
    function queueCheck(){
      if (!checkQueued){ checkQueued = true; requestAnimationFrame(checkShape); }
    }
    resize();
    assign("network", REDUCED);
    checkShape();
    setRunning(!document.hidden);
    if (document.fonts && document.fonts.ready){
      document.fonts.ready.then(function(){
        textCache = {};
        assign(shape, REDUCED, true);
        if (REDUCED) draw(0);
      });
    }
    if (!REDUCED && window.matchMedia("(hover: hover) and (pointer: fine)").matches){
      window.addEventListener("pointermove", function(e){
        mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = true;
      }, {passive:true});
      document.addEventListener("mouseleave", function(){ mouse.on = false; });
      window.addEventListener("blur", function(){ mouse.on = false; });
    }
    window.addEventListener("scroll", queueCheck, {passive:true});
    var resizeTimer = null;
    window.addEventListener("resize", function(){
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function(){ resize(); checkShape(); }, 160);
    }, {passive:true});
    document.addEventListener("visibilitychange", function(){ setRunning(!document.hidden); });
    setTimeout(checkShape, 900);
  })();

  /* ---------- How It Works: pinned staircase ---------- */
  (function initProcess(){
    var section = document.getElementById("process");
    if (!section) return;
    var STAGES = [
      {name:"Discover", desc:"Understand your business, goals, audience and project requirements.",
       chips:["Goals & audience","Requirements & scope","Market review"],
       icon:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.8-3.8"/>'},
      {name:"Strategy", desc:"Define the right approach, priorities and a clear project roadmap.",
       chips:["Project roadmap","Channel & content plan","Clear milestones"],
       icon:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>'},
      {name:"Design", desc:"Create the visual direction and user experience around your brand.",
       chips:["Wireframes & journeys","UI & visual direction","Interactive prototype"],
       icon:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'},
      {name:"Develop", desc:"Build and implement the solution — responsive, fast and scalable.",
       chips:["Responsive development","Integrations & setup","Testing across devices"],
       icon:'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>'},
      {name:"Launch", desc:"Test, optimise and launch your project with confidence.",
       chips:["Final checks","Go-live support","Analytics setup"],
       icon:'<path d="M5 15c-1.5 1.2-2 5-2 5s3.8-.5 5-2M14 4c3-2 7-2 7-2s0 4-2 7l-8 8-5-5z"/><circle cx="15" cy="9" r="2"/>'},
      {name:"Grow", desc:"Ongoing support and continuous improvement as your business grows.",
       chips:["SEO & marketing support","Updates & new features","Performance reviews"],
       icon:'<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>'}
    ];
    var nodes = Array.prototype.slice.call(section.querySelectorAll(".pp-node"));
    var dashes = Array.prototype.slice.call(section.querySelectorAll(".pp-dash"));
    var dashFills = dashes.map(function(d){ return d.querySelector("b"); });
    var path = document.getElementById("ppPathDone");
    var pixel = document.getElementById("ppPixel");
    var stageEl = document.getElementById("ppStage");
    var iconEl = document.getElementById("ppStageIcon");
    var titleEl = document.getElementById("ppStageTitle");
    var descEl = document.getElementById("ppStageDesc");
    var chipsEl = document.getElementById("ppStageChips");
    var pathLen = path && path.getTotalLength ? path.getTotalLength() : 0;
    if (path && pathLen){
      path.style.strokeDasharray = pathLen;
      path.style.strokeDashoffset = pathLen;
    }
    var active = 0; /* initial HTML already shows Discover */
    function setStage(idx){
      if (idx === active) return;
      active = idx;
      var st = STAGES[idx];
      iconEl.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + st.icon + '</svg>';
      titleEl.textContent = st.name;
      descEl.textContent = st.desc;
      chipsEl.innerHTML = st.chips.map(function(c){ return "<li>" + c + "</li>"; }).join("");
      section.setAttribute("data-active-stage", st.name);
      if (!REDUCED && stageEl.animate){
        Array.prototype.forEach.call(stageEl.children, function(child, k){
          child.animate(
            [{opacity: 0, transform: "translateY(20px)"}, {opacity: 1, transform: "translateY(0)"}],
            {duration: 480, delay: k * 70, easing: "cubic-bezier(.22,.9,.3,1)", fill: "backwards"});
        });
      }
    }
    function render(progress){
      progress = Math.min(1, Math.max(0, progress));
      var stageFloat = progress * (STAGES.length - 1);
      var idx = Math.round(stageFloat);
      setStage(idx);
      nodes.forEach(function(node, k){
        node.classList.toggle("done", k < idx);
        node.classList.toggle("active", k === idx);
        if (k === idx) node.setAttribute("aria-current", "step");
        else node.removeAttribute("aria-current");
      });
      dashes.forEach(function(dash, k){
        dash.classList.toggle("active", k === idx);
        var fill = Math.min(1, Math.max(0, stageFloat - k + 1));
        if (dashFills[k]) dashFills[k].style.transform = "scaleX(" + fill + ")";
      });
      if (path && pathLen){
        path.style.strokeDashoffset = pathLen * (1 - progress);
        var pt = path.getPointAtLength(progress * pathLen);
        pixel.style.left = pt.x + "%";
        pixel.style.top = pt.y + "%";
      }
      section.setAttribute("data-progress", progress.toFixed(3));
    }
    render(0);
    if (REDUCED) return; /* static list shown by CSS */
    if (typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined"){
      section.classList.add("pp-fallback");
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    /* Phone: premium vertical timeline instead of the pinned staircase.
       Desktop (>860px) keeps the pinned staircase exactly as before. */
    if (window.matchMedia("(max-width: 860px)").matches){
      var mCards = Array.prototype.slice.call(section.querySelectorAll(".pp-m-card"));
      var mFill = document.getElementById("ppMFill");
      var mList = section.querySelector(".pp-m-list");
      function setMobileActive(idx){
        mCards.forEach(function(card, k){
          card.classList.toggle("done", k < idx);
          card.classList.toggle("active", k === idx);
          if (k === idx) card.setAttribute("aria-current", "step");
          else card.removeAttribute("aria-current");
        });
        setStage(idx);
        section.setAttribute("data-active-stage", STAGES[idx].name);
      }
      setMobileActive(0);
      if (mList && mFill){
        ScrollTrigger.create({
          trigger: mList,
          start: "top 72%",
          end: "bottom 58%",
          scrub: .45,
          invalidateOnRefresh: true,
          onUpdate: function(self){
            mFill.style.transform = "scaleY(" + self.progress + ")";
            section.setAttribute("data-progress", self.progress.toFixed(3));
          },
          onRefresh: function(self){
            mFill.style.transform = "scaleY(" + self.progress + ")";
          }
        });
      }
      mCards.forEach(function(card, k){
        ScrollTrigger.create({
          trigger: card,
          start: "top 62%",
          end: "bottom 38%",
          onToggle: function(self){ if (self.isActive) setMobileActive(k); }
        });
        gsap.fromTo(card.querySelector(".pp-m-body"),
          {opacity: 0, y: 34},
          {opacity: 1, y: 0, duration: .8, ease: "power3.out", clearProps: "opacity,transform",
           scrollTrigger: {trigger: card, start: "top 88%", once: true}});
        card.addEventListener("click", function(){
          card.scrollIntoView({behavior: "smooth", block: "center"});
        });
      });
      window.addEventListener("load", function(){ ScrollTrigger.refresh(); });
      return;
    }
    var st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: function(){ return "+=" + Math.round(window.innerHeight * (window.innerWidth < 860 ? 3.4 : 3.2)); },
      pin: true,
      scrub: .55,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: function(self){ render(self.progress); },
      onRefresh: function(self){ render(self.progress); }
    });
    function jumpTo(idx){
      var target = st.start + (idx / (STAGES.length - 1)) * (st.end - st.start);
      window.scrollTo({top: target, behavior: "smooth"});
    }
    /* Header/footer Process links: native #process anchor lands at the
       end of the pin spacer (Grow). Scroll to the pin start instead so
       How It Works always opens on Discover. */
    document.querySelectorAll('a[href="#process"]').forEach(function(a){
      a.addEventListener("click", function(e){
        e.preventDefault();
        history.replaceState(null, "", "#process");
        window.scrollTo({top: st.start + 2, behavior: "smooth"});
        render(0);
      });
    });
    nodes.concat(dashes).forEach(function(el){
      el.addEventListener("click", function(){
        jumpTo(parseInt(el.getAttribute("data-stage"), 10) || 0);
      });
    });
    window.addEventListener("load", function(){ ScrollTrigger.refresh(); });
  })();
})();

}
