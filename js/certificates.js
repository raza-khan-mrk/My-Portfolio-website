/* ============================================================
   Certificates — stacked cards with shuffle, dots, and full view
   ============================================================ */
(function () {
  "use strict";
  var stack = document.getElementById('certStack');
  if (!stack) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var cards = Array.prototype.slice.call(stack.querySelectorAll('.cert-card'));
  var N = cards.length;
  // depth[i] = how far card i is from the front (0 = front, N-1 = back)
  var depth = cards.map(function (_, i) { return i; });

  var countEl = document.getElementById('certCount');
  var titleEl = document.getElementById('certTitle');
  var orgEl = document.getElementById('certOrg');
  var dots = Array.prototype.slice.call(document.querySelectorAll('.cert-dot'));

  function frontIndex() { return depth.indexOf(0); }

  function layout() {
    cards.forEach(function (c, i) {
      var d = depth[i];
      var vis = d < 5;
      c.style.zIndex = String(100 - d);
      c.style.transform = 'translateY(' + (d * 11) + 'px) scale(' + (1 - d * 0.045) + ') rotate(' + ((d % 2 ? d : -d) * 0.5) + 'deg)';
      c.style.opacity = vis ? '1' : '0';
      c.style.pointerEvents = d === 0 ? 'auto' : 'none';
      c.classList.toggle('is-front', d === 0);
    });
    var fi = frontIndex(), fc = cards[fi];
    if (countEl) countEl.textContent = String(fi + 1).padStart(2, '0') + ' / ' + String(N).padStart(2, '0');
    if (titleEl) titleEl.textContent = fc.getAttribute('data-title') || '';
    if (orgEl) orgEl.textContent = (fc.getAttribute('data-org') || '') + '  ·  ' + (fc.getAttribute('data-date') || '');
    dots.forEach(function (dt, i) { dt.classList.toggle('active', i === fi); });
  }

  function next() {
    var fi = frontIndex();
    if (!reduce) {
      cards[fi].classList.add('shuffling');
      setTimeout(function () { cards[fi].classList.remove('shuffling'); }, 260);
    }
    for (var i = 0; i < N; i++) depth[i] = (depth[i] === 0) ? N - 1 : depth[i] - 1;
    layout();
  }
  function prev() {
    for (var i = 0; i < N; i++) depth[i] = (depth[i] === N - 1) ? 0 : depth[i] + 1;
    layout();
  }
  function jumpTo(target) {
    // rotate so that card `target` becomes front (depth 0)
    var cur = depth[target];
    for (var i = 0; i < N; i++) depth[i] = (depth[i] - cur + N) % N;
    layout();
  }

  /* ---------- full-size lightbox ---------- */
  var lb = document.createElement('div');
  lb.className = 'cert-lb';
  lb.innerHTML = '<button class="clb-close" aria-label="Close">×</button><img alt="Certificate">';
  document.body.appendChild(lb);
  var lbImg = lb.querySelector('img'), lbClose = lb.querySelector('.clb-close');
  function openFull(src, alt) { lbImg.src = src; lbImg.alt = alt || 'Certificate'; lb.classList.add('open'); lbClose.focus(); }
  function closeFull() { lb.classList.remove('open'); }
  lbClose.addEventListener('click', closeFull);
  lb.addEventListener('click', function (e) { if (e.target === lb) closeFull(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lb.classList.contains('open')) closeFull(); });

  /* ---------- interactions ---------- */
  cards.forEach(function (c, i) {
    c.addEventListener('click', function () {
      if (depth[i] === 0) openFull(c.getAttribute('data-src'), c.getAttribute('aria-label'));
      else jumpTo(i);
    });
    c.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (depth[i] === 0) openFull(c.getAttribute('data-src'), c.getAttribute('aria-label')); else jumpTo(i); }
    });
  });

  var pv = document.getElementById('certPrev'), nx = document.getElementById('certNext');
  if (pv) pv.addEventListener('click', prev);
  if (nx) nx.addEventListener('click', next);
  dots.forEach(function (dt) { dt.addEventListener('click', function () { jumpTo(parseInt(dt.getAttribute('data-i'), 10)); }); });

  // keyboard arrows when the stack is in view
  document.addEventListener('keydown', function (e) {
    if (lb.classList.contains('open')) return;
    if (e.key === 'ArrowRight') next();
    else if (e.key === 'ArrowLeft') prev();
  });

  layout();
})();
