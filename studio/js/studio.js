/* ==========================================================================
   Truth Interactive — Studio page behaviour
   Renders the games sections from js/games.js and adds light interactions.
   Everything degrades gracefully: without JS the static page still reads.
   ========================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var games = Array.isArray(window.TI_GAMES) ? window.TI_GAMES : [];

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  var STATUS = {
    "released": "Out now",
    "coming-soon": "Coming soon",
    "in-development": "In development",
    "upcoming": "Upcoming"
  };
  var PLATFORM = { android: "Android", ios: "iOS", pc: "PC", console: "Console", web: "Web" };
  var STORE = {
    googlePlay: "Get it on Google Play",
    appStore: "Download on the App Store",
    steam: "View on Steam",
    epic: "View on Epic Games Store",
    itch: "View on itch.io"
  };
  var ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg>';

  function platforms(g) { return (g.platforms || []).map(function (p) { return PLATFORM[p] || p; }).join(" · "); }
  function isPC(g) { return (g.platforms || []).indexOf("pc") !== -1; }
  function storeButtons(g, cls) {
    var links = g.storeLinks || {};
    var out = Object.keys(links).filter(function (k) { return /^https:\/\//.test(links[k] || ""); }).map(function (k) {
      return '<a class="btn ' + cls + '" href="' + esc(links[k]) + '" target="_blank" rel="noopener">' + esc(STORE[k] || "Get the game") + ARROW +
        '<span class="visually-hidden"> (opens in a new tab)</span></a>';
    });
    if (!out.length && g.statusNote) {
      out.push('<span class="store-note"><span class="status-dot" aria-hidden="true"></span>' + esc(g.statusNote) + "</span>");
    }
    return out.join("");
  }

  /* ---------- renderers ---------- */
  function renderFlagship(g) {
    var media = g.trailer && g.trailer.src
      ? '<video muted loop playsinline preload="none" poster="' + esc(g.trailer.poster || g.cover) + '" aria-label="Muted gameplay trailer for ' + esc(g.title) + '">' +
        '<source src="' + esc(g.trailer.src) + '" type="video/mp4"></video>' +
        '<button class="stage-toggle" type="button" aria-pressed="false"><svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M2 1l9 5-9 5z"/></svg><span>Play trailer</span></button>'
      : '<img src="' + esc(g.cover) + '" alt="' + esc(g.title) + ' key art" loading="lazy">';

    var meta = [
      ["Genre", g.genre],
      ["Platform", platforms(g)],
      ["Orientation", g.orientation],
      ["Status", STATUS[g.status] ? '<span class="status"><span class="status-dot" aria-hidden="true"></span>' + esc(STATUS[g.status]) + "</span>" : ""]
    ].filter(function (r) { return r[1]; }).map(function (r) {
      return "<div><dt>" + r[0] + "</dt><dd>" + (r[0] === "Status" ? r[1] : esc(r[1])) + "</dd></div>";
    }).join("");

    var facts = (g.facts || []).map(function (f) {
      return '<li data-reveal><span class="fact-value">' + esc(f.value) + '</span><span class="fact-label">' + esc(f.label) + "</span></li>";
    }).join("");

    var worlds = (g.worlds || []).length
      ? '<ul class="worlds" data-reveal><li class="worlds-label">Worlds include</li>' + g.worlds.map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("") + "</ul>"
      : "";

    var shots = (g.screenshots || []).length
      ? '<div class="shots"><div class="shots-head"><h4 id="' + esc(g.id) + '-shots">Screenshots</h4>' +
        '<div class="rail-controls"><button class="rail-btn" type="button" data-dir="-1" aria-label="Previous screenshots"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M14 8H3M7 4L3 8l4 4"/></svg></button>' +
        '<button class="rail-btn" type="button" data-dir="1" aria-label="Next screenshots"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg></button></div></div>' +
        '<ul class="rail" tabindex="0" aria-labelledby="' + esc(g.id) + '-shots">' +
        g.screenshots.map(function (s, i) {
          return '<li><figure class="shot"><div class="shot-frame"><img src="' + esc(s.src) + '" alt="' + esc(s.alt) + '" width="540" height="960" loading="lazy" decoding="async"></div>' +
            "<figcaption><b>" + (i < 9 ? "0" : "") + (i + 1) + "</b>" + esc(s.caption) + "</figcaption></figure></li>";
        }).join("") + "</ul></div>"
      : "";

    return '<article class="flagship" id="' + esc(g.id) + '" aria-labelledby="' + esc(g.id) + '-title">' +
      '<div class="flagship-grid">' +
        '<div class="stage" data-reveal><div class="stage-frame">' + media +
          '<span class="stage-tag">Flagship &middot; ' + esc(isPC(g) ? "PC" : "Mobile") + "</span></div>" +
          (g.trailer ? '<p class="stage-caption"><span>Gameplay trailer &middot; muted</span><span>' + esc(g.title) + "</span></p>" : "") +
        "</div>" +
        '<div class="flagship-info" data-reveal style="--d:.1s">' +
          '<div class="game-head">' + (g.icon ? '<img class="game-icon" src="' + esc(g.icon) + '" alt="' + esc(g.title) + ' app icon" width="76" height="76">' : "") +
            '<div><p class="game-kicker">Flagship title</p><h3 class="display game-title" id="' + esc(g.id) + '-title">' + esc(g.title) + "</h3></div></div>" +
          (g.tagline ? '<p class="game-tagline">' + esc(g.tagline) + "</p>" : "") +
          '<p class="game-desc">' + esc(g.description) + "</p>" +
          '<dl class="game-meta">' + meta + "</dl>" +
          '<div class="store-row">' + storeButtons(g, "btn-primary") + "</div>" +
        "</div>" +
      "</div>" +
      (facts ? '<ul class="facts">' + facts + "</ul>" : "") +
      worlds + shots +
    "</article>";
  }

  function renderRow(g) {
    return '<article class="game-row" id="' + esc(g.id) + '" data-reveal>' +
      '<div class="game-row-art">' + (g.cover ? '<img src="' + esc(g.cover) + '" alt="' + esc(g.title) + ' artwork" loading="lazy">' : "") + "</div>" +
      '<div><p class="game-kicker">' + esc(platforms(g)) + (STATUS[g.status] ? " &middot; " + esc(STATUS[g.status]) : "") + "</p>" +
      '<h3 class="display">' + esc(g.title) + "</h3>" +
      '<p>' + esc(g.description) + "</p>" +
      (g.genre ? '<p class="game-kicker" style="color:var(--muted)">' + esc(g.genre) + "</p>" : "") +
      '<div class="store-row">' + storeButtons(g, "btn-primary") + "</div></div></article>";
  }

  function renderPC(g) {
    return '<article class="pc-card" id="' + esc(g.id) + '" data-reveal>' +
      '<div class="letterbox">' + (g.cover ? '<img src="' + esc(g.cover) + '" alt="' + esc(g.title) + ' artwork" loading="lazy">' : '<div class="lb-sky" aria-hidden="true"></div>') +
      '<div class="viewfinder" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div>' +
      '<dl class="slate"><div><dt>Platform</dt><dd>' + esc(platforms(g)) + "</dd></div>" +
      "<div><dt>Genre</dt><dd>" + esc(g.genre || "—") + "</dd></div>" +
      "<div><dt>Status</dt><dd>" + esc(STATUS[g.status] || "—") + "</dd></div>" +
      "<div><dt>Studio</dt><dd>Truth Interactive</dd></div></dl>" +
      '<div class="pc-card-body"><div><h3 class="display">' + esc(g.title) + "</h3><p>" + esc(g.description) + "</p></div>" +
      '<div class="store-row">' + storeButtons(g, "btn-steel") + "</div></div></article>";
  }

  function renderUpcoming(g, i) {
    var pc = isPC(g);
    return '<article class="slot" id="' + esc(g.id) + '" data-reveal>' +
      '<div class="slot-art art-' + ((i % 3) + 1) + '" aria-hidden="true"' +
        (g.cover ? ' style="background:url(\'' + esc(g.cover) + '\') center/cover"' : "") + "></div>" +
      '<div class="slot-top"><span class="slot-num" aria-hidden="true">' + (i < 9 ? "0" : "") + (i + 1) + "</span>" +
      '<span class="platform-tag ' + (pc ? "is-pc" : "is-mobile") + '">' + esc(platforms(g)) + "</span></div>" +
      '<h3>' + esc(STATUS[g.status] || "") + "</h3>" +
      '<p class="display" style="font-size:clamp(1.8rem,3.6vw,3rem);color:var(--text);margin-bottom:10px">' + esc(g.title) + "</p>" +
      "<p>" + esc(g.description) + "</p></article>";
  }

  /* ---------- distribute games into sections ---------- */
  var featured = games.filter(function (g) { return g.featured; })[0];
  var pcGames = games.filter(function (g) { return g !== featured && isPC(g); });
  var future = games.filter(function (g) { return g !== featured && !isPC(g) && (g.status === "upcoming" || g.status === "in-development"); });
  var mobile = games.filter(function (g) { return g !== featured && !isPC(g) && pcGames.indexOf(g) === -1 && future.indexOf(g) === -1; });

  var flagshipEl = document.getElementById("flagship");
  if (flagshipEl && featured) flagshipEl.innerHTML = renderFlagship(featured);

  var nowShowing = document.getElementById("now-showing");
  if (nowShowing && featured) {
    nowShowing.setAttribute("href", "#" + featured.id);
    var nsImg = nowShowing.querySelector("img");
    if (featured.icon) nsImg.setAttribute("src", featured.icon); else nsImg.remove();
    nowShowing.querySelector("strong").textContent = featured.title;
  }

  var moreEl = document.getElementById("mobile-more");
  if (moreEl && mobile.length) { moreEl.innerHTML = mobile.map(renderRow).join(""); moreEl.hidden = false; }

  var pcEl = document.getElementById("pc-list");
  if (pcEl && pcGames.length) pcEl.innerHTML = '<div class="pc-games">' + pcGames.map(renderPC).join("") + "</div>";

  var upEl = document.getElementById("upcoming-list");
  if (upEl && future.length) {
    var placeholders = upEl.querySelectorAll(".slot");
    for (var p = 0; p < Math.min(future.length, placeholders.length); p++) placeholders[placeholders.length - 1 - p].remove();
    upEl.insertAdjacentHTML("afterbegin", future.map(renderUpcoming).join(""));
  }

  /* ---------- navigation ---------- */
  var nav = document.getElementById("nav");
  var menuBtn = document.querySelector(".menu-btn");
  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.querySelector(".menu-label").textContent = open ? "Close" : "Menu";
  }
  if (menuBtn) {
    menuBtn.addEventListener("click", function () { setMenu(menuBtn.getAttribute("aria-expanded") !== "true"); });
    document.querySelectorAll(".nav-links a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("menu-open")) { setMenu(false); menuBtn.focus(); }
    });
    window.matchMedia("(min-width: 901px)").addEventListener("change", function (m) { if (m.matches) setMenu(false); });
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      nav.classList.toggle("is-scrolled", window.scrollY > 24);
      updateProcess();
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  // Active section in nav
  var navLinks = {};
  document.querySelectorAll("[data-nav]").forEach(function (a) { navLinks[a.getAttribute("data-nav")] = a; });
  var sectionMap = { top: "top", games: "games", "pc-games": "pc-games", upcoming: "pc-games", about: "about", founder: "about", vision: "about", approach: "about", contact: "contact" };
  if ("IntersectionObserver" in window) {
    var secObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var key = sectionMap[en.target.id];
        Object.keys(navLinks).forEach(function (k) {
          navLinks[k].classList.toggle("is-active", k === key);
          if (k === key) navLinks[k].setAttribute("aria-current", "true"); else navLinks[k].removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(sectionMap).forEach(function (id) { var el = document.getElementById(id); if (el) secObs.observe(el); });
  }

  /* ---------- reveal on scroll ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  if (!reduceMotion && "IntersectionObserver" in window) {
    var revObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); revObs.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    revealEls.forEach(function (el) { revObs.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- trailer ---------- */
  var video = document.querySelector(".stage video");
  var toggle = document.querySelector(".stage-toggle");
  if (video && toggle) {
    var userPaused = reduceMotion; // never autoplay when the visitor prefers reduced motion
    var label = toggle.querySelector("span");
    var icon = toggle.querySelector("path");
    var sync = function () {
      var playing = !video.paused;
      toggle.setAttribute("aria-pressed", playing ? "true" : "false");
      label.textContent = playing ? "Pause trailer" : "Play trailer";
      icon.setAttribute("d", playing ? "M2 1h3v10H2zM7 1h3v10H7z" : "M2 1l9 5-9 5z");
    };
    video.muted = true;
    video.addEventListener("play", sync);
    video.addEventListener("pause", sync);
    toggle.addEventListener("click", function () {
      if (video.paused) { userPaused = false; video.play().catch(function () {}); }
      else { userPaused = true; video.pause(); }
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting && !userPaused) video.play().catch(function () {});
          else if (!en.isIntersecting && !video.paused) video.pause();
        });
      }, { threshold: 0.35 }).observe(video);
    }
  }

  /* ---------- screenshot rail ---------- */
  document.querySelectorAll(".shots").forEach(function (wrap) {
    var rail = wrap.querySelector(".rail");
    var btns = wrap.querySelectorAll(".rail-btn");
    var update = function () {
      var max = rail.scrollWidth - rail.clientWidth - 2;
      btns[0].disabled = rail.scrollLeft <= 2;
      btns[1].disabled = rail.scrollLeft >= max;
      wrap.querySelector(".rail-controls").hidden = max <= 0;
    };
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        var item = rail.querySelector("li");
        var step = item ? item.getBoundingClientRect().width + 20 : 280;
        rail.scrollBy({ left: step * Number(b.getAttribute("data-dir")), behavior: reduceMotion ? "auto" : "smooth" });
      });
    });
    rail.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  });

  /* ---------- development process line ---------- */
  var process = document.getElementById("process");
  var steps = process ? process.querySelectorAll(".step") : [];
  function updateProcess() {
    if (!process) return;
    if (reduceMotion) { process.style.setProperty("--progress", 1); return; }
    var r = process.getBoundingClientRect();
    var vh = window.innerHeight;
    var t = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
    process.style.setProperty("--progress", t.toFixed(3));
    steps.forEach(function (s, i) { s.classList.toggle("is-lit", t >= (i + 0.5) / steps.length); });
  }

  onScroll();
})();
