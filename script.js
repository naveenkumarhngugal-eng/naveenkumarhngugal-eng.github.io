/* ============================================================
   Navii's portfolio · behaviour
   ------------------------------------------------------------
   Small and dependency-free. Each block is independent, so you
   can delete any of them and nothing else breaks.
   ============================================================ */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- 1. Header gets a hairline once you scroll ---------- */
  var header = document.querySelector("[data-header]");
  if (header) {
    var onScrollHeader = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    onScrollHeader();
    window.addEventListener("scroll", onScrollHeader, { passive: true });
  }

  /* ---------- 2. Footer year ---------- */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- 3. Reveal sections as they come into view ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if (!reduceMotion && "IntersectionObserver" in window) {
    // stagger neighbours so a row of cards arrives in sequence, not all at once
    reveals.forEach(function (el, i) {
      el.style.setProperty("--i", i % 4);
    });

    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });

    reveals.forEach(function (el) { revealObserver.observe(el); });

    // the hero is above the fold: show it straight away, then wave hello
    var blob = document.querySelector(".char-blob");
    if (blob) setTimeout(function () { greet(blob); }, 700);

    // safety net: anything already on screen becomes visible even if the
    // observer never fired, so content can never get stuck invisible
    setTimeout(function () {
      reveals.forEach(function (el) {
        var box = el.getBoundingClientRect();
        if (box.top < window.innerHeight && box.bottom > 0) el.classList.add("is-in");
      });
    }, 1500);
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  function greet(el) {
    if (reduceMotion) return;
    el.classList.add("is-greeting");
    setTimeout(function () { el.classList.remove("is-greeting"); }, 3400);
  }

  /* ---------- 4. Characters drift a little as you scroll ---------- */
  var drifters = Array.prototype.slice.call(document.querySelectorAll(".char"));

  if (drifters.length && !reduceMotion) {
    var ticking = false;

    var drift = function () {
      ticking = false;
      var mid = window.innerHeight / 2;
      drifters.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        var distance = (rect.top + rect.height / 2 - mid) / mid; // -1 … 1
        var speed = parseFloat(el.getAttribute("data-parallax")) || 0;
        el.style.setProperty("--py", (distance * speed * 90).toFixed(1) + "px");
      });
    };

    var requestDrift = function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(drift);
    };

    drift();
    window.addEventListener("scroll", requestDrift, { passive: true });
    window.addEventListener("resize", requestDrift, { passive: true });
  }

  /* ---------- 5. Eyes follow the cursor (desktop, motion allowed) ---------- */
  if (canHover && !reduceMotion) {
    var pupils = Array.prototype.slice.call(document.querySelectorAll(".pupil"));
    var lookTick = false;
    var pointer = { x: 0, y: 0 };

    var look = function () {
      lookTick = false;
      pupils.forEach(function (pupil) {
        var host = pupil.closest(".char");
        if (!host) return;
        var rect = host.getBoundingClientRect();
        var dx = pointer.x - (rect.left + rect.width / 2);
        var dy = pointer.y - (rect.top + rect.height / 2);
        var reach = Math.min(1, Math.hypot(dx, dy) / (window.innerWidth / 2));
        var angle = Math.atan2(dy, dx);
        pupil.style.setProperty("--look-x", (Math.cos(angle) * reach * 3.2).toFixed(2) + "px");
        pupil.style.setProperty("--look-y", (Math.sin(angle) * reach * 2.6).toFixed(2) + "px");
      });
    };

    window.addEventListener("pointermove", function (event) {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      if (lookTick) return;
      lookTick = true;
      window.requestAnimationFrame(look);
    }, { passive: true });
  }

  /* ---------- 6. Hover moods: a character reacts when the cursor lands on it ---------- */
  if (canHover && !reduceMotion) {
    var MOOD_MS = 2400;

    Array.prototype.slice.call(document.querySelectorAll(".char[data-moods]")).forEach(function (char) {
      var moods = (char.getAttribute("data-moods") || "").split(",").map(function (m) {
        return m.trim();
      }).filter(Boolean);
      if (!moods.length) return;

      var next = 0;
      var timer;

      var clearMood = function () {
        moods.forEach(function (m) { char.classList.remove("is-" + m); });
      };

      char.addEventListener("pointerenter", function (event) {
        if (event.pointerType !== "mouse") return; // no cursor, no reaction
        clearTimeout(timer);
        clearMood();
        var mood = moods[next % moods.length];
        next += 1;
        char.classList.add("is-" + mood);
        timer = setTimeout(clearMood, MOOD_MS);
      });

      char.addEventListener("pointerleave", function () {
        clearTimeout(timer);
        timer = setTimeout(clearMood, 300);
      });
    });
  }

  /* ---------- 7. Reading progress, and which section you're looking at ---------- */
  var progressBar = document.querySelector("[data-progress]");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  var navTargets = navLinks.map(function (link) {
    return document.querySelector(link.getAttribute("href"));
  });

  if (progressBar || navLinks.length) {
    var onRead = function () {
      if (progressBar) {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        var done = max > 0 ? window.scrollY / max : 0;
        done = Math.min(1, Math.max(0, done));
        progressBar.style.transform = "scaleX(" + done.toFixed(4) + ")";
      }
      if (navLinks.length) {
        var line = window.scrollY + window.innerHeight * 0.35;
        var current = -1;
        navTargets.forEach(function (section, i) {
          if (section && section.offsetTop <= line) current = i;
        });
        navLinks.forEach(function (link, i) {
          link.classList.toggle("is-active", i === current);
        });
      }
    };
    onRead();
    window.addEventListener("scroll", onRead, { passive: true });
    window.addEventListener("resize", onRead, { passive: true });
  }

  /* ---------- 8. Placeholder links say so instead of jumping to the top ----------
     Delete this whole block once your links point at real URLs. */
  document.addEventListener("click", function (event) {
    var link = event.target.closest("a[data-placeholder-link]");
    if (!link) return;
    event.preventDefault();
    showHint("This link is still a placeholder. Put your real URL in index.html.");
  });

  var hintTimer;
  function showHint(text) {
    var hint = document.getElementById("placeholder-hint");
    if (!hint) {
      hint = document.createElement("p");
      hint.id = "placeholder-hint";
      hint.setAttribute("role", "status");
      hint.style.cssText = [
        "position:fixed", "left:50%", "bottom:1.5rem", "transform:translateX(-50%)",
        "z-index:90", "margin:0", "max-width:calc(100% - 2rem)",
        "padding:.7rem 1.1rem", "border-radius:999px",
        "background:var(--ink)", "color:var(--paper)",
        "font:500 .82rem/1.4 var(--font-body)", "text-align:center",
        "box-shadow:0 10px 30px -10px rgba(25,21,18,.6)",
        "opacity:0", "transition:opacity .25s ease", "pointer-events:none"
      ].join(";");
      document.body.appendChild(hint);
    }
    hint.textContent = text;
    window.requestAnimationFrame(function () { hint.style.opacity = "1"; });
    clearTimeout(hintTimer);
    hintTimer = setTimeout(function () { hint.style.opacity = "0"; }, 2600);
  }
})();
