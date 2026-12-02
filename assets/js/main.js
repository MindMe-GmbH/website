/* =========================================================================
   MindMe! — behaviour
   Depends on i18n.js (I18N, I18N_LANGS, I18N_DEFAULT, I18N_HTML).
   ========================================================================= */
(function () {
  "use strict";

  /* ---------- always open at the top ----------
     Mobile browsers restore the previous scroll position on reload/return, which
     can drop visitors mid-page (e.g. on the device render). Disable that and pin
     to the top on load, unless the URL points at a specific section (#concept). */
  try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch (e) {}
  if (!window.location.hash) {
    window.scrollTo(0, 0);
    window.addEventListener("load", function () { if (!window.location.hash) window.scrollTo(0, 0); });
  }

  /* ---------- safe storage (site must work if storage is blocked) ---------- */
  var STORE_KEY = "mindme.lang";
  function readLang() {
    try { return window.localStorage.getItem(STORE_KEY); } catch (e) { return null; }
  }
  function writeLang(v) {
    try { window.localStorage.setItem(STORE_KEY, v); } catch (e) { /* private mode — ignore */ }
  }
  /* First visit: use the browser's preferred language if we have it (e.g. de-DE -> de),
     otherwise English. After that the visitor's own choice (stored above) wins. */
  function browserLang() {
    var prefs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ""];
    for (var i = 0; i < prefs.length; i++) {
      var code = String(prefs[i]).slice(0, 2).toLowerCase();
      if (I18N_LANGS.indexOf(code) !== -1) return code;
    }
    return null;
  }

  /* ---------- i18n ---------- */
  function applyLang(lang) {
    if (I18N_LANGS.indexOf(lang) === -1) lang = I18N_DEFAULT;
    var dict = I18N[lang];

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var val = dict[key];
      if (val == null) return;
      if (I18N_HTML.has(key)) el.innerHTML = val;
      else el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (el) {
      var val = dict[el.getAttribute("data-i18n-aria-label")];
      if (val != null) el.setAttribute("aria-label", val);
    });

    document.documentElement.setAttribute("lang", lang);
    document.body.setAttribute("data-lang", lang);

    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    writeLang(lang);
  }

  /* ---------- nav: mobile toggle ---------- */
  function initNav() {
    var toggle = document.querySelector(".nav__toggle");
    var links = document.querySelector(".nav__links");
    if (toggle && links) {
      toggle.addEventListener("click", function () {
        var open = links.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      links.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          links.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  /* ---------- scroll-spy: highlight active nav link ---------- */
  function initScrollSpy() {
    var sections = Array.prototype.slice.call(document.querySelectorAll("section[id]"));
    var linkFor = {};
    document.querySelectorAll('.nav__links a[href^="#"]').forEach(function (a) {
      linkFor[a.getAttribute("href").slice(1)] = a;
    });
    if (!sections.length || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var a = linkFor[en.target.id];
        if (!a) return;
        if (en.isIntersecting) {
          Object.keys(linkFor).forEach(function (id) { linkFor[id].classList.remove("is-active"); });
          a.classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(function (s) { io.observe(s); });
  }

  /* ---------- reveal on scroll (reduced-motion aware) ---------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- concept video: activate embed from data-embed ---------- */
  function initConceptVideo() {
    var box = document.querySelector(".concept__video");
    if (!box) return;
    var embed = box.getAttribute("data-embed"); // e.g. "youtube:VIDEO_ID" or "vimeo:VIDEO_ID"
    if (!embed || embed.indexOf("VIDEO_ID") !== -1) return; // still a placeholder
    var parts = embed.split(":"), src = "";
    if (parts[0] === "youtube") src = "https://www.youtube-nocookie.com/embed/" + parts[1];
    else if (parts[0] === "vimeo") src = "https://player.vimeo.com/video/" + parts[1];
    if (!src) return;
    var iframe = document.createElement("iframe");
    iframe.src = src;
    iframe.title = "MindMe! concept presentation";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    box.innerHTML = "";
    box.appendChild(iframe);
  }

  /* ---------- contact form ----------
     No form-handling service is configured yet, so the form composes an email to
     the team via the visitor's mail app (data-mailto). To switch to a service
     (Formspree/Web3Forms/Basin) later, set data-endpoint on the form to its URL. */
  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;
    var status = form.querySelector(".form-status");
    var endpoint = form.getAttribute("data-endpoint") || "";
    var mailto = form.getAttribute("data-mailto") || "";
    var useService = endpoint && endpoint.indexOf("YOUR_FORM_ID") === -1;

    form.addEventListener("submit", function (e) {
      // Honeypot: if filled, silently drop (bot).
      var hp = form.querySelector('input[name="_gotcha"]');
      if (hp && hp.value) { e.preventDefault(); return; }

      // No service → open the visitor's mail app addressed to the team.
      if (!useService) {
        e.preventDefault();
        if (form.reportValidity && !form.reportValidity()) return;
        var val = function (n) { var el = form.querySelector('[name="' + n + '"]'); return el ? el.value : ""; };
        var subject = "MindMe! enquiry" + (val("name") ? " — " + val("name") : "");
        var body = "Name: " + val("name") + "\nEmail: " + val("email") + "\n\n" + val("message");
        window.location.href = "mailto:" + mailto +
          "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        setStatus("ok", I18N[curLang()]["contact.mailto"]);
        return;
      }

      // Service configured: AJAX submit for inline feedback (fall back to native POST without fetch).
      if (!window.fetch) { form.setAttribute("action", endpoint); return; }
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;
      setStatus("", "…");
      fetch(endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (r) {
          if (r.ok) { form.reset(); setStatus("ok", I18N[curLang()]["contact.ok"]); }
          else { setStatus("err", I18N[curLang()]["contact.err"]); }
        })
        .catch(function () { setStatus("err", I18N[curLang()]["contact.err"]); })
        .finally(function () { if (btn) btn.disabled = false; });
    });

    function setStatus(kind, msg) {
      if (!status) return;
      status.textContent = msg;
      status.className = "form-status" + (kind ? " is-" + kind : "");
    }
  }

  /* ---------- in-view autoplay (colour-change loop) ----------
     Videos marked data-inview-autoplay load nothing until scrolled to, play while
     visible and pause when off screen. With reduced motion they stay on the poster
     frame and get controls, so visitors can still start them by hand. */
  function initInViewVideos() {
    var vids = Array.prototype.slice.call(document.querySelectorAll("video[data-inview-autoplay]"));
    if (!vids.length) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function play(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    if (reduce) { vids.forEach(function (v) { v.controls = true; }); return; }
    if (!("IntersectionObserver" in window)) { vids.forEach(play); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) play(en.target); else en.target.pause();
      });
    }, { threshold: 0.25 });
    vids.forEach(function (v) { io.observe(v); });
  }

  /* ---------- colour-change caption: accent follows the device colour ----------
     Replays the timeline of make_color_cycle_bg.py (--mp4) against the video clock:
     each colour is held for `hold` frames, then cross-fades over `fade` frames with
     the same smootherstep ease, at 30 fps. Colours are the lit casing tone measured
     from each hold frame of the video. If the animation is re-rendered with other
     colours, order or timing, update this table to match. */
  var COLOR_CYCLE = {
    fps: 30, hold: 21, fade: 54,
    colors: [
      "#0EC6B5", // Teal
      "#80ABC4", // Steel Blue
      "#0A29E7", // Reflex Blue
      "#7D4289", // Violet
      "#B491C5", // Lavender
      "#E5C0C8", // Dusty Rose
      "#B6C5A6", // Sage Green
      "#E6CC1F", // Yellow
      "#FE8449", // Orange
      "#FD1632", // Red
      "#B6907F", // Mocha Mousse
      "#959599", // Gray
      "#069C7E"  // Green
    ]
  };

  function initColorCycleCaption() {
    var fig = document.querySelector(".color-cycle");
    var video = fig && fig.querySelector("video");
    if (!video) return;
    var cfg = COLOR_CYCLE, n = cfg.colors.length, per = cfg.hold + cfg.fade;
    var cols = cfg.colors.map(function (h) {
      return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)];
    });
    function ease(t) { return t * t * t * (t * (6 * t - 15) + 10); }
    function colorAt(seconds) {
      var f = Math.floor(seconds * cfg.fps + 0.01) % (per * n);
      var i = Math.floor(f / per), k = f % per, a = cols[i];
      if (k < cfg.hold) return a;
      var b = cols[(i + 1) % n], u = ease((k - cfg.hold + 1) / (cfg.fade + 1));
      return [0, 1, 2].map(function (c) { return Math.round(a[c] + (b[c] - a[c]) * u); });
    }
    // Set on the section (not the span) so the headline accent inherits it and it survives the
    // language switch replacing the headline's markup.
    var target = fig.closest("section") || fig;
    // --device-ink: dark or white text, whichever contrasts better with the current casing colour
    // (used by the pre-order button, whose background follows the casing colour too)
    function luminance(c) {
      var l = c.map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
      return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2];
    }
    var INK_L = luminance([26, 23, 20]);
    function paint(seconds) {
      var c = colorAt(seconds), L = luminance(c);
      var useInk = (L + 0.05) / (INK_L + 0.05) >= 1.05 / (L + 0.05);
      target.style.setProperty("--device", "rgb(" + c.join(",") + ")");
      target.style.setProperty("--device-ink", useInk ? "#1A1714" : "#FFFFFF");
    }
    paint(video.currentTime || 0);
    if ("requestVideoFrameCallback" in video) {
      // fires once per presented frame, with that frame's exact timestamp
      var onFrame = function (now, meta) { paint(meta.mediaTime); video.requestVideoFrameCallback(onFrame); };
      video.requestVideoFrameCallback(onFrame);
    } else {
      var raf = 0;
      var loop = function () { paint(video.currentTime); raf = video.paused ? 0 : requestAnimationFrame(loop); };
      video.addEventListener("play", function () { if (!raf) raf = requestAnimationFrame(loop); });
      video.addEventListener("seeked", function () { paint(video.currentTime); });
    }
  }

  /* ---------- concept videos: only one plays at a time ---------- */
  function initExclusiveVideos() {
    var vids = Array.prototype.slice.call(document.querySelectorAll(".concept__video video"));
    vids.forEach(function (v) {
      v.addEventListener("play", function () {
        vids.forEach(function (o) { if (o !== v && !o.paused) o.pause(); });
      });
    });
  }

  function curLang() { return document.body.getAttribute("data-lang") || I18N_DEFAULT; }

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    applyLang(readLang() || browserLang() || I18N_DEFAULT);
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.addEventListener("click", function () { applyLang(b.dataset.lang); });
    });
    initNav();
    initScrollSpy();
    initReveal();
    initConceptVideo();
    initContactForm();
    initInViewVideos();
    initColorCycleCaption();
    initExclusiveVideos();
  });
})();
