import { CLUSTER_NODES, type ClusterNode, type ClusterPod } from '../data/cluster3d';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface CloudParticle {
  x: number;
  y: number;
  z: number;
  size: number;
  alpha: number;
  tint: 'mint' | 'cobalt' | 'cyan' | 'neutral';
  phase: number;
  char?: string;
}

interface TrafficPacket {
  from: Vec3;
  to: Vec3;
  t: number;
  speed: number;
  kind: 'gitops' | 'etcd' | 'data';
}

interface ProjectedHit {
  type: 'node' | 'pod';
  id: string;
  nodeId: ClusterNode['id'];
  x: number;
  y: number;
  r: number;
  depth: number;
}

interface ThemePalette {
  dark: boolean;
  glowCenter: string;
  glowCenterActive: string;
  glowMid: string;
  ringMain: string;
  ringGitops: string;
  ringData: string;
  particleMint: (a: number) => string;
  particleCyan: (a: number) => string;
  particleCobalt: (a: number) => string;
  particleNeutral: (a: number) => string;
  linkEtcd: (a: number) => string;
  linkGitops: (a: number) => string;
  linkData: (a: number) => string;
  apexDot: string;
  apexLabel: string;
  coreDot: string;
  coreLabel: string;
  packetGitops: string;
  packetEtcd: string;
  packetData: string;
  nodeAccent: Record<ClusterNode['id'], string>;
  nodeDimmedStroke: string;
  nodeDimmedFill: string;
  nodeSelectedStroke: string;
  nodeSelectedFill: string;
  nodeHoverStroke: string;
  badgeBg: string;
  badgeBorder: string;
  badgeHoverBorder: string;
  badgeText: string;
  badgeActiveBg: string;
  badgeActiveBorder: string;
  badgeActiveText: string;
  podRing: string;
  podLink: string;
  podLinkActive: string;
  kernelDot: string;
  kernelText: string;
  podCoreActive: string;
  podBorderIdle: string;
  podBorderActive: string;
  categoryColors: Record<ClusterPod['category'], string>;
}

const DARK_PALETTE: ThemePalette = {
  dark: true,
  glowCenter: 'rgba(65, 72, 229, 0.20)',
  glowCenterActive: 'rgba(65, 72, 229, 0.26)',
  glowMid: 'rgba(143, 245, 198, 0.05)',
  ringMain: 'rgba(159, 168, 255, 0.14)',
  ringGitops: 'rgba(143, 245, 198, 0.24)',
  ringData: 'rgba(255, 208, 138, 0.18)',
  particleMint: a => `rgba(143, 245, 198, ${a})`,
  particleCyan: a => `rgba(107, 230, 255, ${a})`,
  particleCobalt: a => `rgba(159, 168, 255, ${a})`,
  particleNeutral: a => `rgba(242, 244, 255, ${a * 0.78})`,
  linkEtcd: a => `rgba(143, 245, 198, ${a})`,
  linkGitops: a => `rgba(159, 168, 255, ${a})`,
  linkData: a => `rgba(255, 208, 138, ${a})`,
  apexDot: '#8ff5c6',
  apexLabel: 'rgba(218, 223, 246, 0.92)',
  coreDot: '#ffd08a',
  coreLabel: 'rgba(255, 208, 138, 0.88)',
  packetGitops: '#8ff5c6',
  packetEtcd: '#9fa8ff',
  packetData: '#ffd08a',
  nodeAccent: { node1: '#8ff5c6', node2: '#9fa8ff', node3: '#7dd3fc' },
  nodeDimmedStroke: 'rgba(159, 168, 255, 0.18)',
  nodeDimmedFill: 'rgba(159, 168, 255, 0.04)',
  nodeSelectedStroke: 'rgba(143, 245, 198, 0.48)',
  nodeSelectedFill: 'rgba(143, 245, 198, 0.12)',
  nodeHoverStroke: '#ffffff',
  badgeBg: 'rgba(11, 13, 27, 0.88)',
  badgeBorder: 'rgba(159, 168, 255, 0.44)',
  badgeHoverBorder: '#8ff5c6',
  badgeText: '#f4f6ff',
  badgeActiveBg: 'rgba(19, 41, 34, 0.95)',
  badgeActiveBorder: '#8ff5c6',
  badgeActiveText: '#8ff5c6',
  podRing: 'rgba(143, 245, 198, 0.30)',
  podLink: 'rgba(159, 168, 255, 0.30)',
  podLinkActive: 'rgba(143, 245, 198, 0.88)',
  kernelDot: 'rgba(143, 245, 198, 0.92)',
  kernelText: 'rgba(143, 245, 198, 0.88)',
  podCoreActive: '#8ff5c6',
  podBorderIdle: 'rgba(10, 12, 25, 0.78)',
  podBorderActive: '#ffffff',
  categoryColors: {
    control: '#9fa8ff',
    network: '#6be6ff',
    gitops: '#8ff5c6',
    data: '#ffd08a',
    security: '#c7a4ff',
    ai: '#66ffd8',
    app: '#a6c8ff',
  },
};

