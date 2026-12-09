/* ==========================================================================
   XRNXV PORTFOLIO — BEHAVIOUR
   Content lives in js/config.js. You normally don't need to edit this file.
   ========================================================================== */
(function () {
  "use strict";

  var $ = function (s, ctx) { return (ctx || document).querySelector(s); };
  var $$ = function (s, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- Toast ---------- */
  var toastEl = $("#toast"), toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 3600);
  }

  /* ---------- Icons ---------- */
  var ICONS = {
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 100 12.32 6.16 6.16 0 000-12.32zM12 16a4 4 0 110-8 4 4 0 010 8zm6.4-11.85a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"/></svg>',
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .3a12 12 0 00-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 016 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 011.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0012 .3"/></svg>'
  };
  var FOLDER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/></svg>';
  var TROPHY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0V4zM17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3"/></svg>';
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z"/></svg>';
  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>';

  var cfg = (typeof SITE !== "undefined" && SITE) || {};

  /* ---------- Skills ---------- */
  function renderSkills() {
    var grid = $("#skills-grid");
    if (!grid || !cfg.skills) return;
    grid.innerHTML = cfg.skills.map(function (s, i) {
      return '<article class="card skill reveal" style="--d:' + (i % 4) * 70 + 'ms">' +
        '<div class="skill__top"><h3 class="skill__name">' + esc(s.name) + '</h3><span class="skill__tag">' + esc(s.tag || "") + '</span></div>' +
        '<div class="skill__level"><span>' + esc(s.level || "Learning") + '</span><span class="skill__learning">Actively learning</span></div>' +
        '</article>';
    }).join("");
    $$(".skill", grid).forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  /* ---------- Projects ---------- */
  function linkBtn(label, url, primary) {
    var cls = "btn btn--sm " + (primary ? "btn--primary" : "btn--ghost");
    if (url) return '<a class="' + cls + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + label + ' ' + ARROW.replace("<svg", '<svg width="16" height="16"') + '</a>';
    return '<span class="' + cls + '" aria-disabled="true" title="Link coming soon">' + label + ' &middot; soon</span>';
  }
  function renderProjects() {
    var grid = $("#projects-grid");
    if (!grid || !cfg.projects) return;
    grid.innerHTML = cfg.projects.map(function (p, i) {
      var tags = (p.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join("");
      return '<article class="card project reveal" style="--d:' + i * 90 + 'ms">' +
        '<div class="project__top"><span class="project__folder">' + FOLDER + '</span><span class="project__status">' + esc(p.status || "") + '</span></div>' +
        '<h3>' + esc(p.title) + '</h3>' +
        '<p>' + esc(p.description) + '</p>' +
        '<div class="project__tags">' + tags + '</div>' +
        '<div class="project__links">' + linkBtn("GitHub", p.github, false) + linkBtn("Live Demo", p.demo, true) + '</div>' +
        '</article>';
    }).join("");
  }

  /* ---------- Journey / Achievements / Learning ---------- */
  function renderJourney() {
    var el = $("#timeline");
    if (!el || !cfg.journey) return;
    el.innerHTML = cfg.journey.map(function (j, i) {
      return '<li class="card tl reveal' + (j.upcoming ? " tl--next" : "") + '" style="--d:' + i * 80 + 'ms"><h3>' + esc(j.title) + '</h3><p>' + esc(j.text) + '</p></li>';
    }).join("");
  }
  function renderAchievements() {
    var el = $("#ach-list");
    if (!el || !cfg.achievements) return;
    el.innerHTML = cfg.achievements.map(function (a, i) {
      var previewImage = a.preview || (a.certificateType === "image" ? a.certificate : "");
      var preview = previewImage
        ? '<a class="certificate-preview" href="' + esc(a.certificate) + '" target="_blank" rel="noopener noreferrer"><img src="' + esc(previewImage) + '" alt="' + esc(a.title) + ' certificate preview" loading="lazy"></a>'
        : '<div class="certificate-preview certificate-preview--pdf" aria-label="Certificate preview unavailable"><span>PDF</span><small>Original certificate</small></div>';
      var links = a.certificate
        ? '<div class="certificate-actions"><a class="btn btn--sm btn--ghost ach__certificate" href="' + esc(a.certificate) + '" target="_blank" rel="noopener noreferrer">View Certificate</a><a class="btn btn--sm btn--primary" href="' + esc(a.certificate) + '" download>Download Certificate</a></div>' : "";
      return '<article class="card ach__item reveal" style="--d:' + i * 80 + 'ms">' + preview +
        '<div class="ach__content"><h3>' + esc(a.title) + '</h3><p class="ach__org">' + esc(a.organization || "") + '</p><p>' + esc(a.text) + '</p>' + links + '</div></article>';
    }).join("");
  }

  function renderLearning() {
    var el = $("#learning-list");
    if (!el || !cfg.learning) return;
    el.innerHTML = cfg.learning.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("");
  }

  /* ---------- Contact: socials, email, form ---------- */
  function renderContact() {
    var socials = $("#socials");
    var s = cfg.social || {};
    var names = { linkedin: "LinkedIn", instagram: "Instagram", github: "GitHub" };
    socials.innerHTML = Object.keys(names).filter(function (k) { return s[k]; }).map(function (k) {
      return '<a class="social" href="' + esc(s[k]) + '" target="_blank" rel="noopener noreferrer" aria-label="' + names[k] + '" title="' + names[k] + '">' + ICONS[k] + '</a>';
    }).join("");

    var row = $("#email-row"), text = $("#email-text");
    if (cfg.email) {
      row.href = "mailto:" + cfg.email;
      text.textContent = cfg.email;
    } else {
      row.classList.add("is-placeholder");
      text.textContent = "your-email@example.com (add in js/config.js)";
      row.addEventListener("click", function (e) { e.preventDefault(); toast("Email isn't set yet. Add it in js/config.js."); });
    }

    var form = $("#contact-form"), note = $("#form-note");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      note.className = "form__note";
      var name = form.elements.name.value.trim();
      var sender = form.elements.email.value.trim();
      var msg = form.elements.message.value.trim();
      if (!name || !sender || !msg) { note.textContent = "Please complete your name, email address and message."; note.classList.add("err"); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sender)) { note.textContent = "Please enter a valid email address."; note.classList.add("err"); return; }
      if (!cfg.email) { note.textContent = "The contact email is not configured."; note.classList.add("err"); return; }
      var subject = "Portfolio message from " + name;
      var body = msg + "\n\nFrom: " + name + "\nReply to: " + sender;
      note.textContent = "Your email app should open with the message prepared. The website has not sent it; please review and press Send in your email app.";
      window.location.href = "mailto:" + cfg.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }

  /* ---------- CV download ---------- */
  function setupCV() {
    var btn = $("#cv-btn");
    if (!btn) return;
    if (cfg.cvFile) btn.setAttribute("href", cfg.cvFile);
    btn.addEventListener("click", function (e) {
      if (!cfg.cvFile) { e.preventDefault(); toast("CV not added yet. See the README."); return; }
      // On a web server, confirm the file exists before downloading.
      if (location.protocol === "http:" || location.protocol === "https:") {
        e.preventDefault();
        fetch(cfg.cvFile, { method: "HEAD" }).then(function (r) {
          if (!r.ok) { toast("CV file not found. Add it to the assets folder."); return; }
          var a = document.createElement("a");
          a.href = cfg.cvFile; a.download = ""; document.body.appendChild(a); a.click(); a.remove();
        }).catch(function () { toast("Couldn't reach the CV file."); });
      }
    });
  }

  /* ---------- Typing effect ---------- */
  function typing() {
    var el = $("#typing");
    var words = cfg.typing && cfg.typing.length ? cfg.typing : ["Student Developer"];
    if (reduceMotion) { el.textContent = words[0]; return; }
    var w = 0, c = 0, del = false;
    (function tick() {
      var word = words[w];
      el.textContent = word.slice(0, c);
      var delay = del ? 38 : 85;
      if (!del && c === word.length) { del = true; delay = 1500; }
      else if (del && c === 0) { del = false; w = (w + 1) % words.length; delay = 350; }
      else { c += del ? -1 : 1; }
      setTimeout(tick, delay);
    })();
  }

  /* ---------- Nav ---------- */
  function nav() {
    var navEl = $("#nav"), burger = $("#burger"), links = $("#nav-links");
    function onScroll() { navEl.classList.toggle("scrolled", window.scrollY > 24); }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    function close() { links.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-label", "Open menu"); }
    burger.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    $$("a", links).forEach(function (a) { a.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    document.addEventListener("click", function (e) { if (!navEl.contains(e.target)) close(); });

    // Active link highlighting
    var map = {};
    $$("a", links).forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var sections = Object.keys(map).map(function (id) { return document.getElementById(id); }).filter(Boolean);
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            $$("a", links).forEach(function (a) { a.classList.remove("active"); });
            if (map[en.target.id]) map[en.target.id].classList.add("active");
          }
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      sections.forEach(function (s) { io.observe(s); });
    }
  }

  /* ---------- Reveal on scroll + skill bars ---------- */
  function reveal() {
    var items = $$(".reveal");
    function show(el) {
      el.classList.add("in");
    }
    if (!("IntersectionObserver" in window)) { items.forEach(show); return; }
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) { if (en.isIntersecting) { show(en.target); obs.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Particle background ---------- */
  function particles() {
    var canvas = $("#bg-canvas");
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W, H, pts = [], running = true;

    function size() {
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.max(24, Math.min(70, Math.floor(W * H / 22000)));
      pts = [];
      for (var i = 0; i < count; i++) {
        pts.push({
          x: Math.random() * W, y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.18, vy: -(0.08 + Math.random() * 0.28),
          r: 0.6 + Math.random() * 1.5, a: 0.18 + Math.random() * 0.5
        });
      }
    }
    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.y < -6) { p.y = H + 6; p.x = Math.random() * W; }
        if (p.x < -6) p.x = W + 6; else if (p.x > W + 6) p.x = -6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.2832);
        ctx.fillStyle = "rgba(0,255,127," + p.a + ")";
        ctx.shadowColor = "rgba(0,255,127,0.8)";
        ctx.shadowBlur = 8;
        ctx.fill();
        // faint links between close particles
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d2 = dx * dx + dy * dy;
          if (d2 < 11000) {
            ctx.shadowBlur = 0;
            ctx.strokeStyle = "rgba(0,255,127," + (0.11 * (1 - d2 / 11000)) + ")";
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      }
      requestAnimationFrame(frame);
    }
    size();
    var rt;
    window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(size, 150); });
    document.addEventListener("visibilitychange", function () {
      running = !document.hidden;
      if (running && !reduceMotion) requestAnimationFrame(frame);
    });
    if (reduceMotion) {
      // Draw a single static frame
      running = true; frame(); running = false;
    } else {
      requestAnimationFrame(frame);
    }
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    $("#year").textContent = new Date().getFullYear();
    renderSkills();
    renderProjects();
    renderJourney();
    renderAchievements();
    renderLearning();
    renderContact();
    setupCV();
    typing();
    nav();
    reveal();
    particles();
  });
})();
