const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;

// 1. Live reactive ASCII & horizon depth wave field (inspired by axion.com.sa & vshslv.com)
function initHeroAsciiCanvas(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const host = canvas.parentElement;
  if (!host) return;

  const glyphs = ['.', ':', '+', '/', '0', '1', '-', '·'];
  let w = 0;
  let h = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let mx = -9999;
  let my = -9999;
  let visible = true;

  function resize() {
    const rect = host!.getBoundingClientRect();
    w = Math.max(300, Math.round(rect.width));
    h = Math.max(260, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }

  new ResizeObserver(resize).observe(host);
  new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? true;
  }, { threshold: 0.02 }).observe(host);
  resize();

  if (finePointer) {
    host.addEventListener('pointermove', (e) => {
      const rect = host.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
    }, { passive: true });
    host.addEventListener('pointerleave', () => {
      mx = -9999;
      my = -9999;
    }, { passive: true });
  }

  let t = 0;
  function draw() {
    if (visible) {
      if (!reducedMotion) t += 0.014;
      const isDark =
        document.documentElement.dataset.theme === 'dark' ||
        (document.documentElement.dataset.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);

      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, w, h);

      const spacing = w < 680 ? 34 : 38;
      const cols = Math.ceil(w / spacing) + 1;
      const rows = Math.ceil(Math.min(h, 520) / spacing) + 1;

      ctx!.font = '600 11px "JetBrains Mono", monospace';
      ctx!.textAlign = 'center';
      ctx!.textBaseline = 'middle';

      for (let r = 0; r < rows; r++) {
        const y = r * spacing + 18;
        const fadeY = Math.max(0, 1 - y / Math.min(h * 0.85, 480));
        if (fadeY <= 0.02) continue;

        for (let c = 0; c < cols; c++) {
          const x = c * spacing + 18;
          const wave = Math.sin(c * 0.34 + t) * Math.cos(r * 0.42 - t * 0.7);
          const dist = Math.hypot(x - mx, y - my);
          const boost = dist < 170 ? Math.pow(1 - dist / 170, 2) : 0;

          if (wave < -0.15 && boost < 0.05) continue;

          const baseAlpha = (isDark ? 0.16 : 0.14) * fadeY * (0.45 + Math.max(0, wave) * 0.55);
          const alpha = Math.min(0.85, baseAlpha + boost * 0.62);
          const idx = (c * 7 + r * 13 + (boost > 0.35 ? Math.floor(t * 6) : 0)) % glyphs.length;

          ctx!.fillStyle = boost > 0.28
            ? (isDark ? `rgba(143, 245, 198, ${alpha})` : `rgba(45, 50, 219, ${alpha})`)
            : (isDark ? `rgba(159, 168, 255, ${alpha})` : `rgba(45, 50, 219, ${alpha})`);

          const offsetY = boost * -4 + wave * 2.5;
          ctx!.fillText(glyphs[idx], x, y + offsetY);
        }
      }
    }

    if (!reducedMotion) {
      requestAnimationFrame(draw);
    }
  }

  draw();
}

// 2. Cursor-tracking specular spotlight & subtle 3D magnetic tilt on cards
function initInteractiveSurfaces() {
  if (!finePointer) return;

  for (const el of document.querySelectorAll<HTMLElement>('[data-spotlight]')) {
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    }, { passive: true });
  }

  if (reducedMotion) return;

  for (const el of document.querySelectorAll<HTMLElement>('[data-tilt]')) {
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty('--rx', `${(-py * 3.5).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${(px * 4.2).toFixed(2)}deg`);
    }, { passive: true });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    }, { passive: true });
  }
}

for (const c of document.querySelectorAll<HTMLCanvasElement>('[data-hero-canvas]')) {
  initHeroAsciiCanvas(c);
}
initInteractiveSurfaces();
