import { CLUSTER_NODES } from '../data/cluster3d';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;

function isDarkTheme(): boolean {
  const mode = document.documentElement.dataset.theme;
  if (mode === 'dark') return true;
  if (mode === 'light') return false;
  return matchMedia('(prefers-color-scheme: dark)').matches;
}

// 1. Precision Cursor Halo (pointer: fine only, contextual labels from [data-cursor])
function initCursorHalo() {
  if (!finePointer || reducedMotion) return;
  const halo = document.querySelector<HTMLElement>('[data-cursor-halo]');
  const labelEl = halo?.querySelector<HTMLElement>('[data-cursor-label]');
  if (!halo || !labelEl) return;

  let tx = -200;
  let ty = -200;
  let cx = -200;
  let cy = -200;
  let active = false;

  document.addEventListener('pointermove', (e) => {
    tx = e.clientX;
    ty = e.clientY;
    if (!active) {
      cx = tx;
      cy = ty;
      active = true;
      halo.classList.add('is-visible');
    }

    const target = e.target as HTMLElement | null;
    const cursorEl = target?.closest<HTMLElement>('[data-cursor]');
    const interactive = target?.closest<HTMLElement>('a, button, summary, [role="button"]');
    const label = cursorEl?.dataset.cursor ?? '';

    if (label) {
      labelEl.textContent = label;
      halo.classList.add('has-label');
      halo.classList.remove('is-pointer');
    } else if (interactive) {
      labelEl.textContent = '';
      halo.classList.remove('has-label');
      halo.classList.add('is-pointer');
    } else {
      labelEl.textContent = '';
      halo.classList.remove('has-label', 'is-pointer');
    }
  }, { passive: true });

  document.addEventListener('pointerleave', () => {
    active = false;
    halo.classList.remove('is-visible');
  }, { passive: true });

  function tick() {
    if (active) {
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      halo!.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// 2. Kinetic Rotating Headline Verb (inspired by axion.com.sa)
function initKineticVerbs() {
  if (reducedMotion) return;
  const nodes = document.querySelectorAll<HTMLElement>('[data-kinetic-verb]');
  const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ01/_+';

  for (const el of nodes) {
    const raw = el.dataset.words ?? '';
    const words = raw.split('|').map(w => w.trim()).filter(Boolean);
    if (words.length < 2) continue;

    let idx = 0;
    let scrambleFrame = 0;

    function morphTo(nextWord: string) {
      cancelAnimationFrame(scrambleFrame);
      let step = 0;
      const total = 14;
      function frame() {
        step += 1;
        const locked = Math.floor((step / total) * nextWord.length);
        let out = '';
        for (let i = 0; i < nextWord.length; i++) {
          if (i < locked || nextWord[i] === '.' || nextWord[i] === ' ') {
            out += nextWord[i];
          } else {
            out += charset[(step * 7 + i * 11) % charset.length];
          }
        }
        el.textContent = out;
        if (step < total) {
          scrambleFrame = requestAnimationFrame(frame);
        } else {
          el.textContent = nextWord;
        }
      }
      scrambleFrame = requestAnimationFrame(frame);
    }

    setInterval(() => {
      if (document.hidden) return;
      idx = (idx + 1) % words.length;
      morphTo(words[idx]);
    }, 3100);
  }
}

// 3. Magnetic buttons, cursor-tracking spotlight & subtle 3D tilt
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
      el.style.setProperty('--rx', `${(-py * 3.2).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${(px * 4.0).toFixed(2)}deg`);
    }, { passive: true });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    }, { passive: true });
  }

  for (const el of document.querySelectorAll<HTMLElement>('[data-magnetic]')) {
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 9;
      const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 7;
      el.style.setProperty('--mag-x', `${dx.toFixed(1)}px`);
      el.style.setProperty('--mag-y', `${dy.toFixed(1)}px`);
    }, { passive: true });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--mag-x', '0px');
      el.style.setProperty('--mag-y', '0px');
    }, { passive: true });
  }
}

