const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Plucked-string spring-physics hairline dividers (non-blocking passive pointer tracking)
function initElasticRules() {
  if (reducedMotion || !matchMedia('(pointer: fine)').matches) return;
  const svgs = [...document.querySelectorAll<SVGSVGElement>('[data-elastic-rule]')];
  if (svgs.length === 0) return;

  const restY = 16;
  const band = 26;
  const maxBend = 15;

  const rules = svgs
    .map((svg) => {
      const path = svg.querySelector<SVGPathElement>('path');
      if (!path) return null;
      return {
        svg,
        path,
        ctrlX: 500,
        dispY: 0,
        velY: 0,
        engaged: false,
      };
    })
    .filter((r): r is NonNullable<typeof r> => r !== null);

  let rafId = 0;
  let lastTime = 0;

  function renderRule(r: (typeof rules)[number]) {
    r.path.setAttribute('d', `M 0 ${restY} Q ${r.ctrlX.toFixed(1)} ${(restY + r.dispY).toFixed(2)} 1000 ${restY}`);
  }

  function step(now: number) {
    const dt = Math.min(0.032, (now - lastTime) / 1000);
    lastTime = now;
    let activeCount = 0;

    for (const r of rules) {
      if (r.engaged) {
        activeCount++;
        continue;
      }
      if (Math.abs(r.dispY) < 0.06 && Math.abs(r.velY) < 0.12) {
        if (r.dispY !== 0) {
          r.dispY = 0;
          r.velY = 0;
          renderRule(r);
        }
        r.svg.classList.remove('is-active');
        continue;
      }
      const acc = -r.dispY * 290 - r.velY * 10.5;
      r.velY += acc * dt;
      r.dispY += r.velY * dt;
      renderRule(r);
      activeCount++;
    }

    if (activeCount > 0) {
      rafId = requestAnimationFrame(step);
    } else {
      rafId = 0;
    }
  }

  function ensureLoop() {
    if (rafId) return;
    lastTime = performance.now();
    rafId = requestAnimationFrame(step);
  }

  window.addEventListener(
    'pointermove',
    (e) => {
      for (const r of rules) {
        const rect = r.svg.getBoundingClientRect();
        if (rect.bottom < -40 || rect.top > window.innerHeight + 40) continue;
        const midY = rect.top + rect.height * 0.5;
        const dy = e.clientY - midY;
        const inside = e.clientX >= rect.left && e.clientX <= rect.right && Math.abs(dy) <= band;

        if (inside) {
          r.engaged = true;
          r.svg.classList.add('is-active');
          r.ctrlX = Math.max(60, Math.min(940, ((e.clientX - rect.left) / Math.max(1, rect.width)) * 1000));
          r.dispY = Math.max(-maxBend, Math.min(maxBend, dy * 0.65));
          r.velY = 0;
          renderRule(r);
        } else if (r.engaged) {
          r.engaged = false;
          ensureLoop();
        }
      }
    },
    { passive: true },
  );
}

// 2. Masked editorial scroll reveals
function initEditorialReveals() {
  const nodes = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
  if (nodes.length === 0) return;

  if (reducedMotion || typeof IntersectionObserver === 'undefined') {
    for (const el of nodes) el.classList.add('is-revealed');
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px -32px 0px' },
  );

  for (const el of nodes) {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94) {
      el.classList.add('is-revealed');
    } else {
      observer.observe(el);
    }
  }
}

// 3. Subtle damped perspective frame on the featured homelab illustration
function initParallaxFrames() {
  if (reducedMotion || !matchMedia('(pointer: fine)').matches) return;
  for (const frame of document.querySelectorAll<HTMLElement>('[data-parallax-frame]')) {
    let rx = 0;
    let ry = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;

    function tick() {
      rx += (tx - rx) * 0.14;
      ry += (ty - ry) * 0.14;
      frame.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      if (Math.abs(tx - rx) > 0.02 || Math.abs(ty - ry) > 0.02) {
        raf = requestAnimationFrame(tick);
      } else {
        if (tx === 0 && ty === 0) frame.style.transform = '';
        raf = 0;
      }
    }

    frame.addEventListener('pointermove', (e) => {
      const r = frame.getBoundingClientRect();
      const nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
      const ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
      ty = nx * 5.2;
      tx = -ny * 4.4;
      if (!raf) raf = requestAnimationFrame(tick);
    });

    frame.addEventListener('pointerleave', () => {
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(tick);
    });
  }
}

initElasticRules();
initEditorialReveals();
initParallaxFrames();
