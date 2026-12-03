import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ---------------------------------------------------------------------------
// 1. Top Hairline Reading Progress Bar + Adaptive Header Scroll Shadow + Nav Spy
// ---------------------------------------------------------------------------
export function initScrollChrome() {
  const header = document.getElementById('site-header');
  if (!header) return;

  let bar = header.querySelector('.scroll-progress-bar');
  if (!bar) {
    bar = document.createElement('div');
    bar.className = 'scroll-progress-bar';
    bar.setAttribute('aria-hidden', 'true');
    header.appendChild(bar);
  }

  const navLinks = Array.from(header.querySelectorAll('.site-nav a'));
  const sectionIds = ['archive-sankey', 'archive-terroir', 'archive-craft', 'archive-ritual', 'archive-history'];
  const sections = sectionIds.map((id) => ({ id, el: document.getElementById(id) })).filter((s) => s.el);
  const stageEl = document.getElementById('narrative-stage');

  let ticking = false;
  function updateChrome() {
    ticking = false;
    const scrollY = window.scrollY || window.pageYOffset;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.max(0, Math.min(1, scrollY / maxScroll));

    bar.style.transform = `scaleX(${pct.toFixed(4)})`;
    header.classList.toggle('is-scrolled', scrollY > 44);

    // Determine active nav link
    let activeHref = null;
    let activeJump = null;

    if (stageEl && scrollY < stageEl.offsetHeight - window.innerHeight * 0.55) {
      const sp = scrollY / Math.max(1, stageEl.offsetHeight - window.innerHeight);
      if (sp < 0.36) activeJump = '0';
      else if (sp < 0.65) activeJump = '0.46';
      else activeJump = '0.78';
    } else {
      const thresholdY = window.innerHeight * 0.38;
      for (const s of sections) {
        if (s.el.getBoundingClientRect().top <= thresholdY) activeHref = `#${s.id}`;
      }
    }

    navLinks.forEach((a) => {
      const match = activeJump !== null
        ? a.dataset.jump === activeJump
        : a.getAttribute('href') === activeHref;
      a.classList.toggle('is-nav-active', match);
    });
  }

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateChrome);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateChrome();
}