// 4. Interactive ⌘K talosctl / kubectl Command Palette & Global Shortcuts
function initCommandPalette() {
  const dialog = document.querySelector<HTMLDialogElement>('[data-cmd-dialog]');
  if (!dialog) return;

  const locale = dialog.dataset.locale === 'en' ? 'en' : 'fr';
  const form = dialog.querySelector<HTMLFormElement>('[data-cmd-form]');
  const input = dialog.querySelector<HTMLInputElement>('[data-cmd-input]');
  const output = dialog.querySelector<HTMLPreElement>('[data-cmd-output]');
  const closeBtn = dialog.querySelector<HTMLButtonElement>('[data-cmd-close]');
  const presets = Array.from(dialog.querySelectorAll<HTMLButtonElement>('[data-cmd-preset]'));
  const openers = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-open-cmd]'));

  function openDialog() {
    if (dialog!.open) return;
    dialog!.showModal();
    requestAnimationFrame(() => input?.focus());
  }

  function closeDialog() {
    if (!dialog!.open) return;
    dialog!.close();
  }

  function setSiteTheme(mode: 'light' | 'dark' | 'auto') {
    document.documentElement.dataset.theme = mode;
    try {
      localStorage.setItem('theme', mode);
    } catch {
      // Ignore storage errors
    }
    const radios = document.querySelectorAll<HTMLButtonElement>('[data-theme-option]');
    for (const r of radios) {
      r.setAttribute('aria-checked', r.dataset.themeOption === mode ? 'true' : 'false');
    }
  }

  function toggleLightDark(): 'light' | 'dark' {
    const next = isDarkTheme() ? 'light' : 'dark';
    setSiteTheme(next);
    return next;
  }

  function runCommand(rawCmd: string) {
    const cmd = rawCmd.trim().toLowerCase();
    if (!output) return;
    if (!cmd) return;

    const fr = locale === 'fr';
    let text = '';

    if (cmd === 'kubectl get nodes' || cmd === 'nodes' || cmd === 'get nodes') {
      text = [
        '$ kubectl get nodes -o wide',
        'NAME    STATUS   ROLES           AGE    VERSION   OS-IMAGE',
        'node1   Ready    control-plane   148d   v1.37.1   Talos (v1.14.6)',
        'node2   Ready    control-plane   148d   v1.37.1   Talos (v1.14.6)',
        'node3   Ready    control-plane   92d    v1.37.1   Talos (v1.14.6)  [RTX 4070 SUPER]',
        '',
        fr
          ? 'Quorum etcd 3/3 sain · Cilium eBPF actif · Flux GitOps synchronisé.'
          : '3/3 etcd quorum healthy · Cilium eBPF active · Flux GitOps reconciled.',
      ].join('\n');
    } else if (cmd === 'kubectl get pods -a' || cmd === 'pods' || cmd === 'get pods') {
      const lines = ['$ kubectl get pods -A --field-selector=status.phase=Running', 'NAMESPACE       NAME                  NODE    STATUS'];
      for (const n of CLUSTER_NODES) {
        for (const p of n.pods) {
          lines.push(`${p.namespace.padEnd(15)} ${p.name.padEnd(21)} ${n.id.padEnd(7)} Running (${p.tag})`);
        }
      }
      text = lines.join('\n');
    } else if (cmd === 'focus node1' || cmd === 'node1' || cmd === '1') {
      window.dispatchEvent(new CustomEvent('cluster3d:focus-node', { detail: 'node1' }));
      text = fr
        ? '$ focus node1 → Caméra 3D plongée dans node1 (i5-8500T · Flux, Cilium, Ingress, Vaultwarden).'
        : '$ focus node1 → 3D camera diving inside node1 (i5-8500T · Flux, Cilium, Ingress, Vaultwarden).';
      setTimeout(closeDialog, 260);
    } else if (cmd === 'focus node2' || cmd === 'node2' || cmd === '2') {
      window.dispatchEvent(new CustomEvent('cluster3d:focus-node', { detail: 'node2' }));
      text = fr
        ? '$ focus node2 → Caméra 3D plongée dans node2 (i5-8500T · 13× CNPG HA, Prometheus, Loki, Garage S3).'
        : '$ focus node2 → 3D camera diving inside node2 (i5-8500T · 13× CNPG HA, Prometheus, Loki, Garage S3).';
      setTimeout(closeDialog, 260);
    } else if (cmd === 'focus node3' || cmd === 'node3' || cmd === '3') {
      window.dispatchEvent(new CustomEvent('cluster3d:focus-node', { detail: 'node3' }));
      text = fr
        ? '$ focus node3 → Caméra 3D plongée dans node3 (i5-14600KF + RTX 4070 SUPER · GPU, Ollama, Authentik, CI).'
        : '$ focus node3 → 3D camera diving inside node3 (i5-14600KF + RTX 4070 SUPER · GPU, Ollama, Authentik, CI).';
      setTimeout(closeDialog, 260);
    } else if (cmd === 'cluster' || cmd === 'reset' || cmd === '0') {
      window.dispatchEvent(new CustomEvent('cluster3d:reset'));
      text = fr ? '$ cluster → Vue globale 3D du cluster restaurée.' : '$ cluster → 3D cluster overview restored.';
      setTimeout(closeDialog, 220);
    } else if (cmd === 'fullscreen' || cmd === 'fs') {
      closeDialog();
      window.dispatchEvent(new CustomEvent('cluster3d:fullscreen'));
      return;
    } else if (cmd === 'ai-security' || cmd === 'ai' || cmd === 'axians' || cmd === 'security') {
      text = fr
        ? [
            '$ axians-ops --profile tom-mendy',
            'ROLE      Stage Ingénierie Cloud, Sécurité & IA · Axians France (Bordeaux)',
            'SECURITY  Politiques de sécurité quotidiennes face aux nouvelles CVE assistées par IA',
            'ADOPTION  Mise en application concrète de l’IA sur les workflows internes',
            'PRESALES  Réponses techniques aux appels d’offres & livrables d’architecture',
          ].join('\n')
        : [
            '$ axians-ops --profile tom-mendy',
            'ROLE      Cloud, Security & AI Engineering Intern · Axians France (Bordeaux)',
            'SECURITY  Daily AI-assisted security policies addressing emerging vulnerabilities',
            'ADOPTION  Hands-on AI rollout across internal engineering workflows',
            'PRESALES  Technical RFP responses & architecture deliverables',
          ].join('\n');
    } else if (cmd === 'theme toggle' || cmd === 'theme') {
      const next = toggleLightDark();
      text = fr ? `$ theme → Mode ${next === 'dark' ? 'sombre' : 'clair'} activé.` : `$ theme → Switched to ${next} mode.`;
    } else if (cmd === 'theme dark' || cmd === 'dark') {
      setSiteTheme('dark');
      text = fr ? '$ theme dark → Mode sombre activé.' : '$ theme dark → Dark mode enabled.';
    } else if (cmd === 'theme light' || cmd === 'light') {
      setSiteTheme('light');
      text = fr ? '$ theme light → Mode clair activé.' : '$ theme light → Light mode enabled.';
    } else if (cmd === 'copy email' || cmd === 'email' || cmd === 'contact') {
      void navigator.clipboard?.writeText('contact@tom-mendy.com');
      text = fr
        ? '$ copy email → contact@tom-mendy.com copié dans le presse-papiers.'
        : '$ copy email → contact@tom-mendy.com copied to clipboard.';
    } else if (cmd === 'cv' || cmd === 'resume') {
      window.open('/downloads/Tom-Mendy-CV-2027.pdf', '_blank', 'noopener');
      text = fr ? '$ cv → Ouverture de Tom-Mendy-CV-2027.pdf.' : '$ cv → Opening Tom-Mendy-CV-2027.pdf.';
    } else if (cmd === 'clear') {
      text = '';
    } else if (cmd === 'help' || cmd === '?') {
      text = fr
        ? [
            'Commandes disponibles :',
            '  kubectl get nodes       Topologie des 3 nœuds Talos control-plane',
            '  kubectl get pods -A     Workloads déployés par nœud',
            '  focus node1|node2|node3 Plonger la caméra 3D dans un nœud',
            '  cluster                 Revenir à la vue globale 3D',
            '  fullscreen              Basculer la vue 3D en plein écran',
            '  ai-security             Missions IA & sécurité chez Axians France',
            '  theme light|dark|toggle Changer le thème du portfolio',
            '  copy email              Copier contact@tom-mendy.com',
          ].join('\n')
        : [
            'Available commands:',
            '  kubectl get nodes       3-node Talos control-plane topology',
            '  kubectl get pods -A     Running workloads per node',
            '  focus node1|node2|node3 Fly 3D camera inside a node',
            '  cluster                 Restore 3D cluster overview',
            '  fullscreen              Toggle 3D fullscreen view',
            '  ai-security             AI & security responsibilities at Axians France',
            '  theme light|dark|toggle Switch site theme',
            '  copy email              Copy contact@tom-mendy.com',
          ].join('\n');
    } else {
      text = fr
        ? `$ ${rawCmd}\nCommande inconnue. Tapez "help" ou cliquez une commande rapide ci-dessus.`
        : `$ ${rawCmd}\nUnknown command. Type "help" or click a quick command above.`;
    }

    output.textContent = text;
  }

  for (const opener of openers) {
    opener.addEventListener('click', openDialog);
  }
  closeBtn?.addEventListener('click', closeDialog);

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) closeDialog();
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!input) return;
    runCommand(input.value);
    input.value = '';
  });

  for (const pill of presets) {
    pill.addEventListener('click', () => {
      const cmd = pill.dataset.cmdPreset ?? '';
      if (input) input.value = cmd;
      runCommand(cmd);
    });
  }

  // Global keyboard shortcuts (inspired by vshslv.com)
  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (dialog.open) closeDialog();
      else openDialog();
      return;
    }

    const activeEl = document.activeElement;
    const isTyping =
      activeEl instanceof HTMLInputElement ||
      activeEl instanceof HTMLTextAreaElement ||
      activeEl instanceof HTMLSelectElement ||
      (activeEl instanceof HTMLElement && activeEl.isContentEditable);

    if (isTyping || dialog.open || e.metaKey || e.ctrlKey || e.altKey) return;

    const k = e.key.toLowerCase();
    if (k === '1') {
      window.dispatchEvent(new CustomEvent('cluster3d:focus-node', { detail: 'node1' }));
    } else if (k === '2') {
      window.dispatchEvent(new CustomEvent('cluster3d:focus-node', { detail: 'node2' }));
    } else if (k === '3') {
      window.dispatchEvent(new CustomEvent('cluster3d:focus-node', { detail: 'node3' }));
    } else if (k === '0') {
      window.dispatchEvent(new CustomEvent('cluster3d:reset'));
    } else if (k === 'f') {
      window.dispatchEvent(new CustomEvent('cluster3d:fullscreen'));
    } else if (k === 't') {
      toggleLightDark();
    } else if (e.key === '?') {
      e.preventDefault();
      openDialog();
    }
  });
}

