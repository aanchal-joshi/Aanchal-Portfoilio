/* ============================================================
   background.js — Night Sky Canvas + Floating Icons
   Stars · Milky Way · Constellation Lines · Tech Icons
   ============================================================ */

(function () {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, mouse = { x: -999, y: -999 };
  let stars = [], iconObjs = [];
  let animId;

  // ── Resize ──────────────────────────────────────────────────
  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    buildStars();
  }

  window.addEventListener('resize', resize);
  resize();

  // ── Stars ───────────────────────────────────────────────────
  function buildStars() {
    stars = [];
    const count = Math.floor((W * H) / 2800);
    for (let i = 0; i < count; i++) {
      const layer = Math.ceil(Math.random() * 3); // 1=far, 3=near
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: layer === 3 ? Math.random() * 1.8 + 0.8
          : layer === 2 ? Math.random() * 1.2 + 0.4
          : Math.random() * 0.8 + 0.2,
        baseAlpha: layer === 3 ? 0.9 : layer === 2 ? 0.55 : 0.3,
        alpha: 0,
        speed: Math.random() * 0.008 + 0.003,
        offset: Math.random() * Math.PI * 2,
        color: Math.random() < 0.08 ? '#aad4ff'
             : Math.random() < 0.06 ? '#ffe8c0'
             : '#ffffff',
      });
    }
  }

  function drawStars(t) {
    for (const s of stars) {
      s.alpha = s.baseAlpha * (0.5 + 0.5 * Math.sin(t * s.speed + s.offset));
      ctx.save();
      ctx.globalAlpha = s.alpha;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawMilkyWay() {
    // Diagonal smear across the canvas
    const grad = ctx.createLinearGradient(0, H * 0.1, W, H * 0.7);
    grad.addColorStop(0,   'rgba(80,100,180,0)');
    grad.addColorStop(0.25,'rgba(80,100,180,0.025)');
    grad.addColorStop(0.45,'rgba(120,140,220,0.05)');
    grad.addColorStop(0.55,'rgba(100,120,200,0.045)');
    grad.addColorStop(0.75,'rgba(80,100,180,0.02)');
    grad.addColorStop(1,   'rgba(80,100,180,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Slight purple nebula patch
    const neb = ctx.createRadialGradient(W*0.65, H*0.35, 0, W*0.65, H*0.35, W*0.3);
    neb.addColorStop(0, 'rgba(90,60,160,0.04)');
    neb.addColorStop(1, 'rgba(90,60,160,0)');
    ctx.fillStyle = neb;
    ctx.fillRect(0, 0, W, H);
  }

  // ── Tech Icons ──────────────────────────────────────────────
  const ICONS = [
    { label: '⚛',   color: '#61dafb', name: 'React'    },
    { label: 'JS',   color: '#f7df1e', name: 'JS'       },
    { label: '☕',   color: '#f89820', name: 'Java'     },
    { label: '⬡',   color: '#68a063', name: 'Node'     },
    { label: '🍃',  color: '#47a248', name: 'MongoDB'  },
    { label: '‹›',  color: '#e34f26', name: 'HTML5'    },
    { label: '#',   color: '#264de4', name: 'CSS3'     },
    { label: '⎇',  color: '#f05033', name: 'Git'      },
    { label: 'C++', color: '#00599c', name: 'C++'      },
    { label: '◈',   color: '#38bdf8', name: 'Tailwind' },
    { label: '🗄',  color: '#4479a1', name: 'MySQL'    },
    { label: '⬡',   color: '#8cc84b', name: 'NodeJS'  },
  ];

  function buildIcons() {
    const container = document.getElementById('floating-icons');
    if (!container) return;
    container.innerHTML = '';
    iconObjs = [];

    ICONS.forEach((ic, i) => {
      const el = document.createElement('div');
      el.className = 'float-icon';
      el.innerHTML = `<span style="color:${ic.color};font-size:${ic.label.length > 1 ? '0.72' : '1.3'}rem;font-family:var(--mono);font-weight:700">${ic.label}</span>`;
      el.title = ic.name;
      el.style.cssText = `
        box-shadow: 0 0 12px ${ic.color}22;
        border-color: ${ic.color}22;
      `;
      container.appendChild(el);

      // random orbit params
      const obj = {
        el,
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        rot: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 0.4,
        bobAmp: Math.random() * 15 + 8,
        bobFreq: Math.random() * 0.0008 + 0.0004,
        bobOffset: Math.random() * Math.PI * 2,
        baseX: 0,
        color: ic.color,
        size: 44,
      };
      obj.baseX = obj.x;
      iconObjs.push(obj);
    });
  }

  function updateIcons(t) {
    for (const obj of iconObjs) {
      // drift
      obj.x += obj.vx;
      obj.y += obj.vy + Math.sin(t * obj.bobFreq + obj.bobOffset) * 0.3;
      obj.rot += obj.rotSpeed;

      // Mouse repulsion
      const dx = obj.x - mouse.x;
      const dy = obj.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120 && dist > 0) {
        const force = (120 - dist) / 120;
        obj.x += (dx / dist) * force * 1.8;
        obj.y += (dy / dist) * force * 1.8;
      }

      // Wrap around edges
      if (obj.x < -60) obj.x = W + 40;
      if (obj.x > W + 60) obj.x = -40;
      if (obj.y < -60) obj.y = H + 40;
      if (obj.y > H + 60) obj.y = -40;

      obj.el.style.transform = `translate(${obj.x - obj.size/2}px, ${obj.y - obj.size/2}px) rotate(${obj.rot}deg)`;
    }
  }

  // ── Constellation Lines ──────────────────────────────────────
  function drawConstellations() {
    const threshold = 170;
    const mouseThreshold = 130;

    // Icon-to-icon lines
    for (let i = 0; i < iconObjs.length; i++) {
      for (let j = i + 1; j < iconObjs.length; j++) {
        const a = iconObjs[i], b = iconObjs[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < threshold) {
          const alpha = (1 - dist / threshold) * 0.3;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = '#00f5ff';
          ctx.lineWidth = 0.6;
          ctx.setLineDash([4, 8]);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
          ctx.restore();
        }
      }
    }

    // Icon-to-mouse lines
    for (const obj of iconObjs) {
      const dx = obj.x - mouse.x, dy = obj.y - mouse.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < mouseThreshold) {
        const alpha = (1 - dist / mouseThreshold) * 0.55;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = obj.color;
        ctx.lineWidth = 0.8;
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(obj.x, obj.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();

        // Dot at icon end
        ctx.globalAlpha = alpha * 1.5;
        ctx.fillStyle = obj.color;
        ctx.beginPath();
        ctx.arc(obj.x, obj.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  // ── Main Loop ───────────────────────────────────────────────
  function loop(t) {
    ctx.clearRect(0, 0, W, H);

    drawMilkyWay();
    drawStars(t);
    drawConstellations();
    updateIcons(t);

    animId = requestAnimationFrame(loop);
  }

  // ── Mouse Tracking ──────────────────────────────────────────
  document.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  document.addEventListener('mouseleave', () => {
    mouse.x = -999; mouse.y = -999;
  });

  // ── Init ────────────────────────────────────────────────────
  buildIcons();
  requestAnimationFrame(loop);
})();