const LIGHT_PALETTE: ThemePalette = {
  dark: false,
  glowCenter: 'rgba(45, 50, 219, 0.11)',
  glowCenterActive: 'rgba(45, 50, 219, 0.16)',
  glowMid: 'rgba(10, 125, 82, 0.05)',
  ringMain: 'rgba(45, 50, 219, 0.15)',
  ringGitops: 'rgba(10, 125, 82, 0.24)',
  ringData: 'rgba(180, 108, 12, 0.20)',
  particleMint: a => `rgba(10, 125, 82, ${a * 0.78})`,
  particleCyan: a => `rgba(2, 132, 199, ${a * 0.72})`,
  particleCobalt: a => `rgba(45, 50, 219, ${a * 0.78})`,
  particleNeutral: a => `rgba(38, 44, 82, ${a * 0.45})`,
  linkEtcd: a => `rgba(10, 125, 82, ${Math.min(1, a * 1.15)})`,
  linkGitops: a => `rgba(45, 50, 219, ${Math.min(1, a * 1.1)})`,
  linkData: a => `rgba(180, 108, 12, ${Math.min(1, a * 1.05)})`,
  apexDot: '#0a7d52',
  apexLabel: 'rgba(20, 24, 52, 0.88)',
  coreDot: '#b45309',
  coreLabel: 'rgba(146, 64, 14, 0.90)',
  packetGitops: '#0a7d52',
  packetEtcd: '#2d32db',
  packetData: '#c2690a',
  nodeAccent: { node1: '#0a7d52', node2: '#2d32db', node3: '#0369a1' },
  nodeDimmedStroke: 'rgba(45, 50, 219, 0.16)',
  nodeDimmedFill: 'rgba(45, 50, 219, 0.04)',
  nodeSelectedStroke: 'rgba(45, 50, 219, 0.44)',
  nodeSelectedFill: 'rgba(45, 50, 219, 0.09)',
  nodeHoverStroke: '#141736',
  badgeBg: 'rgba(255, 255, 255, 0.92)',
  badgeBorder: 'rgba(45, 50, 219, 0.30)',
  badgeHoverBorder: '#2d32db',
  badgeText: '#141736',
  badgeActiveBg: '#2d32db',
  badgeActiveBorder: '#1f23b5',
  badgeActiveText: '#ffffff',
  podRing: 'rgba(45, 50, 219, 0.24)',
  podLink: 'rgba(45, 50, 219, 0.24)',
  podLinkActive: 'rgba(10, 125, 82, 0.85)',
  kernelDot: '#2d32db',
  kernelText: 'rgba(20, 24, 52, 0.86)',
  podCoreActive: '#0a7d52',
  podBorderIdle: 'rgba(255, 255, 255, 0.95)',
  podBorderActive: '#141736',
  categoryColors: {
    control: '#2d32db',
    network: '#0284c7',
    gitops: '#0a7d52',
    data: '#b45309',
    security: '#7c3aed',
    ai: '#0f766e',
    app: '#1d4ed8',
  },
};

function isDarkMode(): boolean {
  const explicit = document.documentElement.dataset.theme;
  if (explicit === 'dark') return true;
  if (explicit === 'light') return false;
  return matchMedia('(prefers-color-scheme: dark)').matches;
}

// Octahedron wireframe vertices + edges for crisp architectural 3D nodes
const OCTA_VERTS: Vec3[] = [
  { x: 0, y: 1, z: 0 },
  { x: 1, y: 0, z: 0 },
  { x: 0, y: 0, z: 1 },
  { x: -1, y: 0, z: 0 },
  { x: 0, y: 0, z: -1 },
  { x: 0, y: -1, z: 0 },
];

const OCTA_EDGES: [number, number][] = [
  [0, 1], [0, 2], [0, 3], [0, 4],
  [5, 1], [5, 2], [5, 3], [5, 4],
  [1, 2], [2, 3], [3, 4], [4, 1],
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function getPodLocalPositions(count: number, radius: number, time: number): Vec3[] {
  const positions: Vec3[] = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + time * 0.22;
    const tilt = ((i % 3) - 1) * 0.24;
    positions.push({
      x: Math.cos(angle) * radius,
      y: tilt + Math.sin(angle * 2 + time * 0.6) * 0.08,
      z: Math.sin(angle) * radius,
    });
  }
  return positions;
}