// 5. Live Interactive AI & Security Signal Flow Canvas (inspired by axion.com.sa SPAR live panels)
function initSignalLab() {
  const lab = document.querySelector<HTMLElement>('[data-signal-lab]');
  if (!lab) return;
  const canvas = lab.querySelector<HTMLCanvasElement>('[data-signal-canvas]');
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx) return;

  const stages = Array.from(lab.querySelectorAll<HTMLButtonElement>('[data-signal-stage]'));
  const readout = lab.querySelector<HTMLElement>('[data-signal-readout]');

  let activeStage = 0;
  let w = 0;
  let h = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let mx = 0.5;
  let my = 0.5;
  let hovering = false;
  let visible = false;

  const stageConfigs = [
    { freq: 1.4, amp: 26, speed: 0.024, color: '#8ff5c6', accent: '#6be6ff' },
    { freq: 2.1, amp: 32, speed: 0.032, color: '#9fa8ff', accent: '#8ff5c6' },
    { freq: 1.7, amp: 24, speed: 0.028, color: '#7dd3fc', accent: '#a78bfa' },
    { freq: 2.4, amp: 28, speed: 0.022, color: '#ffd08a', accent: '#8ff5c6' },
  ];

  function selectStage(idx: number) {
    activeStage = idx;
    stages.forEach((btn, i) => {
      const on = i === idx;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on && readout && btn.dataset.stageDetail) {
        readout.textContent = btn.dataset.stageDetail;
      }
    });
  }

  stages.forEach((btn, i) => {
    btn.addEventListener('click', () => selectStage(i));
    btn.addEventListener('pointerenter', () => {
      if (finePointer) selectStage(i);
    });
  });

  function resize() {
    const rect = canvas!.getBoundingClientRect();
    w = Math.max(260, Math.round(rect.width));
    h = Math.max(150, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas!.width = Math.round(w * dpr);
    canvas!.height = Math.round(h * dpr);
  }

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? false;
  }, { threshold: 0.05 }).observe(lab);
  resize();

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mx = (e.clientX - rect.left) / Math.max(1, rect.width);
    my = (e.clientY - rect.top) / Math.max(1, rect.height);
    hovering = true;
  }, { passive: true });
  canvas.addEventListener('pointerleave', () => {
    hovering = false;
  }, { passive: true });

  let phase = 0;

  function render() {
    if (visible) {
      const cfg = stageConfigs[activeStage] ?? stageConfigs[0];
      if (!reducedMotion) phase += cfg.speed;

      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, w, h);

      // Architectural grid
      ctx!.strokeStyle = 'rgba(159, 168, 255, 0.10)';
      ctx!.lineWidth = 1;
      for (let x = 24; x < w; x += 36) {
        ctx!.beginPath();
        ctx!.moveTo(x, 0);
        ctx!.lineTo(x, h);
        ctx!.stroke();
      }
      for (let y = 24; y < h; y += 36) {
        ctx!.beginPath();
        ctx!.moveTo(0, y);
        ctx!.lineTo(w, y);
        ctx!.stroke();
      }

      // 3 live signal waves reactive to cursor & active stage
      const midY = h * 0.52;
      for (let layer = 0; layer < 3; layer++) {
        ctx!.beginPath();
        for (let x = 0; x <= w; x += 4) {
          const nx = x / w;
          const cursorDist = Math.abs(nx - mx);
          const cursorBoost = hovering && cursorDist < 0.25 ? Math.pow(1 - cursorDist / 0.25, 2) * (my - 0.5) * 44 : 0;
          const env = Math.sin(nx * Math.PI);
          const y =
            midY +
            Math.sin(nx * Math.PI * 2 * (cfg.freq + layer * 0.45) + phase * (1 + layer * 0.35)) *
              (cfg.amp - layer * 5) *
              env +
            cursorBoost * (1 - layer * 0.22);
          if (x === 0) ctx!.moveTo(x, y);
          else ctx!.lineTo(x, y);
        }
        ctx!.strokeStyle = layer === 0 ? cfg.color : layer === 1 ? cfg.accent : 'rgba(159, 168, 255, 0.32)';
        ctx!.lineWidth = layer === 0 ? 2.2 : 1.3;
        ctx!.stroke();
      }

      // 4 pipeline checkpoint nodes along the wave
      const nodeCount = 4;
      for (let i = 0; i < nodeCount; i++) {
        const nx = (i + 0.5) / nodeCount;
        const x = nx * w;
        const env = Math.sin(nx * Math.PI);
        const y = midY + Math.sin(nx * Math.PI * 2 * cfg.freq + phase) * cfg.amp * env;
        const isCurrent = i === activeStage;

        if (isCurrent) {
          ctx!.beginPath();
          ctx!.arc(x, y, 16, 0, Math.PI * 2);
          ctx!.fillStyle = 'rgba(143, 245, 198, 0.16)';
          ctx!.fill();
        }

        ctx!.beginPath();
        ctx!.arc(x, y, isCurrent ? 5.5 : 3.5, 0, Math.PI * 2);
        ctx!.fillStyle = isCurrent ? cfg.color : 'rgba(226, 232, 255, 0.7)';
        ctx!.fill();

        ctx!.font = '700 10px "JetBrains Mono", monospace';
        ctx!.textAlign = 'center';
        ctx!.fillStyle = isCurrent ? cfg.color : 'rgba(207, 212, 239, 0.72)';
        ctx!.fillText(`0${i + 1}`, x, y - 14);
      }

      // Cursor scanline
      if (hovering) {
        const cx = mx * w;
        ctx!.strokeStyle = 'rgba(143, 245, 198, 0.38)';
        ctx!.lineWidth = 1;
        ctx!.setLineDash([4, 4]);
        ctx!.beginPath();
        ctx!.moveTo(cx, 0);
        ctx!.lineTo(cx, h);
        ctx!.stroke();
        ctx!.setLineDash([]);
      }
    }

    if (!reducedMotion) {
      requestAnimationFrame(render);
    }
  }

  render();
}

