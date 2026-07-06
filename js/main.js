/* ============================================================
   Raza Khan — portfolio · shared behaviours (multi-page)
   Every block is guarded so each page runs only what it has.
   ============================================================ */
(function () {
  "use strict";
  var doc = document, win = window;
  var reduce = win.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = win.matchMedia('(hover:hover) and (pointer:fine)').matches;

  var yEl = doc.getElementById('year');
  if (yEl) yEl.textContent = new Date().getFullYear();

  /* ---------- nav: scrolled state + mobile drawer ---------- */
  var nav = doc.getElementById('siteNav');
  var navLinks = doc.getElementById('navLinks');
  var navToggle = doc.getElementById('navToggle');
  if (nav) win.addEventListener('scroll', function () { nav.classList.toggle('scrolled', win.scrollY > 30); }, { passive: true });
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      navToggle.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', open);
    });
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navLinks.classList.remove('open'); navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', false);
      });
    });
  }

  /* ---------- scroll progress ---------- */
  var fill = doc.getElementById('progressFill');
  if (fill) win.addEventListener('scroll', function () {
    var h = doc.documentElement, mx = h.scrollHeight - h.clientHeight;
    fill.style.width = (mx > 0 ? h.scrollTop / mx * 100 : 0) + '%';
  }, { passive: true });

  /* ---------- loader (index only) ---------- */
  var loader = doc.getElementById('loader');
  var hero = doc.getElementById('hero');
  function revealHero() { if (hero) hero.classList.add('reveal-hero'); }
  if (reduce || !loader) {
    if (loader) loader.classList.add('done');
    revealHero();
  } else {
    requestAnimationFrame(function () { loader.classList.add('enter'); });
    var kicked = false;
    function kick() {
      if (kicked) return; kicked = true;
      setTimeout(function () {
        loader.classList.add('zoom'); revealHero();
        setTimeout(function () { loader.classList.add('done'); }, 1600);
      }, 1700);
    }
    win.addEventListener('load', kick);
    setTimeout(kick, 2800);
  }

  /* ---------- ambient background particles ---------- */
  if (!reduce) {
    var dust = doc.getElementById('dust');
    if (dust) {
      var motes = win.innerWidth < 700 ? 14 : 26;
      for (var d = 0; d < motes; d++) {
        var p = doc.createElement('span');
        p.className = 'mote';
        var s = (Math.random() * 2.4 + 0.8).toFixed(1);
        p.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + (Math.random() * 100) + '%;top:' + (Math.random() * 100) + '%;animation-duration:' + (14 + Math.random() * 20) + 's;animation-delay:' + (-Math.random() * 20) + 's;opacity:' + (Math.random() * 0.4 + 0.1).toFixed(2);
        dust.appendChild(p);
      }
    }
  }

  /* ---------- hero bokeh + crossfade (index) ---------- */
  if (!reduce) {
    var cine = doc.getElementById('cineLayer');
    if (cine) {
      var pal = ['#34e5ff', '#3d7bff', '#7fb8ff'];
      for (var b = 0; b < 12; b++) {
        var el = doc.createElement('div'); el.className = 'bokeh';
        var sz = 40 + Math.random() * 140;
        el.style.cssText = 'width:' + sz + 'px;height:' + sz + 'px;left:' + (Math.random() * 100) + '%;top:' + (Math.random() * 100) + '%;background:radial-gradient(circle,' + pal[b % 3] + ' 0%,transparent 70%);animation-duration:' + (10 + Math.random() * 10) + 's;animation-delay:' + (-Math.random() * 10) + 's';
        cine.appendChild(el);
      }
    }
  }
  var gridLayer = doc.getElementById('gridLayer');
  if (gridLayer && hero) {
    var cf = function () {
      var hb = hero.getBoundingClientRect().bottom;
      gridLayer.style.opacity = (1 - Math.max(0, Math.min(1, hb / (win.innerHeight * 1.1)))) * 0.9;
    };
    win.addEventListener('scroll', cf, { passive: true }); cf();
  }

  /* ---------- floating code snippets (index highlights) ---------- */
  if (!reduce && win.innerWidth >= 900) {
    var host = doc.getElementById('highlights');
    if (host) {
      var snips = [
        { t: "const raza = {\n  role: 'Full-Stack Dev'\n};", top: '10%', left: '2%' },
        { t: "<Camera aperture=\"f/1.8\" />", top: '66%', right: '3%' }
      ];
      host.style.position = 'relative';
      snips.forEach(function (s, i) {
        var e = doc.createElement('div'); e.className = 'code-float'; e.textContent = s.t;
        e.style.top = s.top; if (s.left) e.style.left = s.left; if (s.right) e.style.right = s.right;
        e.style.animationDelay = (i * 0.6) + 's'; host.appendChild(e);
      });
      var fo = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) host.querySelectorAll('.code-float').forEach(function (x) { x.classList.add('in'); }); });
      }, { threshold: 0.2 });
      fo.observe(host);
    }
  }

  /* ---------- scroll reveal ---------- */
  var revs = doc.querySelectorAll('.reveal, .reveal-stagger');
  if (revs.length) {
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    revs.forEach(function (el) { ro.observe(el); });
  }

  /* ---------- custom cursor + magnetic buttons ---------- */
  if (fine && !reduce) {
    var cdot = doc.getElementById('cursorDot'), cring = doc.getElementById('cursorRing');
    if (cdot && cring) {
      var mx = 0, my = 0, rx = 0, ry = 0;
      win.addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; cdot.style.left = mx + 'px'; cdot.style.top = my + 'px'; });
      (function loop() { rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18; cring.style.left = rx + 'px'; cring.style.top = ry + 'px'; requestAnimationFrame(loop); })();
      doc.querySelectorAll('a,button,.film-frame,.reel-card,[data-cursor],.obj,.cert-card,.hl-card').forEach(function (el) {
        el.addEventListener('mouseenter', function () { cring.classList.add('is-large'); });
        el.addEventListener('mouseleave', function () { cring.classList.remove('is-large'); });
      });
    }
    doc.querySelectorAll('.btn-primary,.btn-ghost').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        var r = btn.getBoundingClientRect();
        btn.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * 0.18 + 'px,' + (e.clientY - r.top - r.height / 2) * 0.35 + 'px)';
      });
      btn.addEventListener('mouseleave', function () { btn.style.transform = ''; });
    });
  }

  /* ---------- theme toggle: Studio <-> BMW (+ car drive-by) ---------- */
  var themes = ['studio', 'bmw'], tIdx = 0;
  var themeBtn = doc.getElementById('themeBtn');
  try { var saved = localStorage.getItem('rk-theme'); if (saved === 'bmw') tIdx = 1; } catch (e) {}
  function applyTheme(drive) {
    var t = themes[tIdx];
    if (t === 'studio') doc.documentElement.removeAttribute('data-theme');
    else doc.documentElement.setAttribute('data-theme', t);
    if (themeBtn) themeBtn.querySelector('.tname').textContent = (t === 'bmw') ? 'BMW' : 'Studio';
    try { localStorage.setItem('rk-theme', t); } catch (e) {}
  }
  applyTheme(false); // restore without animation
  if (themeBtn) themeBtn.addEventListener('click', function () { tIdx = (tIdx + 1) % themes.length; applyTheme(true); });

  /* ---------- light / dark mode ---------- */
  var modeBtn = doc.getElementById('modeBtn');
  var mode = 'dark';
  try { if (localStorage.getItem('rk-mode') === 'light') mode = 'light'; } catch (e) {}
  function applyMode() {
    if (mode === 'light') doc.documentElement.setAttribute('data-mode', 'light');
    else doc.documentElement.removeAttribute('data-mode');
    try { localStorage.setItem('rk-mode', mode); } catch (e) {}
  }
  applyMode();
  if (modeBtn) modeBtn.addEventListener('click', function () { mode = (mode === 'dark') ? 'light' : 'dark'; applyMode(); });



  /* ---------- smooth page transitions between internal pages ---------- */
  if (!reduce) {
    doc.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a') : null;
      if (!a) return;
      var href = a.getAttribute('href') || '';
      if (a.target === '_blank' || a.hasAttribute('download') || href.charAt(0) === '#' || href.indexOf('mailto:') === 0 || href.indexOf('tel:') === 0 || href.indexOf('http') === 0) return;
      if (!/\.html$/.test(href)) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      doc.body.classList.add('leaving');
      setTimeout(function () { win.location.href = href; }, 240);
    });
  }

  /* ---------- interactive desk: objects navigate to pages ---------- */
  function goPage(u) { if (!u) return; if (reduce) { win.location.href = u; return; } doc.body.classList.add('leaving'); setTimeout(function () { win.location.href = u; }, 240); }
  doc.querySelectorAll('.desk-svg .obj').forEach(function (o) {
    var t = o.getAttribute('data-target');
    o.addEventListener('click', function () { goPage(t); });
    o.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goPage(t); } });
  });
  doc.querySelectorAll('.desk-map li[data-target]').forEach(function (li) {
    var t = li.getAttribute('data-target');
    li.addEventListener('click', function () { goPage(t); });
    li.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goPage(t); } });
  });

  /* ---------- media lightbox (photography / videography) ---------- */
  var lightbox = doc.getElementById('lightbox');
  if (lightbox) {
    var lbBox = doc.getElementById('lightboxBox');
    var lbLabel = doc.getElementById('lightboxLabel');
    var lbClose = doc.getElementById('lightboxClose');
    var lastFocused = null;
    function closeLB() { lightbox.classList.remove('open'); if (lastFocused) lastFocused.focus(); }
    lbClose.addEventListener('click', closeLB);
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLB(); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLB(); });
    new MutationObserver(function () {
      if (!lightbox.classList.contains('open')) {
        lbBox.innerHTML = '<span class="lightbox-label" id="lightboxLabel"></span>';
        lbLabel = doc.getElementById('lightboxLabel'); lbBox.style.background = '';
      }
    }).observe(lightbox, { attributes: true, attributeFilter: ['class'] });

    doc.querySelectorAll('.film-frame').forEach(function (f) {
      function open() {
        lastFocused = f;
        var svg = f.querySelector('svg');
        lbBox.innerHTML = ''; lbBox.style.background = '#05070a';
        if (svg) { var c = svg.cloneNode(true); c.setAttribute('preserveAspectRatio', 'xMidYMid slice'); c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; lbBox.appendChild(c); }
        var cap = doc.createElement('span'); cap.className = 'lightbox-label'; cap.textContent = f.getAttribute('data-label') || ''; lbBox.appendChild(cap);
        lightbox.classList.add('open'); lbClose.focus();
      }
      f.addEventListener('click', open);
      f.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });

    doc.querySelectorAll('.reel-card').forEach(function (card) {
      function play() {
        var src = card.getAttribute('data-video');
        if (!src) { card.style.outline = '2px solid var(--cyan)'; setTimeout(function () { card.style.outline = ''; }, 400); return; }
        var embed = src, yt = src.match(/(?:youtu\.be\/|v=)([\w-]+)/);
        if (yt) embed = 'https://www.youtube.com/embed/' + yt[1] + '?autoplay=1';
        lbBox.innerHTML = '<iframe src="' + embed + '" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="autoplay; fullscreen" allowfullscreen></iframe>';
        lightbox.classList.add('open'); lbClose.focus();
      }
      card.addEventListener('click', play);
      card.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(); } });
    });
  }

  /* ---------- contact form (opens mail client, pre-filled) ---------- */
  var form = doc.getElementById('contactForm');
  if (form) {
    var msg = doc.getElementById('formMsg');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('#cf-name').value.trim();
      var email = form.querySelector('#cf-email').value.trim();
      var message = form.querySelector('#cf-msg').value.trim();
      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
        msg.textContent = 'Please add your name, a valid email and a message.';
        msg.classList.add('show', 'err'); return;
      }
      msg.classList.remove('err');
      window.location.href = 'mailto:khanmuhammadraza3@gmail.com?subject=' + encodeURIComponent('Portfolio enquiry from ' + name) + '&body=' + encodeURIComponent(message + '\n\n— ' + name + ' (' + email + ')');
      msg.textContent = 'Opening your email app so you can hit send…';
      msg.classList.add('show'); form.reset();
      setTimeout(function () { msg.classList.remove('show'); }, 6000);
    });
  }
})();