export function mountCluster3D(root: HTMLElement): void {
  const canvas = root.querySelector<HTMLCanvasElement>('[data-cluster-canvas]');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const locale = (root.dataset.locale === 'en' ? 'en' : 'fr') as 'fr' | 'en';
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let palette: ThemePalette = isDarkMode() ? DARK_PALETTE : LIGHT_PALETTE;

  // State
  let selectedNodeId: ClusterNode['id'] | null = null;
  let selectedPodId: string | null = null;
  let hoveredHit: ProjectedHit | null = null;
  let gitopsBoost = false;
  let isOverlayFullscreen = false;

  // Camera spherical + smooth target
  let yaw = 0.52;
  let pitch = 0.28;
  let targetYaw = 0.52;
  let targetPitch = 0.28;
  let zoom = 5.1;
  let targetZoom = 5.1;
  let camTarget: Vec3 = { x: 0, y: 0.05, z: 0 };
  let desiredTarget: Vec3 = { x: 0, y: 0.05, z: 0 };

  // Pointer drag state
  let dragging = false;
  let dragMoved = false;
  let lastX = 0;
  let lastY = 0;
  let pointerX = -9999;
  let pointerY = -9999;
  let isVisible = true;
  let width = 640;
  let height = 480;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  // Volumetric 3D particle cloud representing the cluster nebula
  const particles: CloudParticle[] = [];
  const asciiGlyphs = ['·', ':', '+', '0', '1', '::'];
  for (let i = 0; i < 270; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const radius = 1.42 + Math.pow(Math.random(), 0.72) * 2.45;
    const tints: CloudParticle['tint'][] = ['cobalt', 'mint', 'cyan', 'neutral'];
    particles.push({
      x: radius * Math.sin(phi) * Math.cos(theta) * 1.18,
      y: radius * Math.cos(phi) * 0.72,
      z: radius * Math.sin(phi) * Math.sin(theta) * 1.12,
      size: 0.95 + Math.random() * 1.85,
      alpha: 0.18 + Math.random() * 0.5,
      tint: tints[i % tints.length],
      phase: Math.random() * Math.PI * 2,
      char: i % 15 === 0 ? asciiGlyphs[i % asciiGlyphs.length] : undefined,
    });
  }

  // Live traffic packets: GitOps top apex -> nodes & HA etcd triangle -> CNPG/NFS core
  const gitopsApex: Vec3 = { x: 0, y: 1.78, z: 0 };
  const dataCore: Vec3 = { x: 0, y: -1.42, z: 0 };
  const nodeVecs = CLUSTER_NODES.map(n => ({ x: n.pos[0], y: n.pos[1], z: n.pos[2] }));

  const packets: TrafficPacket[] = [];
  for (let i = 0; i < 3; i++) {
    packets.push(
      { from: gitopsApex, to: nodeVecs[i], t: i * 0.33, speed: 0.28, kind: 'gitops' },
      { from: nodeVecs[i], to: nodeVecs[(i + 1) % 3], t: i * 0.27 + 0.12, speed: 0.34, kind: 'etcd' },
      { from: nodeVecs[i], to: dataCore, t: i * 0.31 + 0.45, speed: 0.24, kind: 'data' },
    );
  }

  // UI elements
  const breadcrumbNode = root.querySelector<HTMLElement>('[data-crumb-node]');
  const breadcrumbPod = root.querySelector<HTMLElement>('[data-crumb-pod]');
  const inspector = root.querySelector<HTMLElement>('[data-cluster-inspector]');
  const inspectorTitle = root.querySelector<HTMLElement>('[data-inspector-title]');
  const inspectorMeta = root.querySelector<HTMLElement>('[data-inspector-meta]');
  const inspectorDesc = root.querySelector<HTMLElement>('[data-inspector-desc]');
  const inspectorPods = root.querySelector<HTMLElement>('[data-inspector-pods]');
  const backButton = root.querySelector<HTMLButtonElement>('[data-cluster-back]');
  const liveRegion = root.querySelector<HTMLElement>('[data-cluster-live]');
  const nodeButtons = [...root.querySelectorAll<HTMLButtonElement>('[data-focus-node]')];
  const gitopsToggle = root.querySelector<HTMLButtonElement>('[data-toggle-gitops]');
  const fsButton = root.querySelector<HTMLButtonElement>('[data-toggle-fullscreen]');
  const fsLabel = root.querySelector<HTMLElement>('[data-fs-label]');

  function announce(msg: string) {
    if (liveRegion) liveRegion.textContent = msg;
  }

  function isFullscreenActive(): boolean {
    return document.fullscreenElement === root || isOverlayFullscreen;
  }

  function syncFullscreenUI() {
    const active = isFullscreenActive();
    root.classList.toggle('is-fullscreen', active);
    document.documentElement.classList.toggle('cluster-fs-lock', active);
    if (fsButton) {
      fsButton.setAttribute('aria-pressed', active ? 'true' : 'false');
    }
    if (fsLabel) {
      fsLabel.textContent = active
        ? (locale === 'fr' ? 'Quitter' : 'Exit')
        : (locale === 'fr' ? 'Plein écran' : 'Fullscreen');
    }
    resize();
    requestAnimationFrame(() => resize());
  }

  async function enterFullscreen() {
    if (typeof root.requestFullscreen === 'function') {
      try {
        await root.requestFullscreen();
        syncFullscreenUI();
        announce(locale === 'fr' ? 'Mode plein écran activé' : 'Fullscreen mode enabled');
        return;
      } catch {
        // Fallback to clean viewport overlay when native Fullscreen API is restricted
      }
    }
    isOverlayFullscreen = true;
    syncFullscreenUI();
    announce(locale === 'fr' ? 'Mode plein écran activé' : 'Fullscreen mode enabled');
  }

  async function exitFullscreen() {
    if (document.fullscreenElement === root && typeof document.exitFullscreen === 'function') {
      try {
        await document.exitFullscreen();
      } catch {
        // Ignore if already exited
      }
    }
    isOverlayFullscreen = false;
    syncFullscreenUI();
    announce(locale === 'fr' ? 'Mode plein écran quitté' : 'Exited fullscreen mode');
  }

  document.addEventListener('fullscreenchange', () => {
    if (document.fullscreenElement !== root && !isOverlayFullscreen) {
      syncFullscreenUI();
    } else if (document.fullscreenElement === root) {
      syncFullscreenUI();
    }
  });

  function syncUI() {
    const node = selectedNodeId ? CLUSTER_NODES.find(n => n.id === selectedNodeId) ?? null : null;
    const pod = node && selectedPodId ? node.pods.find(p => p.id === selectedPodId) ?? null : null;

    root.dataset.depth = pod ? 'pod' : node ? 'node' : 'cluster';
    if (inspector) {
      inspector.dataset.state = pod ? 'pod' : node ? 'node' : 'cluster';
    }

    for (const btn of nodeButtons) {
      const target = btn.dataset.focusNode ?? 'cluster';
      const active = (target === 'cluster' && !node) || target === selectedNodeId;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    if (backButton) {
      backButton.hidden = !node;
      backButton.textContent = pod
        ? (locale === 'fr' ? `← ${node!.name}` : `← ${node!.name}`)
        : (locale === 'fr' ? '← Cluster 3D' : '← 3D Cluster');
    }

    if (breadcrumbNode) {
      breadcrumbNode.hidden = !node;
      breadcrumbNode.textContent = node ? `/ ${node.name}` : '';
    }
    if (breadcrumbPod) {
      breadcrumbPod.hidden = !pod;
      breadcrumbPod.textContent = pod ? `/ ${pod.name}` : '';
    }

    if (!inspectorTitle || !inspectorMeta || !inspectorDesc || !inspectorPods) return;

    if (pod && node) {
      inspectorTitle.textContent = pod.name;
      inspectorMeta.textContent = `${pod.namespace} · ${node.name} · Running · ${pod.tag}`;
      inspectorDesc.textContent = pod.detail[locale];
      renderPodButtons(node, pod.id);
    } else if (node) {
      inspectorTitle.textContent = `${node.name} · ${node.cpu}`;
      inspectorMeta.textContent = `${node.role} · ${node.ram}${node.gpu ? ` · ${node.gpu}` : ''} · ${node.migrated[locale]}`;
      inspectorDesc.textContent = node.summary[locale];
      renderPodButtons(node, null);
    } else {
      inspectorTitle.textContent = locale === 'fr' ? 'Cluster Talos v1.14 · K8s v1.37' : 'Talos v1.14 · K8s v1.37 Cluster';
      inspectorMeta.textContent = locale === 'fr'
        ? '3× control-plane · Quorum etcd 3/3 · 13× CNPG HA'
        : '3× control-plane · 3/3 etcd quorum · 13× CNPG HA';
      inspectorDesc.textContent = locale === 'fr'
        ? 'Faites glisser pour orbiter en 3D, puis cliquez sur node1, node2 ou node3 pour entrer dans les pods.'
        : 'Drag to orbit in 3D, then click node1, node2, or node3 to fly inside live pods.';
      inspectorPods.innerHTML = '';
      for (const n of CLUSTER_NODES) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'pod-chip is-node-chip';
        b.dataset.focusNode = n.id;
        b.innerHTML = `<span class="chip-dot" style="background:${palette.nodeAccent[n.id]}"></span><span>${n.name}</span><small>${n.gpu ? n.gpu : n.cpu}</small>`;
        b.addEventListener('click', () => enterNode(n.id));
        inspectorPods.appendChild(b);
      }
    }
  }

  function renderPodButtons(node: ClusterNode, activePodId: string | null) {
    if (!inspectorPods) return;
    inspectorPods.innerHTML = '';
    for (const p of node.pods) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pod-chip';
      b.dataset.focusPod = p.id;
      if (p.id === activePodId) b.setAttribute('aria-pressed', 'true');
      const color = palette.categoryColors[p.category];
      b.innerHTML = `<span class="chip-dot" style="background:${color}"></span><span>${p.name}</span><small>${p.tag}</small>`;
      b.addEventListener('click', () => focusPod(node.id, p.id));
      inspectorPods.appendChild(b);
    }
  }

  function resetClusterView() {
    selectedNodeId = null;
    selectedPodId = null;
    desiredTarget = { x: 0, y: 0.05, z: 0 };
    targetZoom = 5.1;
    targetPitch = 0.28;
    syncUI();
    announce(locale === 'fr' ? 'Vue globale du cluster 3D restaurée' : '3D cluster overview restored');
  }

  function enterNode(nodeId: ClusterNode['id']) {
    const node = CLUSTER_NODES.find(n => n.id === nodeId);
    if (!node) return;
    selectedNodeId = nodeId;
    selectedPodId = null;
    desiredTarget = { x: node.pos[0], y: node.pos[1], z: node.pos[2] };
    targetZoom = 1.95;
    targetPitch = 0.24;
    syncUI();
    announce(
      locale === 'fr'
        ? `Entrée dans ${node.name} (${node.cpu}, ${node.pods.length} pods affichés)`
        : `Entered ${node.name} (${node.cpu}, showing ${node.pods.length} pods)`,
    );
  }

  function focusPod(nodeId: ClusterNode['id'], podId: string) {
    const node = CLUSTER_NODES.find(n => n.id === nodeId);
    const pod = node?.pods.find(p => p.id === podId);
    if (!node || !pod) return;
    selectedNodeId = nodeId;
    selectedPodId = podId;
    desiredTarget = { x: node.pos[0], y: node.pos[1], z: node.pos[2] };
    targetZoom = 1.62;
    syncUI();
    announce(
      locale === 'fr'
        ? `Pod ${pod.name} sélectionné dans ${node.name}`
        : `Selected pod ${pod.name} inside ${node.name}`,
    );
  }

  // Watch site theme changes in real time
  function refreshTheme() {
    palette = isDarkMode() ? DARK_PALETTE : LIGHT_PALETTE;
    syncUI();
  }
  const themeObserver = new MutationObserver(() => refreshTheme());
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', refreshTheme);

  // Controls wiring
  for (const btn of nodeButtons) {
    btn.addEventListener('click', () => {
      const target = btn.dataset.focusNode;
      if (!target || target === 'cluster') resetClusterView();
      else enterNode(target as ClusterNode['id']);
    });
  }

  backButton?.addEventListener('click', () => {
    if (selectedPodId && selectedNodeId) {
      enterNode(selectedNodeId);
    } else {
      resetClusterView();
    }
  });

  root.querySelector<HTMLButtonElement>('[data-zoom-in]')?.addEventListener('click', () => {
    targetZoom = clamp(targetZoom - 0.55, 1.35, 7.2);
  });

  root.querySelector<HTMLButtonElement>('[data-zoom-out]')?.addEventListener('click', () => {
    targetZoom = clamp(targetZoom + 0.55, 1.35, 7.2);
  });

  root.querySelector<HTMLButtonElement>('[data-reset-cam]')?.addEventListener('click', () => {
    targetYaw = 0.52;
    resetClusterView();
  });

  gitopsToggle?.addEventListener('click', () => {
    gitopsBoost = !gitopsBoost;
    gitopsToggle.setAttribute('aria-pressed', gitopsBoost ? 'true' : 'false');
    announce(
      gitopsBoost
        ? (locale === 'fr' ? 'Flux de paquets GitOps accéléré' : 'GitOps traffic pulse boosted')
        : (locale === 'fr' ? 'Flux de paquets normal' : 'Normal traffic pulse'),
    );
  });

  fsButton?.addEventListener('click', () => {
    if (isFullscreenActive()) {
      void exitFullscreen();
    } else {
      void enterFullscreen();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (isOverlayFullscreen) {
      void exitFullscreen();
    } else if (selectedPodId && selectedNodeId) {
      enterNode(selectedNodeId);
    } else if (selectedNodeId) {
      resetClusterView();
    }
  });

  // Projection helpers
  let currentHits: ProjectedHit[] = [];

  function project(p: Vec3): { x: number; y: number; scale: number; depth: number; visible: boolean } {
    const dx = p.x - camTarget.x;
    const dy = p.y - camTarget.y;
    const dz = p.z - camTarget.z;

    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const rx = dx * cosY - dz * sinY;
    const rz1 = dx * sinY + dz * cosY;

    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);
    const ry = dy * cosP - rz1 * sinP;
    const rz = dy * sinP + rz1 * cosP;

    const depth = zoom + rz;
    if (depth < 0.28) return { x: 0, y: 0, scale: 0, depth, visible: false };

    const fov = Math.min(width, height) * 0.96;
    const scale = fov / depth;
    return {
      x: width * 0.5 + rx * scale,
      y: height * 0.48 - ry * scale,
      scale,
      depth,
      visible: true,
    };
  }

  function findHitAt(mx: number, my: number): ProjectedHit | null {
    let best: ProjectedHit | null = null;
    for (const hit of currentHits) {
      const dist = Math.hypot(mx - hit.x, my - hit.y);
      if (dist <= hit.r && (!best || hit.depth < best.depth)) {
        best = hit;
      }
    }
    return best;
  }

  // Pointer interactions on canvas
  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    dragMoved = false;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = 'grabbing';
  });

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    pointerX = e.clientX - rect.left;
    pointerY = e.clientY - rect.top;

    if (dragging) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.hypot(dx, dy) > 3) dragMoved = true;
      targetYaw -= dx * 0.0085;
      targetPitch = clamp(targetPitch + dy * 0.0065, -0.95, 1.05);
      lastX = e.clientX;
      lastY = e.clientY;
    } else {
      hoveredHit = findHitAt(pointerX, pointerY);
      canvas.style.cursor = hoveredHit ? 'pointer' : 'grab';
    }
  });

  canvas.addEventListener('pointerup', (e) => {
    if (!dragging) return;
    dragging = false;
    canvas.releasePointerCapture(e.pointerId);
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    if (!dragMoved) {
      const hit = findHitAt(mx, my);
      if (hit?.type === 'pod') {
        focusPod(hit.nodeId, hit.id);
      } else if (hit?.type === 'node') {
        enterNode(hit.nodeId);
      }
    }
    hoveredHit = findHitAt(mx, my);
    canvas.style.cursor = hoveredHit ? 'pointer' : 'grab';
  });

  canvas.addEventListener('pointerleave', () => {
    pointerX = -9999;
    pointerY = -9999;
    hoveredHit = null;
  });

  canvas.addEventListener('wheel', (e) => {
    if (!isFullscreenActive() && !e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    targetZoom = clamp(targetZoom + Math.sign(e.deltaY) * 0.35, 1.35, 7.2);
  }, { passive: false });

  function resize() {
    const rect = canvas!.getBoundingClientRect();
    width = Math.max(240, Math.round(rect.width));
    height = Math.max(260, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas!.width = Math.round(width * dpr);
    canvas!.height = Math.round(height * dpr);
  }

  const ro = new ResizeObserver(() => resize());
  ro.observe(canvas);
  resize();

  const io = new IntersectionObserver((entries) => {
    isVisible = entries[0]?.isIntersecting ?? true;
  }, { threshold: 0.02 });
  io.observe(root);

  function drawLine3D(a: Vec3, b: Vec3, stroke: string, lineWidth = 1, dashed = false) {
    const pa = project(a);
    const pb = project(b);
    if (!pa.visible || !pb.visible) return;
    ctx!.save();
    ctx!.strokeStyle = stroke;
    ctx!.lineWidth = lineWidth;
    if (dashed) ctx!.setLineDash([4, 5]);
    ctx!.beginPath();
    ctx!.moveTo(pa.x, pa.y);
    ctx!.lineTo(pb.x, pb.y);
    ctx!.stroke();
    ctx!.restore();
  }

  function drawRing3D(center: Vec3, radius: number, stroke: string, segments = 48) {
    ctx!.save();
    ctx!.strokeStyle = stroke;
    ctx!.lineWidth = 1;
    ctx!.beginPath();
    let started = false;
    for (let i = 0; i <= segments; i++) {
      const a = (i / segments) * Math.PI * 2;
      const p = project({
        x: center.x + Math.cos(a) * radius,
        y: center.y,
        z: center.z + Math.sin(a) * radius,
      });
      if (!p.visible) continue;
      if (!started) {
        ctx!.moveTo(p.x, p.y);
        started = true;
      } else {
        ctx!.lineTo(p.x, p.y);
      }
    }
    ctx!.stroke();
    ctx!.restore();
  }

  function drawOctahedron(center: Vec3, radius: number, rotY: number, stroke: string, fill: string, lineWidth = 1.35) {
    const c = Math.cos(rotY);
    const s = Math.sin(rotY);
    const projVerts = OCTA_VERTS.map(v => {
      const vx = (v.x * c - v.z * s) * radius;
      const vz = (v.x * s + v.z * c) * radius;
      return project({ x: center.x + vx, y: center.y + v.y * radius, z: center.z + vz });
    });

    const pCenter = project(center);
    if (pCenter.visible) {
      const glowR = Math.max(14, radius * pCenter.scale * 1.42);
      const grad = ctx!.createRadialGradient(pCenter.x, pCenter.y, 1, pCenter.x, pCenter.y, glowR);
      grad.addColorStop(0, fill);
      grad.addColorStop(1, 'transparent');
      ctx!.fillStyle = grad;
      ctx!.beginPath();
      ctx!.arc(pCenter.x, pCenter.y, glowR, 0, Math.PI * 2);
      ctx!.fill();
    }

    ctx!.save();
    ctx!.strokeStyle = stroke;
    ctx!.lineWidth = lineWidth;
    ctx!.beginPath();
    for (const [i, j] of OCTA_EDGES) {
      const a = projVerts[i];
      const b = projVerts[j];
      if (!a.visible || !b.visible) continue;
      ctx!.moveTo(a.x, a.y);
      ctx!.lineTo(b.x, b.y);
    }
    ctx!.stroke();
    ctx!.restore();
  }

  let time = 0;
  let lastFrame = performance.now();

  function frame(now: number) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;

    if (isVisible || isFullscreenActive()) {
      if (!reducedMotion) {
        time += dt;
        if (!dragging) {
          targetYaw += dt * (selectedNodeId ? 0.08 : 0.14);
        }
      }

      const ease = reducedMotion ? 1 : clamp(dt * 6.5, 0.04, 0.25);
      yaw = lerp(yaw, targetYaw, ease);
      pitch = lerp(pitch, targetPitch, ease);
      zoom = lerp(zoom, targetZoom, ease);
      camTarget.x = lerp(camTarget.x, desiredTarget.x, ease);
      camTarget.y = lerp(camTarget.y, desiredTarget.y, ease);
      camTarget.z = lerp(camTarget.z, desiredTarget.z, ease);

      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, width, height);

      // Subtle atmospheric depth glow matching active theme
      const bgGrad = ctx!.createRadialGradient(
        width * 0.5,
        height * 0.46,
        14,
        width * 0.5,
        height * 0.48,
        Math.max(width, height) * 0.58,
      );
      bgGrad.addColorStop(0, selectedNodeId ? palette.glowCenterActive : palette.glowCenter);
      bgGrad.addColorStop(0.55, palette.glowMid);
      bgGrad.addColorStop(1, 'transparent');
      ctx!.fillStyle = bgGrad;
      ctx!.fillRect(0, 0, width, height);

      // 1. Orbital reference rings
      drawRing3D({ x: 0, y: -0.25, z: 0 }, 2.12, palette.ringMain, 64);
      drawRing3D(gitopsApex, 0.65, palette.ringGitops, 36);
      drawRing3D(dataCore, 0.82, palette.ringData, 36);

      // 2. Volumetric 3D particle nebula cloud
      ctx!.font = '600 10px "JetBrains Mono", monospace';
      ctx!.textAlign = 'center';
      ctx!.textBaseline = 'middle';
      for (const pt of particles) {
        const driftY = Math.sin(time * 0.7 + pt.phase) * 0.05;
        const p = project({ x: pt.x, y: pt.y + driftY, z: pt.z });
        if (!p.visible) continue;
        const fog = clamp(1 - (p.depth - 1.2) / 7.5, 0.1, 1);
        const alpha = pt.alpha * fog * (selectedNodeId ? 0.5 : 1);
        ctx!.fillStyle =
          pt.tint === 'mint' ? palette.particleMint(alpha) :
          pt.tint === 'cyan' ? palette.particleCyan(alpha) :
          pt.tint === 'cobalt' ? palette.particleCobalt(alpha) :
          palette.particleNeutral(alpha);
        if (pt.char && p.depth < 5.5) {
          ctx!.fillText(pt.char, p.x, p.y);
        } else {
          ctx!.beginPath();
          ctx!.arc(p.x, p.y, Math.max(0.75, pt.size * clamp(3.6 / p.depth, 0.5, 1.8)), 0, Math.PI * 2);
          ctx!.fill();
        }
      }

      // 3. HA etcd triangle + GitOps & CNPG/NFS connections
      const linkAlpha = selectedNodeId ? 0.16 : 0.46;
      for (let i = 0; i < 3; i++) {
        drawLine3D(nodeVecs[i], nodeVecs[(i + 1) % 3], palette.linkEtcd(linkAlpha), 1.45);
        drawLine3D(gitopsApex, nodeVecs[i], palette.linkGitops(gitopsBoost ? 0.68 : linkAlpha * 0.82), 1.1, true);
        drawLine3D(nodeVecs[i], dataCore, palette.linkData(linkAlpha * 0.65), 1, true);
      }

      // GitOps Apex & Data Core beacons
      const pApex = project(gitopsApex);
      if (pApex.visible && !selectedNodeId) {
        ctx!.fillStyle = palette.apexDot;
        ctx!.beginPath();
        ctx!.arc(pApex.x, pApex.y, 4.5, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.font = '700 10.5px "JetBrains Mono", monospace';
        ctx!.fillStyle = palette.apexLabel;
        ctx!.fillText('FORGEJO → CI → FLUX', pApex.x, pApex.y - 14);
      }

      const pCore = project(dataCore);
      if (pCore.visible && !selectedNodeId) {
        ctx!.fillStyle = palette.coreDot;
        ctx!.beginPath();
        ctx!.arc(pCore.x, pCore.y, 4, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.font = '600 10px "JetBrains Mono", monospace';
        ctx!.fillStyle = palette.coreLabel;
        ctx!.fillText('13× CNPG HA · SYNOLOGY NFS', pCore.x, pCore.y + 15);
      }

      // 4. Live animated traffic packets
      const speedMult = gitopsBoost ? 2.4 : 1;
      for (const pkt of packets) {
        if (!reducedMotion) {
          pkt.t = (pkt.t + dt * pkt.speed * speedMult) % 1;
        }
        const pos = {
          x: lerp(pkt.from.x, pkt.to.x, pkt.t),
          y: lerp(pkt.from.y, pkt.to.y, pkt.t) + Math.sin(pkt.t * Math.PI) * 0.12,
          z: lerp(pkt.from.z, pkt.to.z, pkt.t),
        };
        const pp = project(pos);
        if (!pp.visible) continue;
        ctx!.fillStyle =
          pkt.kind === 'gitops' ? palette.packetGitops :
          pkt.kind === 'etcd' ? palette.packetEtcd :
          palette.packetData;
        ctx!.beginPath();
        ctx!.arc(pp.x, pp.y, gitopsBoost ? 3.3 : 2.5, 0, Math.PI * 2);
        ctx!.fill();
      }

      // 5. Render 3D Nodes & Inside-Node Pod Constellations
      const hits: ProjectedHit[] = [];
      const sortedNodes = [...CLUSTER_NODES]
        .map(node => ({ node, p: project({ x: node.pos[0], y: node.pos[1], z: node.pos[2] }) }))
        .sort((a, b) => b.p.depth - a.p.depth);

      for (const { node, p } of sortedNodes) {
        if (!p.visible) continue;
        const center = { x: node.pos[0], y: node.pos[1], z: node.pos[2] };
        const isSelected = selectedNodeId === node.id;
        const isDimmed = selectedNodeId !== null && !isSelected;
        const isHovered = hoveredHit?.type === 'node' && hoveredHit.id === node.id;
        const accent = palette.nodeAccent[node.id];

        const shellRadius = isSelected ? 0.88 : (node.gpu ? 0.44 : 0.37);
        const strokeColor = isSelected
          ? palette.nodeSelectedStroke
          : isHovered
            ? palette.nodeHoverStroke
            : isDimmed
              ? palette.nodeDimmedStroke
              : accent;
        const glowFill = isSelected
          ? palette.nodeSelectedFill
          : isDimmed
            ? palette.nodeDimmedFill
            : `${accent}${palette.dark ? '42' : '26'}`;

        drawOctahedron(
          center,
          shellRadius,
          time * 0.38 + node.pos[0],
          strokeColor,
          glowFill,
          isSelected ? 1.2 : (isHovered ? 2.2 : 1.55),
        );

        if (!isSelected) {
          ctx!.fillStyle = isDimmed ? palette.nodeDimmedStroke : accent;
          ctx!.beginPath();
          ctx!.arc(p.x, p.y, isHovered ? 7.5 : 5.5, 0, Math.PI * 2);
          ctx!.fill();

          if (isHovered) {
            ctx!.strokeStyle = accent;
            ctx!.lineWidth = 1.5;
            ctx!.beginPath();
            ctx!.arc(p.x, p.y, 26, 0, Math.PI * 2);
            ctx!.stroke();
          }

          if (!isDimmed) {
            const label = `${node.name} · ${node.gpu ? node.gpu : node.cpu}`;
            ctx!.font = '700 11.5px "JetBrains Mono", monospace';
            const tw = ctx!.measureText(label).width;
            const bx = p.x - tw / 2 - 8;
            const by = p.y + 22;
            ctx!.fillStyle = palette.badgeBg;
            ctx!.strokeStyle = isHovered ? palette.badgeHoverBorder : palette.badgeBorder;
            ctx!.lineWidth = 1.1;
            ctx!.beginPath();
            ctx!.roundRect(bx, by, tw + 16, 22, 7);
            ctx!.fill();
            ctx!.stroke();
            ctx!.fillStyle = palette.badgeText;
            ctx!.fillText(label, p.x, by + 11.5);
          }

          hits.push({
            type: 'node',
            id: node.id,
            nodeId: node.id,
            x: p.x,
            y: p.y,
            r: Math.max(30, shellRadius * p.scale * 0.95),
            depth: p.depth,
          });
        } else {
          // INSIDE NODE VIEW: Orbital Cilium mesh + clickable 3D Pods
          drawRing3D(center, 0.56, palette.podRing, 48);
          const podOffsets = getPodLocalPositions(node.pods.length, 0.56, time);
          const podEntries = node.pods.map((pod, idx) => {
            const world = {
              x: center.x + podOffsets[idx].x,
              y: center.y + podOffsets[idx].y,
              z: center.z + podOffsets[idx].z,
            };
            return { pod, world, proj: project(world) };
          }).sort((a, b) => b.proj.depth - a.proj.depth);

          for (const entry of podEntries) {
            const active = selectedPodId === entry.pod.id;
            drawLine3D(center, entry.world, active ? palette.podLinkActive : palette.podLink, active ? 1.8 : 1.05);
          }

          ctx!.fillStyle = palette.kernelDot;
          ctx!.beginPath();
          ctx!.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
          ctx!.fill();
          ctx!.font = '700 9.5px "JetBrains Mono", monospace';
          ctx!.fillStyle = palette.kernelText;
          ctx!.fillText(`${node.name.toUpperCase()} · TALOS KERNEL`, p.x, p.y + 13);

          for (const { pod, proj } of podEntries) {
            if (!proj.visible) continue;
            const color = palette.categoryColors[pod.category];
            const isPodActive = selectedPodId === pod.id;
            const isPodHovered = hoveredHit?.type === 'pod' && hoveredHit.id === pod.id;
            const podR = isPodActive ? 11 : (isPodHovered ? 9.5 : 7.5);

            const g = ctx!.createRadialGradient(proj.x, proj.y, 1, proj.x, proj.y, podR * 3);
            g.addColorStop(0, isPodActive ? `${palette.podCoreActive}${palette.dark ? '99' : '44'}` : `${color}${palette.dark ? '55' : '33'}`);
            g.addColorStop(1, 'transparent');
            ctx!.fillStyle = g;
            ctx!.beginPath();
            ctx!.arc(proj.x, proj.y, podR * 3, 0, Math.PI * 2);
            ctx!.fill();

            ctx!.fillStyle = isPodActive ? palette.podCoreActive : color;
            ctx!.beginPath();
            ctx!.arc(proj.x, proj.y, podR, 0, Math.PI * 2);
            ctx!.fill();
            ctx!.strokeStyle = isPodActive || isPodHovered ? palette.podBorderActive : palette.podBorderIdle;
            ctx!.lineWidth = isPodActive ? 2 : 1.3;
            ctx!.stroke();

            ctx!.font = '700 10.5px "JetBrains Mono", monospace';
            const tw = ctx!.measureText(pod.name).width;
            const bx = proj.x - tw / 2 - 7;
            const by = proj.y - podR - 24;
            ctx!.fillStyle = isPodActive ? palette.badgeActiveBg : palette.badgeBg;
            ctx!.strokeStyle = isPodActive ? palette.badgeActiveBorder : (isPodHovered ? palette.badgeHoverBorder : palette.badgeBorder);
            ctx!.lineWidth = 1.1;
            ctx!.beginPath();
            ctx!.roundRect(bx, by, tw + 14, 19, 6);
            ctx!.fill();
            ctx!.stroke();
            ctx!.fillStyle = isPodActive ? palette.badgeActiveText : palette.badgeText;
            ctx!.fillText(pod.name, proj.x, by + 10);

            hits.push({
              type: 'pod',
              id: pod.id,
              nodeId: node.id,
              x: proj.x,
              y: proj.y,
              r: Math.max(24, podR + 14),
              depth: proj.depth,
            });
          }
        }
      }

      currentHits = hits;
    }

    requestAnimationFrame(frame);
  }

  syncUI();
  requestAnimationFrame(frame);
}

for (const el of document.querySelectorAll<HTMLElement>('[data-cluster-3d]')) {
  mountCluster3D(el);
}
