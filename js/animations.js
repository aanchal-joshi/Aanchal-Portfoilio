/* ============================================================
   animations.js — Scroll Reveal · Counters · Typewriter · Arcs
   ============================================================ */

// ── Scroll Reveal ────────────────────────────────────────────
(function () {
  const els = document.querySelectorAll('.reveal, .reveal-l, .reveal-r');
  if (!els.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach(el => io.observe(el));
})();

// ── Counter Animation ────────────────────────────────────────
(function () {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el  = e.target;
      const end = parseFloat(el.dataset.count);
      const dec = el.dataset.dec || 0;
      const suffix = el.dataset.suffix || '';
      const dur = 1600;
      const step = 16;
      const steps = dur / step;
      let cur = 0;

      const timer = setInterval(() => {
        cur += end / steps;
        if (cur >= end) { cur = end; clearInterval(timer); }
        el.textContent = parseFloat(cur).toFixed(dec) + suffix;
      }, step);

      io.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => io.observe(el));
})();

// ── Typewriter Effect ────────────────────────────────────────
(function () {
  const el = document.getElementById('typed-role');
  if (!el) return;

  const roles = [
    'Frontend Developer',
    'Problem Solver',
    'React Enthusiast',
    'AI App Builder',
    'CS Engineer',
  ];

  let ri = 0, ci = 0, deleting = false;
  const SPEED_TYPE = 85, SPEED_DEL = 45, PAUSE = 1800;

  function tick() {
    const role = roles[ri];
    if (!deleting) {
      el.textContent = role.slice(0, ci + 1);
      ci++;
      if (ci === role.length) {
        deleting = true;
        setTimeout(tick, PAUSE);
        return;
      }
      setTimeout(tick, SPEED_TYPE);
    } else {
      el.textContent = role.slice(0, ci - 1);
      ci--;
      if (ci === 0) {
        deleting = false;
        ri = (ri + 1) % roles.length;
        setTimeout(tick, 300);
        return;
      }
      setTimeout(tick, SPEED_DEL);
    }
  }
  tick();
})();

// ── Skill Arc Animations ─────────────────────────────────────
(function () {
  const cards = document.querySelectorAll('.skill-card[data-pct]');
  if (!cards.length) return;

  const CIRC = 2 * Math.PI * 34; // r=34 → circumference ≈ 213.6

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const card  = e.target;
      const pct   = parseFloat(card.dataset.pct) / 100;
      const fill  = card.querySelector('.arc-fill');
      const num   = card.querySelector('.arc-num');
      if (!fill) return;

      const offset = CIRC * (1 - pct);
      fill.style.strokeDashoffset = offset;
      if (num) {
        let cur = 0;
        const target = parseFloat(card.dataset.pct);
        const timer = setInterval(() => {
          cur += target / (1200 / 16);
          if (cur >= target) { cur = target; clearInterval(timer); }
          num.textContent = Math.round(cur) + '%';
        }, 16);
      }
      io.unobserve(card);
    });
  }, { threshold: 0.3 });

  cards.forEach(c => io.observe(c));
})();