// 6. Giant Reactive Luminous Footer Signature (inspired by robinlopez.fr)
function initFooterSignature() {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-signature-canvas]');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const host = canvas.parentElement;
  if (!host) return;
  const fallback = host.querySelector<HTMLElement>('.signature-fallback');
  if (fallback) fallback.classList.add('is-canvas-ready');

  const text = 'TOM MENDY';
  const letters = Array.from(text);
  let w = 0;
  let h = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let mx = -9999;
  let my = -9999;
  let visible = false;
  let t = 0;

  function resize() {
    const rect = host!.getBoundingClientRect();
    w = Math.max(300, Math.round(rect.width));
    h = Math.max(110, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas!.width = Math.round(w * dpr);
    canvas!.height = Math.round(h * dpr);
  }

  new ResizeObserver(resize).observe(host);
  new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? false;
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

  function draw() {
    if (visible || t === 0) {
      if (!reducedMotion) t += 0.016;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, w, h);

      // Ambient luminous spotlight under pointer
      if (mx > -1000) {
        const g = ctx!.createRadialGradient(mx, my, 8, mx, my, Math.max(180, w * 0.22));
        g.addColorStop(0, 'rgba(143, 245, 198, 0.24)');
        g.addColorStop(0.5, 'rgba(88, 96, 255, 0.14)');
        g.addColorStop(1, 'transparent');
        ctx!.fillStyle = g;
        ctx!.fillRect(0, 0, w, h);
      }

      const fontSize = Math.min(w * 0.148, h * 0.78, 178);
      ctx!.font = `800 ${fontSize}px "Manrope", sans-serif`;
      ctx!.textAlign = 'center';
      ctx!.textBaseline = 'middle';

      const widths = letters.map(ch => ctx!.measureText(ch).width);
      const track = fontSize * 0.02;
      const totalWidth = widths.reduce((acc, cw) => acc + cw, 0) + track * (letters.length - 1);
      let cursorX = (w - totalWidth) * 0.5;
      const baseY = h * 0.54;

      for (let i = 0; i < letters.length; i++) {
        const ch = letters[i];
        const cw = widths[i];
        const cx = cursorX + cw * 0.5;
        cursorX += cw + track;
        if (ch === ' ') continue;

        const dist = Math.hypot(cx - mx, baseY - my);
        const proximity = dist < 240 ? Math.pow(1 - dist / 240, 1.8) : 0;
        const idleWave = reducedMotion ? 0 : Math.sin(t * 1.4 + i * 0.55) * 2.2;
        const liftY = -proximity * 14 + idleWave;

        // Luminous echo stroke when hovered
        if (proximity > 0.08) {
          ctx!.save();
          ctx!.strokeStyle = `rgba(143, 245, 198, ${(proximity * 0.72).toFixed(3)})`;
          ctx!.lineWidth = 1.5;
          ctx!.strokeText(ch, cx, baseY + liftY - 4);
          ctx!.restore();
        }

        // Crisp architectural letter fill
        const grad = ctx!.createLinearGradient(cx, baseY - fontSize * 0.5, cx, baseY + fontSize * 0.5);
        if (proximity > 0.12) {
          grad.addColorStop(0, '#ffffff');
          grad.addColorStop(0.55, '#8ff5c6');
          grad.addColorStop(1, '#9fa8ff');
        } else {
          grad.addColorStop(0, 'rgba(242, 244, 255, 0.22)');
          grad.addColorStop(1, 'rgba(159, 168, 255, 0.09)');
        }
        ctx!.fillStyle = grad;
        ctx!.fillText(ch, cx, baseY + liftY);

        ctx!.strokeStyle = proximity > 0.12
          ? `rgba(143, 245, 198, ${(0.45 + proximity * 0.5).toFixed(3)})`
          : 'rgba(159, 168, 255, 0.24)';
        ctx!.lineWidth = 1;
        ctx!.strokeText(ch, cx, baseY + liftY);
      }
    }

    if (!reducedMotion) {
      requestAnimationFrame(draw);
    }
  }

  draw();
}

// 7. Interactive Project Category Filter (inspired by robinlopez.fr)
function initProjectFilters() {
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-project-filter]'));
  const entries = Array.from(document.querySelectorAll<HTMLElement>('[data-project-category]'));
  if (!buttons.length || !entries.length) return;

  for (const btn of buttons) {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.projectFilter ?? 'all';
      for (const b of buttons) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      }
      for (const card of entries) {
        const cats = (card.dataset.projectCategory ?? '').split(' ');
        const match = filter === 'all' || cats.includes(filter);
        card.hidden = !match;
      }
    });
  }
}

initCursorHalo();
initKineticVerbs();
initInteractiveSurfaces();
initCommandPalette();
initSignalLab();
initFooterSignature();
initProjectFilters();