// ---------------------------------------------------------------------------
// 2. Hero Opening Ceremony (Blur In / Soft Reveal + Staggered Quadrants)
// ---------------------------------------------------------------------------
export function initOpeningCeremony(prefersReduced) {
  if (prefersReduced) return;

  const monumental = document.querySelector('.monumental-chars');
  const quadrants = document.querySelectorAll('#act-1 .quadrant');
  const rail = document.getElementById('chapter-rail');

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  if (monumental) {
    tl.fromTo(
      monumental,
      { opacity: 0, scale: 1.035, filter: 'blur(10px)' },
      { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.05, clearProps: 'transform,opacity,filter' },
      0.05
    );
  }

  if (quadrants.length) {
    tl.fromTo(
      quadrants,
      { opacity: 0, y: 18, filter: 'blur(4px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.78, stagger: 0.09, clearProps: 'transform,opacity,filter' },
      0.24
    );
  }

  if (rail) {
    tl.fromTo(
      rail,
      { opacity: 0, x: 12 },
      { opacity: 1, x: 0, duration: 0.65, clearProps: 'transform,opacity' },
      0.45
    );
  }
}

// ---------------------------------------------------------------------------
// 3. Restrained Ambient Silk Cursor Ring (Desktop Fine Pointer + gsap.quickTo)
// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// 3. 60fps Aerodynamic Spring-Damper Phoenix Dancong Tea Leaf Cursor + Silk Slipstream
// ---------------------------------------------------------------------------
export function initSilkCursor(prefersReduced) {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  // Hide native OS cursor across desktop fine-pointer devices
  document.documentElement.classList.add('has-tea-cursor');
  document.body.classList.add('has-tea-cursor');

  // A. Full-viewport lightweight 2D Canvas for silk slipstream ribbon, aroma motes & click ripples
  const canvas = document.createElement('canvas');
  canvas.className = 'tea-cursor-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let cw = window.innerWidth;
  let ch = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  function resizeCanvas() {
    cw = window.innerWidth;
    ch = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  // B. Zero-lag surgical golden dew-point hotspot (always nailed to exact click coordinates)
  const dewTip = document.createElement('div');
  dewTip.className = 'tea-cursor-dew';
  dewTip.setAttribute('aria-hidden', 'true');
  document.body.appendChild(dewTip);

  // C. Physics-driven Phoenix Dancong Tea Leaf (3D perspective-enabled)
  const leafNode = document.createElement('div');
  leafNode.className = 'tea-leaf-cursor';
  leafNode.setAttribute('aria-hidden', 'true');
  leafNode.innerHTML = `
    <span class="tlc-body">
      <img src="./assets/visual/leaf.png" alt="" class="tlc-img" draggable="false" />
    </span>
  `;
  document.body.appendChild(leafNode);
  const leafBody = leafNode.querySelector('.tlc-body');

  // Physics State (second-order Hooke's Law spring-damper solver, frame-rate independent!)
  const BASE_ANGLE = -62;
  const state = {
    visible: false,
    hovering: false,
    pressed: false,
    tx: -200, ty: -200,       // exact target pointer coords
    x: -200, y: -200,         // spring-driven leaf position
    vx: 0, vy: 0,             // leaf velocity (px/s)
    angle: BASE_ANGLE,        // current 2D yaw angle (deg)
    vAngle: 0,                // angular velocity (deg/s)
    roll: 0, vRoll: 0,        // 3D aerodynamic roll (rotateY)
    pitch: 0, vPitch: 0,      // 3D aerodynamic pitch (rotateX)
    scale: 1, vScale: 0,      // spring scale (for hover lift & tactile click bounce)
    lastTime: performance.now(),
    moteCooldown: 0
  };

  // Trail ribbon history & free-floating air motes + click ripples
  const trail = [];
  const MAX_TRAIL = 20;
  const motes = [];
  const ripples = [];

  const interactiveSelector =
    'a, button, [role="button"], [role="tab"], .frag-pill, .treasure-tab, .ras-step-node, .ritual-chip-list li, .hs-nav-btn, .sankey-node-group, .steep-bar, .quad-bubble, .donut-slice, .donut-legend-row, .rose-petal';

  function spawnMote(x, y, vxBase, vyBase, burst = false) {
    if (prefersReduced) return;
    const palette = ['#F0C97A', '#D8A85B', '#9BC48B', '#F5DFB0'];
    motes.push({
      x: x + (Math.random() - 0.5) * 8,
      y: y + (Math.random() - 0.5) * 8,
      vx: vxBase * 0.12 + (Math.random() - 0.5) * (burst ? 95 : 26),
      vy: vyBase * 0.12 - (burst ? 25 + Math.random() * 65 : 14 + Math.random() * 24),
      size: burst ? 1.8 + Math.random() * 2.2 : 1.1 + Math.random() * 1.5,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 5,
      life: 1,
      decay: burst ? 1.35 + Math.random() * 0.6 : 1.7 + Math.random() * 0.8,
      color: palette[Math.floor(Math.random() * palette.length)],
      isLeafBit: burst && Math.random() > 0.35
    });
  }

  window.addEventListener(
    'pointermove',
    (e) => {
      state.tx = e.clientX;
      state.ty = e.clientY;

      if (!state.visible) {
        state.visible = true;
        state.x = e.clientX;
        state.y = e.clientY;
        dewTip.classList.add('is-visible');
        leafNode.classList.add('is-visible');
      }

      // Exact zero-lag hotspot dot
      dewTip.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;

      const hit = e.target && e.target.closest ? e.target.closest(interactiveSelector) : null;
      const isHover = Boolean(hit);
      if (isHover !== state.hovering) {
        state.hovering = isHover;
        dewTip.classList.toggle('is-hovering', isHover);
        leafNode.classList.toggle('is-hovering', isHover);
        // Gentle spring lift impulse on hover entry
        if (isHover) {
          state.vScale += 2.2;
          state.vAngle += 85;
        }
      }
    },
    { passive: true }
  );

  window.addEventListener(
    'pointerdown',
    (e) => {
      state.pressed = true;
      dewTip.classList.add('is-pressed');
      leafNode.classList.add('is-pressed');

      // True physical spring dip impulse on click!
      state.vScale -= 4.2;
      state.vAngle -= 260;
      state.vPitch += 140;

      if (!prefersReduced) {
        ripples.push({ x: e.clientX, y: e.clientY, r: 4, maxR: 32, alpha: 0.72 });
        for (let i = 0; i < 6; i++) spawnMote(e.clientX, e.clientY, state.vx, state.vy, true);
      }
    },
    { passive: true }
  );

  window.addEventListener(
    'pointerup',
    () => {
      state.pressed = false;
      dewTip.classList.remove('is-pressed');
      leafNode.classList.remove('is-pressed');
      state.vScale += 2.4;
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    state.visible = false;
    state.hovering = false;
    state.pressed = false;
    dewTip.classList.remove('is-visible', 'is-hovering', 'is-pressed');
    leafNode.classList.remove('is-visible', 'is-hovering', 'is-pressed');
  });

  // Main 60/120fps Aerodynamic Physics & Slipstream Render Loop
  function tick(now) {
    const dt = Math.min(0.033, Math.max(0.004, (now - state.lastTime) / 1000));
    state.lastTime = now;
    const tSec = now * 0.001;

    if (state.visible) {
      if (prefersReduced) {
        state.x = state.tx;
        state.y = state.ty;
        leafNode.style.transform = `translate3d(${state.x.toFixed(1)}px, ${state.y.toFixed(1)}px, 0)`;
        leafBody.style.transform = `translate(-24px, -3px) rotate(${BASE_ANGLE}deg)`;
      } else {
        // 1. Position Spring-Damper (silky weightless glide trailing pointer slightly at high speed)
        const kPos = 295;
        const cPos = 24.5;
        const ax = (state.tx - state.x) * kPos - state.vx * cPos;
        const ay = (state.ty - state.y) * kPos - state.vy * cPos;
        state.vx += ax * dt;
        state.vy += ay * dt;
        state.x += state.vx * dt;
        state.y += state.vy * dt;

        const speed = Math.hypot(state.vx, state.vy);

        // 2. Living Mountain-Breeze Idle Breath (blends out gently during fast swoops)
        const calm = Math.max(0, 1 - speed / 420);
        const floatX = Math.sin(tSec * 1.9) * 1.8 * calm;
        const floatY = Math.cos(tSec * 2.3) * 2.4 * calm;
        const floatAngle = Math.sin(tSec * 1.65) * 4.8 * calm;

        // 3. Aerodynamic Drag Torque (banks & trails smoothly along curved 2D velocity vector!)
        const velTorque = Math.max(-34, Math.min(34, state.vx * 0.036 - state.vy * 0.018));
        const hoverLiftAngle = state.hovering ? 8 : 0;
        const pressDipAngle = state.pressed ? -14 : 0;
        const targetAngle = BASE_ANGLE + velTorque + floatAngle + hoverLiftAngle + pressDipAngle;

        const kAng = 145;
        const cAng = 13.5;
        state.vAngle += ((targetAngle - state.angle) * kAng - state.vAngle * cAng) * dt;
        state.angle += state.vAngle * dt;

        // 4. 3D Aerodynamic Roll & Pitch (catches depth as it carves through air!)
        const targetRoll = Math.max(-32, Math.min(32, state.vx * 0.032)) + Math.sin(tSec * 1.3) * 5 * calm;
        const targetPitch = Math.max(-24, Math.min(24, -state.vy * 0.025)) + Math.cos(tSec * 1.5) * 4 * calm;
        state.vRoll += ((targetRoll - state.roll) * 120 - state.vRoll * 13) * dt;
        state.roll += state.vRoll * dt;
        state.vPitch += ((targetPitch - state.pitch) * 120 - state.vPitch * 13) * dt;
        state.pitch += state.vPitch * dt;

        // 5. Spring Scale (subtle hover bloom + tactile click compression + speed stretch)
        const targetScale = (state.pressed ? 0.86 : state.hovering ? 1.15 : 1.0) + Math.min(0.08, speed * 0.000045);
        state.vScale += ((targetScale - state.scale) * 220 - state.vScale * 17) * dt;
        state.scale += state.vScale * dt;

        // Apply GPU-composited 3D aerodynamic transform
        leafNode.style.transform = `translate3d(${(state.x + floatX).toFixed(2)}px, ${(state.y + floatY).toFixed(2)}px, 0)`;
        leafBody.style.transform = `translate(-24px, -3px) perspective(260px) rotateZ(${state.angle.toFixed(2)}deg) rotateY(${state.roll.toFixed(2)}deg) rotateX(${state.pitch.toFixed(2)}deg) scale(${state.scale.toFixed(3)})`;

        // 6. Push smooth slipstream ribbon point & spawn velocity-proportional aroma motes
        trail.push({ x: state.x, y: state.y, speed, age: 0 });
        if (trail.length > MAX_TRAIL) trail.shift();

        state.moteCooldown -= dt;
        if (speed > 260 && state.moteCooldown <= 0 && motes.length < 38) {
          spawnMote(state.x + 8, state.y + 8, state.vx, state.vy, false);
          state.moteCooldown = Math.max(0.022, 0.095 - speed * 0.00004);
        }
      }
    }

    // 7. Render Fluid Golden-Jade Silk Slipstream Ribbon, Motes & Ripples on 2D Canvas
    if (!prefersReduced) {
      ctx.clearRect(0, 0, cw, ch);

      // Age & prune ribbon points so trail melts cleanly away when mouse rests
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].age += dt;
        if (trail[i].age > 0.34) trail.splice(i, 1);
      }

      if (trail.length > 2) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = 1; i < trail.length; i++) {
          const p0 = trail[i - 1];
          const p1 = trail[i];
          const frac = i / (trail.length - 1);
          const lifeAlpha = Math.max(0, 1 - p1.age / 0.34);
          const speedBoost = Math.min(1, p1.speed / 550);
          const alpha = frac * lifeAlpha * (0.08 + 0.38 * speedBoost);
          if (alpha < 0.01) continue;

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = state.hovering
            ? `rgba(156, 196, 141, ${alpha.toFixed(3)})`
            : `rgba(240, 201, 122, ${alpha.toFixed(3)})`;
          ctx.lineWidth = Math.max(0.6, frac * (1.2 + speedBoost * 2.2));
          ctx.stroke();
        }
      }

      // Click water-ripple rings
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += (rp.maxR - rp.r) * 8.5 * dt + 28 * dt;
        rp.alpha -= 1.55 * dt;
        if (rp.alpha <= 0.01) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(240, 201, 122, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      // Air-dragged floating golden-jade aroma motes
      for (let i = motes.length - 1; i >= 0; i--) {
        const m = motes[i];
        const drag = Math.exp(-3.6 * dt);
        m.vx = m.vx * drag + Math.sin(tSec * 4.5 + m.rot) * 14 * dt;
        m.vy = m.vy * drag - 18 * dt; // gentle warm thermal lift
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        m.rot += m.vRot * dt;
        m.life -= m.decay * dt;

        if (m.life <= 0) {
          motes.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, m.life * 0.85);
        ctx.translate(m.x, m.y);
        ctx.rotate(m.rot);
        ctx.fillStyle = m.color;
        if (m.isLeafBit) {
          ctx.beginPath();
          ctx.ellipse(0, 0, m.size * 1.45, m.size * 0.65, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, m.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    window.requestAnimationFrame(tick);
  }

  window.requestAnimationFrame(tick);
}

// ---------------------------------------------------------------------------
// 4. Spotlight Border Cards (Radial Gold Sheen Tracking Pointer on Dark Lacquer)
// ---------------------------------------------------------------------------
export function initSpotlightCards(prefersReduced) {
  const selector = [
    '.aroma-controls',
    '.aroma-radar-col',
    '.rich-chart-panel',
    '.treasures-panel',
    '.steep-panel',
    '.mandala-frame',
    '.ritual-active-banner',
    '.ritual-phase-card',
    '.gi-fact',
    '.specimen-item',
    '.archival-quote'
  ].join(', ');

  document.querySelectorAll(selector).forEach((el) => el.classList.add('spotlight-surface'));
  if (prefersReduced) return;

  let activeCard = null;
  document.addEventListener(
    'pointermove',
    (e) => {
      const card = e.target && e.target.closest ? e.target.closest('.spotlight-surface') : null;
      if (activeCard && activeCard !== card) {
        activeCard.classList.remove('is-spotlit');
      }
      activeCard = card;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
      card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
      card.classList.add('is-spotlit');
    },
    { passive: true }
  );
}

// ---------------------------------------------------------------------------
// 5. Magnetic Tactile Buttons + Coordinate-Aware Button Ripple
// ---------------------------------------------------------------------------
export function initMagneticAndRipple(prefersReduced) {
  // Coordinate-aware tactile gold ripple on interactive controls
  const rippleSelector = '.treasure-tab, .frag-pill, .rpb-btn, .ritual-chip-list li, .hs-nav-btn';

  document.addEventListener('pointerdown', (e) => {
    if (prefersReduced) return;
    const btn = e.target && e.target.closest ? e.target.closest(rippleSelector) : null;
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.9;
    const ripple = document.createElement('span');
    ripple.className = 'silk-ripple';
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

    btn.classList.add('has-ripple-host');
    btn.appendChild(ripple);
    window.setTimeout(() => ripple.remove(), 620);
  });

  if (prefersReduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  // Subtle magnetic pull on signature tactile buttons
  const magSelector = '.rpb-btn, .hs-nav-btn, .brand-mark, .rail-dot';
  let magTarget = null;

  document.addEventListener(
    'pointermove',
    (e) => {
      const el = e.target && e.target.closest ? e.target.closest(magSelector) : null;
      if (magTarget && magTarget !== el) {
        gsap.to(magTarget, { x: 0, y: 0, duration: 0.42, ease: 'elastic.out(1, 0.55)', overwrite: 'auto' });
        magTarget = null;
      }
      if (!el) return;
      magTarget = el;
      const r = el.getBoundingClientRect();
      const dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 4.5;
      const dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 3.5;
      gsap.to(el, { x: dx, y: dy, duration: 0.24, ease: 'power2.out', overwrite: 'auto' });
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    if (magTarget) {
      gsap.to(magTarget, { x: 0, y: 0, duration: 0.4, ease: 'power3.out' });
      magTarget = null;
    }
  });
}

// ---------------------------------------------------------------------------
// 6. Sliding Indicator Segmented Tabs (Gliding Zhuni Pill Controller)
// ---------------------------------------------------------------------------
export function createSlidingIndicator(containerEl, activeSelector = '.is-active') {
  if (!containerEl) return { sync: () => {} };

  containerEl.classList.add('has-sliding-indicator');
  let pill = containerEl.querySelector('.sliding-pill-bg');
  if (!pill) {
    pill = document.createElement('span');
    pill.className = 'sliding-pill-bg';
    pill.setAttribute('aria-hidden', 'true');
    containerEl.prepend(pill);
  }

  let initialized = false;
  function sync(instant = false) {
    const active = containerEl.querySelector(activeSelector);
    if (!active) return;

    const x = active.offsetLeft;
    const y = active.offsetTop;
    const w = active.offsetWidth;
    const h = active.offsetHeight;
    if (w === 0 || h === 0) return;

    if (instant || !initialized) {
      pill.style.transition = 'none';
      pill.style.width = `${w}px`;
      pill.style.height = `${h}px`;
      pill.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      pill.style.opacity = '1';
      void pill.offsetWidth;
      pill.style.transition = '';
      initialized = true;
    } else {
      pill.style.width = `${w}px`;
      pill.style.height = `${h}px`;
      pill.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      pill.style.opacity = '1';
    }
  }

  window.addEventListener('resize', () => sync(true), { passive: true });
  // Initial sync after layout settles
  window.requestAnimationFrame(() => sync(true));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => sync(true));
  }

  return { sync };
}

// ---------------------------------------------------------------------------
// 7. Rolling Count-Up Animation for Authoritative Numeric Badges
// ---------------------------------------------------------------------------
function runCountUp(el) {
  if (el.dataset.counted) return;
  el.dataset.counted = '1';
  const original = el.textContent;
  const regex = /\d+(?:\.\d+)?/g;
  const matches = [...original.matchAll(regex)];
  if (!matches.length) return;

  const duration = 950;
  const start = performance.now();

  function frame(now) {
    const rawT = Math.min(1, (now - start) / duration);
    const t = 1 - Math.pow(1 - rawT, 3); // easeOutCubic
    let out = '';
    let cursor = 0;

    matches.forEach((m) => {
      out += original.slice(cursor, m.index);
      const target = parseFloat(m[0]);
      const decimals = (m[0].split('.')[1] || '').length;
      const val = target * t;
      out += decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
      cursor = m.index + m[0].length;
    });
    out += original.slice(cursor);
    el.textContent = rawT >= 1 ? original : out;

    if (rawT < 1) window.requestAnimationFrame(frame);
  }

  window.requestAnimationFrame(frame);
}

// ---------------------------------------------------------------------------
// 8. Scroll-Drawn SVG Path Helper (Elevation, Thermal Decay & Steep Curves)
// ---------------------------------------------------------------------------
function prepareAndDrawPaths(svgRoot, triggerEl) {
  if (!svgRoot) return;
  const paths = Array.from(svgRoot.querySelectorAll('path')).filter((p) => {
    const fill = p.getAttribute('fill');
    const stroke = p.getAttribute('stroke');
    return stroke && stroke !== 'none' && (!fill || fill === 'none');
  });

  if (!paths.length) return;

  paths.forEach((p) => {
    try {
      const len = p.getTotalLength();
      if (!len || len < 16) return;
      // Preserve dashed curves via soft opacity/clip instead of overriding dasharray
      if (p.getAttribute('stroke-dasharray')) {
        gsap.from(p, {
          opacity: 0,
          duration: 0.9,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: { trigger: triggerEl, start: 'top 80%', once: true }
        });
        return;
      }
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(p, {
        strokeDashoffset: 0,
        duration: 1.25,
        ease: 'power2.out',
        clearProps: 'strokeDasharray,strokeDashoffset',
        scrollTrigger: { trigger: triggerEl, start: 'top 80%', once: true }
      });
    } catch {}
  });
}

// ---------------------------------------------------------------------------
// 9. Master Section Entrance Choreography (Line Reveal + Bento Stagger + SVG Draw + CountUp)
// ---------------------------------------------------------------------------
export function initSectionChoreography(prefersReduced) {
  if (prefersReduced) return;

  document.querySelectorAll('.archive-section').forEach((sec) => {
    // A. Editorial Line Reveal on Section Headings
    const headings = sec.querySelectorAll('.section-heading');
    if (headings.length) {
      gsap.from(headings, {
        y: 22,
        opacity: 0,
        clipPath: 'inset(0 0 100% 0)',
        filter: 'blur(4px)',
        duration: 0.82,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'transform,opacity,clipPath,filter',
        scrollTrigger: { trigger: sec, start: 'top 84%', once: true }
      });
    }

    // B. Soft Reveal on Lead Copy, Quotes & GI Badges
    const leads = sec.querySelectorAll('.section-lead, .archival-quote, .gi-fact');
    if (leads.length) {
      gsap.from(leads, {
        y: 18,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: sec, start: 'top 82%', once: true }
      });
    }

    // C. Main Visualization Containers Soft Blur-Up
    const frames = sec.querySelectorAll(
      '.sankey-inspector, .viz-frame, .aroma-controls, .aroma-radar-col, .rich-chart-panel, .terroir-table-wrap, .treasures-panel, .steep-panel, .mandala-frame, .ritual-active-banner'
    );
    if (frames.length) {
      gsap.from(frames, {
        y: 24,
        opacity: 0,
        duration: 0.76,
        stagger: 0.09,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: sec, start: 'top 80%', once: true }
      });
    }

    // D. Bento Grid Stagger on Structured Tiles & Table Rows
    const bentoItems = sec.querySelectorAll(
      '.editorial-table tbody tr, .bc-item, .cm-cell, .ritual-phase-card'
    );
    if (bentoItems.length) {
      gsap.from(bentoItems, {
        y: 16,
        opacity: 0,
        duration: 0.58,
        stagger: 0.055,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: sec, start: 'top 74%', once: true }
      });
    }

    // E. Rolling Count-Up on Authoritative Numeric Badges
    const counters = sec.querySelectorAll('.gi-fact strong, .bc-item dd');
    if (counters.length) {
      ScrollTrigger.create({
        trigger: sec,
        start: 'top 78%',
        once: true,
        onEnter: () => counters.forEach((c) => runCountUp(c))
      });
    }
  });

  // F. Scroll-Drawn SVG Charts across Chapters 1, 2 & 3
  const sankeyWrap = document.getElementById('full-sankey-container');
  if (sankeyWrap) {
    const ribbons = sankeyWrap.querySelectorAll('.sankey-ribbon');
    if (ribbons.length) {
      gsap.from(ribbons, {
        opacity: 0,
        duration: 0.7,
        stagger: 0.025,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'opacity',
        scrollTrigger: { trigger: sankeyWrap, start: 'top 82%', once: true }
      });
    }
  }

  const elevWrap = document.getElementById('full-elev-container');
  if (elevWrap) prepareAndDrawPaths(elevWrap.querySelector('svg'), elevWrap);

  const thermalWrap = document.getElementById('thermal-compare-container');
  if (thermalWrap) prepareAndDrawPaths(thermalWrap.querySelector('svg'), thermalWrap);

  const steepWrap = document.getElementById('steep-curve-container');
  if (steepWrap) {
    prepareAndDrawPaths(steepWrap.querySelector('svg'), steepWrap);
    const bars = steepWrap.querySelectorAll('.steep-bar');
    if (bars.length) {
      gsap.from(bars, {
        scaleY: 0,
        transformOrigin: 'bottom center',
        duration: 0.65,
        stagger: 0.045,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'transform',
        scrollTrigger: { trigger: steepWrap, start: 'top 82%', once: true }
      });
    }
  }

  // Scroll-draw the 36-Hour Six-Craft Moisture/Oxidation curves & Climate Temperature Ring!
  const ganttWrap = document.getElementById('craft-gantt-container');
  if (ganttWrap) prepareAndDrawPaths(ganttWrap.querySelector('svg'), ganttWrap);
  const roseWrap = document.getElementById('climate-rose-container');
  if (roseWrap) prepareAndDrawPaths(roseWrap.querySelector('svg'), roseWrap);

  // G. Monumental Footer Soft Reveal
  const footerMon = document.querySelector('.footer-monument');
  if (footerMon) {
    gsap.from(footerMon, {
      y: 28,
      opacity: 0,
      letterSpacing: '0.24em',
      duration: 1.0,
      ease: 'power3.out',
      immediateRender: false,
      clearProps: 'transform,opacity,letterSpacing',
      scrollTrigger: { trigger: '.site-footer', start: 'top 88%', once: true }
    });
  }
}

// ---------------------------------------------------------------------------
// 10. Crisp Micro-Transition Helper for Dynamic Tab / Panel Swaps
// ---------------------------------------------------------------------------
export function animateSwap(el, { y = 8, scale = 0.985, duration = 0.34 } = {}) {
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.fromTo(
    el,
    { opacity: 0.2, y, scale },
    { opacity: 1, y: 0, scale: 1, duration, ease: 'power3.out', clearProps: 'transform,opacity' }
  );
}
