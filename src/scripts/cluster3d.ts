import { CLUSTER_FLOOR_Y, CLUSTER_NODES, type ClusterNode } from '../data/cluster3d';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Projected {
  x: number;
  y: number;
  scale: number;
  depth: number;
  visible: boolean;
}

type DrawItem =
  | {
      kind: 'poly';
      pts: { x: number; y: number }[];
      depth: number;
      fill: string;
      stroke: string;
      lineWidth: number;
    }
  | {
      kind: 'line';
      a: { x: number; y: number };
      b: { x: number; y: number };
      depth: number;
      stroke: string;
      lineWidth: number;
      dashed?: boolean;
    }
  | {
      kind: 'cable';
      a: { x: number; y: number };
      b: { x: number; y: number };
      depth: number;
      outer: string;
      inner: string;
      width: number;
    }
  | {
      kind: 'dot';
      x: number;
      y: number;
      r: number;
      depth: number;
      fill: string;
      stroke?: string;
    };

interface CableDef {
  id: string;
  nodeId?: ClusterNode['id'];
  p0: Vec3;
  p1: Vec3;
  p2: Vec3;
  p3: Vec3;
  style: 'white' | 'braided' | 'black' | 'fiber';
}

interface TrafficPacket {
  cableId: string;
  t: number;
  speed: number;
  direction: 1 | -1;
  accent: boolean;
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

interface ShadeRamp {
  lit: [number, number, number];
  mid: [number, number, number];
  dark: [number, number, number];
  edge: string;
}

interface ThemePalette {
  paper: string;
  ink: string;
  inkSoft: string;
  line: string;
  lineMuted: string;
  floorLine: string;
  accent: string;
  ledGreen: string;
  ledGreenDim: string;
  shadowColor: string;
  towerBlack: ShadeRamp;
  towerDim: ShadeRamp;
  silverSteel: ShadeRamp;
  ventDark: ShadeRamp;
  switchMetal: ShadeRamp;
  whitePlastic: ShadeRamp;
  gpuBody: ShadeRamp;
  accentRamp: ShadeRamp;
  podIdle: ShadeRamp;
  podActive: ShadeRamp;
  cableOutline: string;
  cableWhite: string;
  cableBraided: string;
  cableBlack: string;
  cableFiber: string;
  packetAccent: string;
  packetMuted: string;
}

const LIGHT_PALETTE: ThemePalette = {
  paper: '#f3f0ea',
  ink: '#1a1815',
  inkSoft: '#57524b',
  line: 'rgba(26, 24, 21, 0.30)',
  lineMuted: 'rgba(26, 24, 21, 0.14)',
  floorLine: 'rgba(26, 24, 21, 0.085)',
  accent: '#9e3819',
  ledGreen: '#2f8a52',
  ledGreenDim: '#5fa478',
  shadowColor: 'rgba(26, 24, 21, 0.15)',
  towerBlack: {
    lit: [80, 76, 70],
    mid: [48, 45, 41],
    dark: [26, 24, 21],
    edge: 'rgba(18, 16, 14, 0.85)',
  },
  towerDim: {
    lit: [232, 227, 219],
    mid: [215, 209, 199],
    dark: [197, 191, 181],
    edge: 'rgba(26, 24, 21, 0.22)',
  },
  silverSteel: {
    lit: [224, 222, 216],
    mid: [188, 185, 178],
    dark: [148, 144, 138],
    edge: 'rgba(26, 24, 21, 0.56)',
  },
  ventDark: {
    lit: [46, 43, 40],
    mid: [28, 26, 24],
    dark: [16, 15, 13],
    edge: 'rgba(12, 11, 10, 0.72)',
  },
  switchMetal: {
    lit: [66, 62, 57],
    mid: [38, 36, 33],
    dark: [20, 19, 17],
    edge: 'rgba(14, 13, 12, 0.9)',
  },
  whitePlastic: {
    lit: [252, 250, 246],
    mid: [233, 228, 220],
    dark: [204, 198, 188],
    edge: 'rgba(26, 24, 21, 0.45)',
  },
  gpuBody: {
    lit: [110, 105, 98],
    mid: [72, 68, 62],
    dark: [40, 38, 34],
    edge: 'rgba(26, 24, 21, 0.72)',
  },
  accentRamp: {
    lit: [216, 102, 64],
    mid: [158, 56, 25],
    dark: [108, 36, 15],
    edge: 'rgba(84, 26, 10, 0.78)',
  },
  podIdle: {
    lit: [248, 245, 239],
    mid: [222, 215, 203],
    dark: [184, 175, 161],
    edge: 'rgba(26, 24, 21, 0.72)',
  },
  podActive: {
    lit: [222, 108, 69],
    mid: [158, 56, 25],
    dark: [110, 36, 14],
    edge: 'rgba(84, 26, 10, 0.88)',
  },
  cableOutline: 'rgba(26, 24, 21, 0.65)',
  cableWhite: '#e6e1d7',
  cableBraided: '#a8a298',
  cableBlack: '#3a3631',
  cableFiber: '#4a9866',
  packetAccent: '#9e3819',
  packetMuted: '#4c4740',
};

const DARK_PALETTE: ThemePalette = {
  paper: '#141311',
  ink: '#efebe3',
  inkSoft: '#aba499',
  line: 'rgba(239, 235, 227, 0.28)',
  lineMuted: 'rgba(239, 235, 227, 0.13)',
  floorLine: 'rgba(239, 235, 227, 0.08)',
  accent: '#e08360',
  ledGreen: '#63c485',
  ledGreenDim: '#3f8a5a',
  shadowColor: 'rgba(0, 0, 0, 0.52)',
  towerBlack: {
    lit: [88, 83, 76],
    mid: [56, 52, 47],
    dark: [33, 31, 27],
    edge: 'rgba(239, 235, 227, 0.38)',
  },
  towerDim: {
    lit: [42, 39, 35],
    mid: [31, 29, 26],
    dark: [23, 21, 19],
    edge: 'rgba(239, 235, 227, 0.14)',
  },
  silverSteel: {
    lit: [186, 182, 174],
    mid: [144, 140, 133],
    dark: [104, 100, 95],
    edge: 'rgba(239, 235, 227, 0.44)',
  },
  ventDark: {
    lit: [44, 41, 37],
    mid: [27, 25, 22],
    dark: [16, 15, 13],
    edge: 'rgba(239, 235, 227, 0.22)',
  },
  switchMetal: {
    lit: [78, 74, 68],
    mid: [48, 45, 41],
    dark: [26, 24, 21],
    edge: 'rgba(239, 235, 227, 0.46)',
  },
  whitePlastic: {
    lit: [222, 217, 208],
    mid: [184, 179, 170],
    dark: [142, 137, 130],
    edge: 'rgba(239, 235, 227, 0.46)',
  },
  gpuBody: {
    lit: [122, 116, 108],
    mid: [82, 77, 71],
    dark: [48, 45, 41],
    edge: 'rgba(239, 235, 227, 0.48)',
  },
  accentRamp: {
    lit: [244, 164, 130],
    mid: [212, 106, 68],
    dark: [136, 56, 30],
    edge: 'rgba(255, 215, 195, 0.72)',
  },
  podIdle: {
    lit: [94, 88, 80],
    mid: [62, 58, 52],
    dark: [36, 33, 30],
    edge: 'rgba(239, 235, 227, 0.54)',
  },
  podActive: {
    lit: [246, 168, 134],
    mid: [214, 108, 70],
    dark: [138, 58, 32],
    edge: 'rgba(255, 224, 208, 0.85)',
  },
  cableOutline: 'rgba(10, 9, 8, 0.85)',
  cableWhite: '#dad5cb',
  cableBraided: '#9a948a',
  cableBlack: '#5a554e',
  cableFiber: '#63c485',
  packetAccent: '#e08360',
  packetMuted: '#aba499',
};

function isDarkMode(): boolean {
  const explicit = document.documentElement.dataset.theme;
  if (explicit === 'dark') return true;
  if (explicit === 'light') return false;
  return matchMedia('(prefers-color-scheme: dark)').matches;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function mixRgb(a: [number, number, number], b: [number, number, number], t: number): string {
  const r = Math.round(lerp(a[0], b[0], t));
  const g = Math.round(lerp(a[1], b[1], t));
  const bl = Math.round(lerp(a[2], b[2], t));
  return `rgb(${r},${g},${bl})`;
}

function shadeFromRamp(ramp: ShadeRamp, lightFactor: number): string {
  const f = clamp(lightFactor, 0, 1);
  if (f >= 0.5) return mixRgb(ramp.mid, ramp.lit, (f - 0.5) * 2);
  return mixRgb(ramp.dark, ramp.mid, f * 2);
}

function normalize(v: Vec3): Vec3 {
  const l = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / l, y: v.y / l, z: v.z / l };
}

function dot(a: Vec3, b: Vec3): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

function sub(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

function rotateY(v: Vec3, angle: number): Vec3 {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return { x: v.x * c - v.z * s, y: v.y, z: v.x * s + v.z * c };
}

function evalCubic(p0: Vec3, p1: Vec3, p2: Vec3, p3: Vec3, t: number): Vec3 {
  const inv = 1 - t;
  const inv2 = inv * inv;
  const t2 = t * t;
  return {
    x: inv2 * inv * p0.x + 3 * inv2 * t * p1.x + 3 * inv * t2 * p2.x + t2 * t * p3.x,
    y: inv2 * inv * p0.y + 3 * inv2 * t * p1.y + 3 * inv * t2 * p2.y + t2 * t * p3.y,
    z: inv2 * inv * p0.z + 3 * inv2 * t * p1.z + 3 * inv * t2 * p2.z + t2 * t * p3.z,
  };
}

// Studio directional light favoring the upper-left 3/4 view
const KEY_LIGHT = normalize({ x: -0.48, y: 0.82, z: 0.56 });
const RIM_LIGHT = normalize({ x: 0.68, y: 0.24, z: -0.58 });

// Right-handed unit cube vertices centered at origin
const BOX_VERTS: Vec3[] = [
  { x: -0.5, y: -0.5, z: -0.5 }, // 0
  { x: 0.5, y: -0.5, z: -0.5 },  // 1
  { x: 0.5, y: 0.5, z: -0.5 },   // 2
  { x: -0.5, y: 0.5, z: -0.5 },  // 3
  { x: -0.5, y: -0.5, z: 0.5 },  // 4
  { x: 0.5, y: -0.5, z: 0.5 },   // 5
  { x: 0.5, y: 0.5, z: 0.5 },    // 6
  { x: -0.5, y: 0.5, z: 0.5 },   // 7
];

// Outward-facing CCW quads
const BOX_FACES: [number, number, number, number][] = [
  [4, 5, 6, 7], // +Z rear (facing initial camera)
  [1, 0, 3, 2], // -Z front
  [5, 1, 2, 6], // +X right
  [0, 4, 7, 3], // -X left
  [7, 6, 2, 3], // +Y top
  [0, 1, 5, 4], // -Y bottom
];

const BOX_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
];

// Octahedron for clickable Kubernetes pod modules inside an open PC tower
const OCTA_VERTS: Vec3[] = [
  { x: 0, y: 1, z: 0 },
  { x: 1, y: 0, z: 0 },
  { x: 0, y: 0, z: 1 },
  { x: -1, y: 0, z: 0 },
  { x: 0, y: 0, z: -1 },
  { x: 0, y: -1, z: 0 },
];

const OCTA_FACES: [number, number, number][] = [
  [0, 2, 1], [0, 3, 2], [0, 4, 3], [0, 1, 4],
  [5, 1, 2], [5, 2, 3], [5, 3, 4], [5, 4, 1],
];

// Default framing matching the iconic 3/4 view of the 3 differently sized PCs + Netgear GS308
const DEFAULT_YAW = -0.34;
const DEFAULT_PITCH = 0.35;
const DEFAULT_ZOOM = 3.92;
const DEFAULT_TARGET: Vec3 = { x: -0.02, y: 0.04, z: 0.14 };

// Physical Netgear GS308 switch perched on top of node3 (wide right tower)
const SWITCH_POS: Vec3 = { x: 0.78, y: CLUSTER_FLOOR_Y + 1.46 + 0.055, z: 0.34 };
const SWITCH_SIZE: Vec3 = { x: 0.62, y: 0.11, z: 0.30 };
const SWITCH_ROT = -0.15;

// White ISP router box & white fiber ONT resting on the floor in front of the towers
const ROUTER_POS: Vec3 = { x: 0.38, y: CLUSTER_FLOOR_Y + 0.048, z: 1.14 };
const ROUTER_SIZE: Vec3 = { x: 0.58, y: 0.095, z: 0.50 };
const ROUTER_ROT = 0.24;

const ONT_POS: Vec3 = { x: -0.22, y: CLUSTER_FLOOR_Y + 0.036, z: 1.20 };
const ONT_SIZE: Vec3 = { x: 0.26, y: 0.072, z: 0.24 };
const ONT_ROT = -0.20;

function getPodPositionsInsideTower(node: ClusterNode, time: number, reducedMotion: boolean): Vec3[] {
  const [w, h, d] = node.chassis.size;
  const count = node.pods.length;
  const cols = 2;
  const rows = Math.ceil(count / cols);
  const yTop = h * 0.39;
  const yBot = node.gpu ? -h * 0.04 : -h * 0.24;
  const positions: Vec3[] = [];

  for (let i = 0; i < count; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const tRow = rows > 1 ? row / (rows - 1) : 0.5;
    const bob = reducedMotion ? 0 : Math.sin(time * 1.15 + i * 1.1) * 0.015;
    const isSingleLast = i === count - 1 && count % 2 === 1;
    const zSpan = d * 0.29;
    const zOff = isSingleLast ? -zSpan * 0.35 : (col === 0 ? -zSpan : zSpan);
    const xOff = isSingleLast ? 0 : (col === 0 ? -w * 0.14 : w * 0.14);
    positions.push({
      x: xOff,
      y: lerp(yTop, yBot, tRow) + (col === 1 ? -0.045 : 0.02) + bob,
      z: zOff,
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

  // Selection state
  let selectedNodeId: ClusterNode['id'] | null = null;
  let selectedPodId: string | null = null;
  let hoveredHit: ProjectedHit | null = null;
  let isOverlayFullscreen = false;

  // Camera + throw inertia
  let yaw = DEFAULT_YAW;
  let pitch = DEFAULT_PITCH;
  let targetYaw = DEFAULT_YAW;
  let targetPitch = DEFAULT_PITCH;
  let velYaw = 0;
  let velPitch = 0;
  let zoom = DEFAULT_ZOOM;
  let targetZoom = DEFAULT_ZOOM;
  let camTarget: Vec3 = { ...DEFAULT_TARGET };
  let desiredTarget: Vec3 = { ...DEFAULT_TARGET };
  let parallaxYaw = 0;
  let parallaxPitch = 0;
  let userHasOrbited = false;

  // Per-node spring-physics side-panel slide on hover
  const nodeSlide: Record<ClusterNode['id'], number> = { node1: 0, node2: 0, node3: 0 };
  const nodeSlideVel: Record<ClusterNode['id'], number> = { node1: 0, node2: 0, node3: 0 };

  // Pointer state
  let dragging = false;
  let dragMoved = false;
  let lastX = 0;
  let lastY = 0;
  let pointerX = -9999;
  let pointerY = -9999;
  let isVisible = true;
  let width = 680;
  let height = 480;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  // Compute physical NIC port positions on the rear (+Z) face of each PC tower
  function switchPortWorld(portIndex: number): Vec3 {
    const u = -0.22 + (portIndex / 7) * 0.44;
    const local: Vec3 = { x: u, y: -0.01, z: SWITCH_SIZE.z * 0.5 + 0.006 };
    const r = rotateY(local, SWITCH_ROT);
    return { x: SWITCH_POS.x + r.x, y: SWITCH_POS.y + r.y, z: SWITCH_POS.z + r.z };
  }

  function towerNicWorld(node: ClusterNode): Vec3 {
    const [w, h, d] = node.chassis.size;
    const [fx, fz] = node.chassis.floorPos;
    const rearZ = fz + d * 0.5 + 0.01;
    if (node.chassis.form === 'compact-oem') {
      // Bottom-right vertical I/O shield on the compact OEM tower
      return { x: fx + w * 0.24, y: CLUSTER_FLOOR_Y + h * 0.26, z: rearZ };
    }
    if (node.chassis.form === 'mid-louver') {
      // Upper-left vertical I/O shield on the tall middle ATX tower
      return { x: fx - w * 0.22, y: CLUSTER_FLOOR_Y + h * 0.60, z: rearZ };
    }
    // Upper-left vertical I/O shield on the wide right GPU tower
    return { x: fx - w * 0.26, y: CLUSTER_FLOOR_Y + h * 0.64, z: rearZ };
  }

  const nodeById = Object.fromEntries(CLUSTER_NODES.map(n => [n.id, n])) as Record<ClusterNode['id'], ClusterNode>;
  const nodeByForm = Object.fromEntries(CLUSTER_NODES.map(n => [n.chassis.form, n])) as Record<
    ClusterNode['chassis']['form'],
    ClusterNode
  >;
  const nicById = Object.fromEntries(CLUSTER_NODES.map(n => [n.id, towerNicWorld(n)])) as Record<
    ClusterNode['id'],
    Vec3
  >;

  const compactNode = nodeByForm['compact-oem'];
  const midNode = nodeByForm['mid-louver'];
  const gpuNode = nodeByForm['wide-gpu'];

  // Physical Ethernet cables curving from the Netgear GS308 ports to each PC & floor ONT/router
  const pSwitchUplink = switchPortWorld(0);
  const pSwitchLeft = switchPortWorld(2);
  const pSwitchMid = switchPortWorld(4);
  const pSwitchRight = switchPortWorld(6);

  const nicLeft = nicById[compactNode.id];
  const nicMid = nicById[midNode.id];
  const nicRight = nicById[gpuNode.id];

  const routerUplink: Vec3 = { x: ROUTER_POS.x + 0.06, y: ROUTER_POS.y + 0.01, z: ROUTER_POS.z - 0.24 };
  const routerOntPort: Vec3 = { x: ROUTER_POS.x - 0.24, y: ROUTER_POS.y, z: ROUTER_POS.z + 0.04 };
  const ontLanPort: Vec3 = { x: ONT_POS.x + 0.12, y: ONT_POS.y, z: ONT_POS.z - 0.02 };

  const cables: CableDef[] = [
    {
      id: `c-${midNode.id}`,
      nodeId: midNode.id,
      p0: pSwitchMid,
      p1: { x: pSwitchMid.x - 0.22, y: pSwitchMid.y - 0.24, z: pSwitchMid.z + 0.34 },
      p2: { x: nicMid.x + 0.22, y: nicMid.y - 0.22, z: nicMid.z + 0.30 },
      p3: nicMid,
      style: 'white',
    },
    {
      id: `c-${compactNode.id}`,
      nodeId: compactNode.id,
      p0: pSwitchLeft,
      p1: { x: pSwitchLeft.x - 0.55, y: pSwitchLeft.y - 0.52, z: pSwitchLeft.z + 0.52 },
      p2: { x: nicLeft.x + 0.38, y: nicLeft.y - 0.14, z: nicLeft.z + 0.36 },
      p3: nicLeft,
      style: 'braided',
    },
    {
      id: `c-${gpuNode.id}`,
      nodeId: gpuNode.id,
      p0: pSwitchRight,
      p1: { x: pSwitchRight.x - 0.02, y: pSwitchRight.y - 0.22, z: pSwitchRight.z + 0.28 },
      p2: { x: nicRight.x + 0.12, y: nicRight.y - 0.16, z: nicRight.z + 0.24 },
      p3: nicRight,
      style: 'black',
    },
    {
      id: 'c-uplink',
      p0: pSwitchUplink,
      p1: { x: pSwitchUplink.x - 0.08, y: pSwitchUplink.y - 0.45, z: pSwitchUplink.z + 0.46 },
      p2: { x: routerUplink.x + 0.08, y: CLUSTER_FLOOR_Y + 0.24, z: routerUplink.z - 0.04 },
      p3: routerUplink,
      style: 'white',
    },
    {
      id: 'c-ont',
      p0: ontLanPort,
      p1: { x: lerp(ontLanPort.x, routerOntPort.x, 0.35), y: CLUSTER_FLOOR_Y + 0.07, z: ontLanPort.z + 0.14 },
      p2: { x: lerp(ontLanPort.x, routerOntPort.x, 0.7), y: CLUSTER_FLOOR_Y + 0.06, z: routerOntPort.z + 0.14 },
      p3: routerOntPort,
      style: 'fiber',
    },
  ];

  const cableById = Object.fromEntries(cables.map(c => [c.id, c])) as Record<string, CableDef>;

  const packets: TrafficPacket[] = [
    { cableId: 'c-node1', t: 0.12, speed: 0.32, direction: 1, accent: true },
    { cableId: 'c-node1', t: 0.64, speed: 0.24, direction: -1, accent: false },
    { cableId: 'c-node2', t: 0.28, speed: 0.28, direction: 1, accent: false },
    { cableId: 'c-node2', t: 0.78, speed: 0.22, direction: -1, accent: true },
    { cableId: 'c-node3', t: 0.18, speed: 0.34, direction: 1, accent: true },
    { cableId: 'c-node3', t: 0.56, speed: 0.26, direction: -1, accent: false },
    { cableId: 'c-uplink', t: 0.4, speed: 0.24, direction: -1, accent: false },
  ];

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
    if (fsButton) fsButton.setAttribute('aria-pressed', active ? 'true' : 'false');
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
        // Fallback to fixed viewport overlay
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
        // Already exited
      }
    }
    isOverlayFullscreen = false;
    syncFullscreenUI();
    announce(locale === 'fr' ? 'Mode plein écran quitté' : 'Exited fullscreen mode');
  }

  document.addEventListener('fullscreenchange', () => {
    syncFullscreenUI();
  });

  function syncUI() {
    const node = selectedNodeId ? nodeById[selectedNodeId] ?? null : null;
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
      backButton.textContent = pod ? `← ${node!.name}` : '← Cluster';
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
      inspectorMeta.textContent = `${pod.namespace} · ${node.name} · ${pod.tag}`;
      inspectorDesc.textContent = pod.detail[locale];
      renderPodButtons(node, pod.id);
    } else if (node) {
      inspectorTitle.textContent = `${node.name} · ${node.cpu}`;
      inspectorMeta.textContent = `${node.chassis.label[locale]} · ${node.ram}${node.gpu ? ` · ${node.gpu}` : ''}`;
      inspectorDesc.textContent = node.summary[locale];
      renderPodButtons(node, null);
    } else {
      inspectorTitle.textContent = locale === 'fr' ? 'Homelab Talos v1.14 · 3 tours PC' : 'Talos v1.14 homelab · 3 PC towers';
      inspectorMeta.textContent = locale === 'fr'
        ? '3× control-plane · Netgear GS308 · Quorum etcd 3/3'
        : '3× control-plane · Netgear GS308 · 3/3 etcd quorum';
      inspectorDesc.textContent = locale === 'fr'
        ? 'Les trois tours réelles reliées au switch Gigabit. Cliquez un boîtier pour ouvrir le châssis et inspecter ses pods.'
        : 'The three real PC towers wired to the Gigabit switch. Click a chassis to open it and inspect its running pods.';
      inspectorPods.innerHTML = '';
      for (const n of CLUSTER_NODES) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'pod-chip is-node-chip';
        b.dataset.focusNode = n.id;
        b.innerHTML = `<span class="pod-name">${n.name}</span><small>${n.gpu ? n.gpu : n.cpu}</small>`;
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
      b.className = 'pod-chip is-pod-item';
      b.dataset.focusPod = p.id;
      if (p.id === activePodId) b.setAttribute('aria-pressed', 'true');
      b.innerHTML = `<span class="pod-name">${p.name}</span><small>${p.tag}</small>`;
      b.addEventListener('click', () => focusPod(node.id, p.id));
      inspectorPods.appendChild(b);
    }
  }

  function resetClusterView() {
    selectedNodeId = null;
    selectedPodId = null;
    desiredTarget = { ...DEFAULT_TARGET };
    targetZoom = DEFAULT_ZOOM;
    targetYaw = DEFAULT_YAW;
    targetPitch = DEFAULT_PITCH;
    userHasOrbited = false;
    syncUI();
    announce(locale === 'fr' ? 'Vue globale du homelab 3D restaurée' : '3D homelab overview restored');
  }

  function enterNode(nodeId: ClusterNode['id']) {
    const node = nodeById[nodeId];
    if (!node) return;
    selectedNodeId = nodeId;
    selectedPodId = null;
    desiredTarget = { x: node.pos[0], y: node.pos[1] + 0.02, z: node.pos[2] };
    targetZoom = node.chassis.form === 'compact-oem' ? 2.15 : 2.52;
    targetPitch = 0.22;
    targetYaw = node.id === 'node3' ? 0.56 : -0.58;
    syncUI();
    announce(
      locale === 'fr'
        ? `Ouverture de ${node.name} (${node.cpu}, ${node.pods.length} pods affichés)`
        : `Opened ${node.name} (${node.cpu}, showing ${node.pods.length} pods)`,
    );
  }

  function focusPod(nodeId: ClusterNode['id'], podId: string) {
    const node = nodeById[nodeId];
    const pod = node?.pods.find(p => p.id === podId);
    if (!node || !pod) return;
    selectedNodeId = nodeId;
    selectedPodId = podId;
    desiredTarget = { x: node.pos[0], y: node.pos[1] + 0.02, z: node.pos[2] };
    targetZoom = node.chassis.form === 'compact-oem' ? 1.92 : 2.22;
    syncUI();
    announce(
      locale === 'fr'
        ? `Pod ${pod.name} sélectionné dans ${node.name}`
        : `Selected pod ${pod.name} inside ${node.name}`,
    );
  }

  function refreshTheme() {
    palette = isDarkMode() ? DARK_PALETTE : LIGHT_PALETTE;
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
    if (selectedPodId && selectedNodeId) enterNode(selectedNodeId);
    else resetClusterView();
  });

  root.querySelector<HTMLButtonElement>('[data-zoom-in]')?.addEventListener('click', () => {
    targetZoom = clamp(targetZoom - 0.45, 1.55, 6.8);
  });

  root.querySelector<HTMLButtonElement>('[data-zoom-out]')?.addEventListener('click', () => {
    targetZoom = clamp(targetZoom + 0.45, 1.55, 6.8);
  });

  root.querySelector<HTMLButtonElement>('[data-reset-cam]')?.addEventListener('click', () => {
    velYaw = 0;
    velPitch = 0;
    resetClusterView();
  });

  fsButton?.addEventListener('click', () => {
    if (isFullscreenActive()) void exitFullscreen();
    else void enterFullscreen();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (isOverlayFullscreen) void exitFullscreen();
    else if (selectedPodId && selectedNodeId) enterNode(selectedNodeId);
    else if (selectedNodeId) resetClusterView();
  });

  // Projection (true right-handed camera at (0,0,+zoom) looking toward -Z)
  let currentHits: ProjectedHit[] = [];

  function cameraSpace(p: Vec3): Vec3 {
    const dx = p.x - camTarget.x;
    const dy = p.y - camTarget.y;
    const dz = p.z - camTarget.z;

    const effYaw = yaw + parallaxYaw;
    const effPitch = pitch + parallaxPitch;

    const cosY = Math.cos(effYaw);
    const sinY = Math.sin(effYaw);
    const rx = dx * cosY - dz * sinY;
    const rz1 = dx * sinY + dz * cosY;

    const cosP = Math.cos(effPitch);
    const sinP = Math.sin(effPitch);
    const ry = dy * cosP - rz1 * sinP;
    const rz = dy * sinP + rz1 * cosP;

    return { x: rx, y: ry, z: rz };
  }

  function project(p: Vec3): Projected {
    const c = cameraSpace(p);
    const depth = zoom - c.z;
    if (depth < 0.35) return { x: 0, y: 0, scale: 0, depth, visible: false };
    const fov = Math.min(width * 0.90, height * 1.16);
    const scale = fov / depth;
    return {
      x: width * 0.5 + c.x * scale,
      y: height * 0.50 - c.y * scale,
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

  // Pointer interactions with throw inertia
  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    dragMoved = false;
    velYaw = 0;
    velPitch = 0;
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
      if (Math.hypot(dx, dy) > 3) {
        dragMoved = true;
        userHasOrbited = true;
      }
      const dYaw = dx * 0.0085;
      const dPitch = dy * 0.0065;
      targetYaw += dYaw;
      targetPitch = clamp(targetPitch + dPitch, -0.35, 1.15);
      velYaw = lerp(velYaw, dYaw * 15, 0.45);
      velPitch = lerp(velPitch, dPitch * 11, 0.45);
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
      velYaw = 0;
      velPitch = 0;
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

  canvas.addEventListener('dblclick', () => {
    velYaw = 0;
    velPitch = 0;
    resetClusterView();
  });

  canvas.addEventListener('wheel', (e) => {
    if (!isFullscreenActive() && !e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    targetZoom = clamp(targetZoom + Math.sign(e.deltaY) * 0.35, 1.55, 6.8);
  }, { passive: false });

  function resize() {
    const rect = canvas!.getBoundingClientRect();
    width = Math.max(240, Math.round(rect.width));
    height = Math.max(240, Math.round(rect.height));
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

  // ---------- 3D Geometry Builders (Unified Painter's Queue) ----------

  function computeFaceShade(w0: Vec3, w1: Vec3, w2: Vec3): number {
    const e1 = sub(w1, w0);
    const e2 = sub(w2, w0);
    const n = normalize(cross(e1, e2));
    const key = Math.max(0, dot(n, KEY_LIGHT));
    const rim = Math.max(0, dot(n, RIM_LIGHT));
    return clamp(0.18 + key * 0.72 + rim * 0.16, 0, 1);
  }

  function pushQuad(
    queue: DrawItem[],
    verts: [Vec3, Vec3, Vec3, Vec3],
    fill: string,
    stroke: string,
    lineWidth = 0.85,
    depthBias = 0,
    doubleSided = false,
  ): boolean {
    const p0 = project(verts[0]);
    const p1 = project(verts[1]);
    const p2 = project(verts[2]);
    const p3 = project(verts[3]);
    if (!p0.visible || !p1.visible || !p2.visible || !p3.visible) return false;

    const area = (p1.x - p0.x) * (p2.y - p0.y) - (p1.y - p0.y) * (p2.x - p0.x);
    if (!doubleSided && area >= 0) return false;

    queue.push({
      kind: 'poly',
      pts: [p0, p1, p2, p3],
      depth: (p0.depth + p1.depth + p2.depth + p3.depth) * 0.25 + depthBias,
      fill,
      stroke,
      lineWidth,
    });
    return true;
  }

  function pushBox(
    queue: DrawItem[],
    center: Vec3,
    sx: number,
    sy: number,
    sz: number,
    rotY: number,
    ramp: ShadeRamp,
    lineWidth = 0.9,
    depthBias = 0,
  ) {
    const worldVerts = BOX_VERTS.map(v => {
      const r = rotateY({ x: v.x * sx, y: v.y * sy, z: v.z * sz }, rotY);
      return { x: center.x + r.x, y: center.y + r.y, z: center.z + r.z };
    });
    const projVerts = worldVerts.map(v => project(v));

    for (const [i0, i1, i2, i3] of BOX_FACES) {
      const p0 = projVerts[i0];
      const p1 = projVerts[i1];
      const p2 = projVerts[i2];
      const p3 = projVerts[i3];
      if (!p0.visible || !p1.visible || !p2.visible || !p3.visible) continue;

      const area = (p1.x - p0.x) * (p2.y - p0.y) - (p1.y - p0.y) * (p2.x - p0.x);
      if (area >= 0) continue;

      const shade = computeFaceShade(worldVerts[i0], worldVerts[i1], worldVerts[i2]);
      queue.push({
        kind: 'poly',
        pts: [p0, p1, p2, p3],
        depth: (p0.depth + p1.depth + p2.depth + p3.depth) * 0.25 + depthBias,
        fill: shadeFromRamp(ramp, shade),
        stroke: ramp.edge,
        lineWidth,
      });
    }
  }

  // Trapezoidal prism (for the middle tall tower's sculpted chamfered top hood!)
  function pushBevelHood(
    queue: DrawItem[],
    baseCenter: Vec3,
    bw: number,
    bd: number,
    tw: number,
    td: number,
    h: number,
    ramp: ShadeRamp,
    lineWidth = 0.9,
  ) {
    const bx = bw * 0.5;
    const bz = bd * 0.5;
    const tx = tw * 0.5;
    const tz = td * 0.5;
    const y0 = baseCenter.y;
    const y1 = baseCenter.y + h;

    const verts: Vec3[] = [
      { x: baseCenter.x - bx, y: y0, z: baseCenter.z - bz }, // 0
      { x: baseCenter.x + bx, y: y0, z: baseCenter.z - bz }, // 1
      { x: baseCenter.x + tx, y: y1, z: baseCenter.z - tz }, // 2
      { x: baseCenter.x - tx, y: y1, z: baseCenter.z - tz }, // 3
      { x: baseCenter.x - bx, y: y0, z: baseCenter.z + bz }, // 4
      { x: baseCenter.x + bx, y: y0, z: baseCenter.z + bz }, // 5
      { x: baseCenter.x + tx, y: y1, z: baseCenter.z + tz }, // 6
      { x: baseCenter.x - tx, y: y1, z: baseCenter.z + tz }, // 7
    ];

    for (const [i0, i1, i2, i3] of BOX_FACES) {
      if (i0 === 0 && i1 === 1 && i2 === 5) continue; // skip hidden bottom
      const shade = computeFaceShade(verts[i0], verts[i1], verts[i2]);
      pushQuad(queue, [verts[i0], verts[i1], verts[i2], verts[i3]], shadeFromRamp(ramp, shade), ramp.edge, lineWidth);
    }
  }

  function pushOcta(
    queue: DrawItem[],
    center: Vec3,
    radius: number,
    rotY: number,
    ramp: ShadeRamp,
    lineWidth = 0.9,
  ) {
    const worldVerts = OCTA_VERTS.map(v => {
      const r = rotateY({ x: v.x * radius, y: v.y * radius, z: v.z * radius }, rotY);
      return { x: center.x + r.x, y: center.y + r.y, z: center.z + r.z };
    });
    const projVerts = worldVerts.map(v => project(v));

    for (const [i0, i1, i2] of OCTA_FACES) {
      const p0 = projVerts[i0];
      const p1 = projVerts[i1];
      const p2 = projVerts[i2];
      if (!p0.visible || !p1.visible || !p2.visible) continue;

      const area = (p1.x - p0.x) * (p2.y - p0.y) - (p1.y - p0.y) * (p2.x - p0.x);
      if (area >= 0) continue;

      const shade = computeFaceShade(worldVerts[i0], worldVerts[i1], worldVerts[i2]);
      queue.push({
        kind: 'poly',
        pts: [p0, p1, p2],
        depth: (p0.depth + p1.depth + p2.depth) / 3,
        fill: shadeFromRamp(ramp, shade),
        stroke: ramp.edge,
        lineWidth,
      });
    }
  }

  function pushLine3D(queue: DrawItem[], a: Vec3, b: Vec3, stroke: string, lineWidth = 1, depthBias = 0, dashed = false) {
    const pa = project(a);
    const pb = project(b);
    if (!pa.visible || !pb.visible) return;
    queue.push({
      kind: 'line',
      a: pa,
      b: pb,
      depth: (pa.depth + pb.depth) * 0.5 + depthBias,
      stroke,
      lineWidth,
      dashed,
    });
  }

  function pushDot3D(queue: DrawItem[], p: Vec3, r: number, fill: string, depthBias = -0.02, stroke?: string) {
    const pp = project(p);
    if (!pp.visible) return;
    queue.push({
      kind: 'dot',
      x: pp.x,
      y: pp.y,
      r,
      depth: pp.depth + depthBias,
      fill,
      stroke,
    });
  }

  // Helper to check if a local axis-aligned face of a tower faces the camera (for crisp surface details)
  function isSurfaceFacingCamera(center: Vec3, uVec: Vec3, vVec: Vec3): boolean {
    const p0 = project(center);
    const p1 = project({ x: center.x + uVec.x, y: center.y + uVec.y, z: center.z + uVec.z });
    const p2 = project({ x: center.x + vVec.x, y: center.y + vVec.y, z: center.z + vVec.z });
    if (!p0.visible || !p1.visible || !p2.visible) return false;
    const area = (p1.x - p0.x) * (p2.y - p0.y) - (p1.y - p0.y) * (p2.x - p0.x);
    return area < 0;
  }

  // Draw a recessed surface rectangle flush on a plane defined by (origin, uDir, vDir)
  function pushSurfaceRect(
    queue: DrawItem[],
    origin: Vec3,
    uDir: Vec3,
    vDir: Vec3,
    u0: number,
    v0: number,
    u1: number,
    v1: number,
    fill: string,
    stroke: string,
    lineWidth = 0.75,
    depthBias = -0.014,
  ) {
    const pt = (u: number, v: number): Vec3 => ({
      x: origin.x + uDir.x * u + vDir.x * v,
      y: origin.y + uDir.y * u + vDir.y * v,
      z: origin.z + uDir.z * u + vDir.z * v,
    });
    pushQuad(queue, [pt(u0, v0), pt(u1, v0), pt(u1, v1), pt(u0, v1)], fill, stroke, lineWidth, depthBias);
  }

  // Draw a circular PC exhaust fan grille flush on the rear (+Z) face
  function pushRearFanGrille(queue: DrawItem[], cx: number, cy: number, z: number, radius: number, stroke: string, hubFill: string) {
    const segs = 14;
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      pushLine3D(
        queue,
        { x: cx + Math.cos(a0) * radius, y: cy + Math.sin(a0) * radius, z },
        { x: cx + Math.cos(a1) * radius, y: cy + Math.sin(a1) * radius, z },
        stroke,
        0.9,
        -0.018,
      );
      if (i % 2 === 0) {
        pushLine3D(
          queue,
          { x: cx + Math.cos(a0) * radius * 0.56, y: cy + Math.sin(a0) * radius * 0.56, z },
          { x: cx + Math.cos(a1) * radius * 0.56, y: cy + Math.sin(a1) * radius * 0.56, z },
          stroke,
          0.65,
          -0.018,
        );
      }
    }
    // Crossbars
    pushLine3D(queue, { x: cx - radius, y: cy, z }, { x: cx + radius, y: cy, z }, stroke, 0.7, -0.018);
    pushLine3D(queue, { x: cx, y: cy - radius, z }, { x: cx, y: cy + radius, z }, stroke, 0.7, -0.018);
    pushDot3D(queue, { x: cx, y: cy, z }, 3.2, hubFill, -0.02, stroke);
  }

  // Draw a real PC tower matching the user's 3 differently sized computers
  function buildRealTower(
    queue: DrawItem[],
    node: ClusterNode,
    slideAmt: number,
    isHovered: boolean,
    isDimmed: boolean,
    time: number,
  ) {
    const [w, h, d] = node.chassis.size;
    const [fx, fz] = node.chassis.floorPos;
    const footH = 0.03;
    const bodyBaseY = CLUSTER_FLOOR_Y + footH;
    const bodyH = node.chassis.form === 'mid-louver' ? h - footH - 0.16 : h - footH;
    const bodyCenterY = bodyBaseY + bodyH * 0.5;
    const bodyCenter: Vec3 = { x: fx, y: bodyCenterY, z: fz };
    const chassisRamp = isDimmed ? palette.towerDim : palette.towerBlack;
    const ventRamp = isDimmed ? palette.towerDim : palette.ventDark;
    const edgeW = isDimmed ? 0.5 : (isHovered ? 1.15 : 0.9);

    // 4 rubber feet resting on FLOOR_Y
    if (!isDimmed) {
      const fOx = w * 0.38;
      const fOz = d * 0.38;
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          pushBox(
            queue,
            { x: fx + sx * fOx, y: CLUSTER_FLOOR_Y + footH * 0.5, z: fz + sz * fOz },
            0.08,
            footH,
            0.09,
            0,
            ventRamp,
            0.6,
          );
        }
      }
    }

    // Main tower chassis
    pushBox(queue, bodyCenter, w, bodyH, d, 0, chassisRamp, edgeW);

    // Hover physical CAD cutaway: slide outer side panel slightly ajar & reveal interior silhouette
    if (!isDimmed && slideAmt > 0.02) {
      const sideSign = node.id === 'node3' ? 1 : -1;
      const panelX = fx + sideSign * (w * 0.5 + 0.02 + slideAmt * 0.18);
      pushBox(
        queue,
        { x: panelX, y: bodyCenterY, z: fz },
        0.024,
        bodyH * 0.90,
        d * 0.90,
        0,
        isHovered ? palette.towerBlack : chassisRamp,
        1.0,
        -0.01,
      );
      // Highlight accent rail along the opened side cavity
      const railX = fx + sideSign * (w * 0.5 + 0.006);
      pushLine3D(
        queue,
        { x: railX, y: bodyBaseY + 0.08, z: fz - d * 0.42 },
        { x: railX, y: bodyBaseY + bodyH - 0.08, z: fz - d * 0.42 },
        palette.accent,
        1.6,
        -0.02,
      );
      // Peek of internal GTX 1080 on node3 when hovered
      if (node.gpu) {
        pushBox(
          queue,
          { x: fx + sideSign * (w * 0.34 + slideAmt * 0.06), y: bodyCenterY - bodyH * 0.08, z: fz + 0.06 },
          0.16,
          0.11,
          0.62,
          0,
          palette.accentRamp,
          0.85,
          -0.015,
        );
      }
    }

    // Sculpted chamfered top shroud with angled vent louvers on middle tall tower (node1)
    if (node.chassis.form === 'mid-louver') {
      const hoodBaseY = bodyBaseY + bodyH;
      pushBevelHood(
        queue,
        { x: fx, y: hoodBaseY, z: fz },
        w * 0.99,
        d * 0.98,
        w * 0.74,
        d * 0.88,
        0.16,
        chassisRamp,
        edgeW,
      );
      // Iconic ribbed louver vent slats along the visible sloped top edges (from IMG_6096)
      if (!isDimmed) {
        const showLeftSlope = isSurfaceFacingCamera(
          { x: fx - w * 0.43, y: hoodBaseY + 0.08, z: fz },
          { x: 0, y: 0, z: 1 },
          { x: 0.12, y: 0.16, z: 0 },
        );
        const showRightSlope = isSurfaceFacingCamera(
          { x: fx + w * 0.43, y: hoodBaseY + 0.08, z: fz },
          { x: 0, y: 0, z: -1 },
          { x: -0.12, y: 0.16, z: 0 },
        );
        for (let lv = 0; lv < 7; lv++) {
          const zLv = fz - d * 0.34 + (lv / 6) * d * 0.66;
          if (showLeftSlope) {
            pushLine3D(
              queue,
              { x: fx - w * 0.47, y: hoodBaseY + 0.03, z: zLv },
              { x: fx - w * 0.38, y: hoodBaseY + 0.145, z: zLv },
              isHovered ? palette.accent : palette.line,
              1.1,
              -0.018,
            );
          }
          if (showRightSlope) {
            pushLine3D(
              queue,
              { x: fx + w * 0.47, y: hoodBaseY + 0.03, z: zLv },
              { x: fx + w * 0.38, y: hoodBaseY + 0.145, z: zLv },
              isHovered ? palette.accent : palette.line,
              1.1,
              -0.018,
            );
          }
        }
      }
    }

    // Recessed top exhaust grille on wide right ATX tower (node3)
    if (node.chassis.form === 'wide-gpu' && !isDimmed) {
      const topY = bodyBaseY + bodyH + 0.004;
      const topOrigin: Vec3 = { x: fx, y: topY, z: fz };
      if (isSurfaceFacingCamera(topOrigin, { x: 1, y: 0, z: 0 }, { x: 0, y: 0, z: -1 })) {
        pushSurfaceRect(
          queue,
          topOrigin,
          { x: 1, y: 0, z: 0 },
          { x: 0, y: 0, z: -1 },
          -w * 0.30,
          -d * 0.10,
          w * 0.24,
          d * 0.34,
          shadeFromRamp(palette.ventDark, 0.4),
          palette.line,
          0.7,
          -0.012,
        );
      }
    }

    if (isDimmed) return;

    // ---------- REAR PANEL DETAILS (+Z face) ----------
    const rearZ = fz + d * 0.5 + 0.006;
    const rearOrigin: Vec3 = { x: fx, y: bodyCenterY, z: rearZ };
    const uRear: Vec3 = { x: 1, y: 0, z: 0 };
    const vRear: Vec3 = { x: 0, y: 1, z: 0 };

    if (isSurfaceFacingCamera(rearOrigin, uRear, vRear)) {
      if (node.chassis.form === 'compact-oem') {
        // Signature unpainted galvanized silver steel rear plate (IMG_6096 & IMG_6097 left PC!)
        pushSurfaceRect(
          queue,
          rearOrigin,
          uRear,
          vRear,
          -w * 0.44,
          -bodyH * 0.47,
          w * 0.44,
          bodyH * 0.47,
          shadeFromRamp(palette.silverSteel, 0.68),
          palette.silverSteel.edge,
          0.85,
          -0.010,
        );
        // Top-mounted PSU bay + exhaust honeycomb + AC inlet + green PSU LED
        pushSurfaceRect(
          queue,
          rearOrigin,
          uRear,
          vRear,
          -w * 0.40,
          bodyH * 0.18,
          w * 0.40,
          bodyH * 0.43,
          shadeFromRamp(palette.silverSteel, 0.52),
          palette.silverSteel.edge,
          0.7,
          -0.014,
        );
        // PSU dark vent grille (top-right)
        pushSurfaceRect(
          queue,
          rearOrigin,
          uRear,
          vRear,
          -w * 0.06,
          bodyH * 0.22,
          w * 0.34,
          bodyH * 0.40,
          shadeFromRamp(palette.ventDark, 0.35),
          palette.line,
          0.6,
          -0.016,
        );
        // PSU AC socket (top-left) + tiny green LED
        pushSurfaceRect(
          queue,
          rearOrigin,
          uRear,
          vRear,
          -w * 0.34,
          bodyH * 0.28,
          -w * 0.16,
          bodyH * 0.38,
          shadeFromRamp(palette.ventDark, 0.2),
          palette.line,
          0.6,
          -0.016,
        );
        pushDot3D(queue, { x: fx - w * 0.32, y: bodyCenterY + bodyH * 0.22, z: rearZ + 0.002 }, 2.1, palette.ledGreen, -0.02);

        // 4 horizontal silver PCI expansion slots (middle band)
        for (let s = 0; s < 4; s++) {
          const sy = bodyCenterY + bodyH * (0.10 - s * 0.065);
          pushLine3D(
            queue,
            { x: fx - w * 0.34, y: sy, z: rearZ + 0.002 },
            { x: fx + w * 0.22, y: sy, z: rearZ + 0.002 },
            palette.silverSteel.edge,
            1.0,
            -0.016,
          );
        }

        // Bottom-left 80mm circular fan grille
        pushRearFanGrille(
          queue,
          fx - w * 0.14,
          bodyCenterY - bodyH * 0.30,
          rearZ + 0.002,
          w * 0.21,
          palette.silverSteel.edge,
          shadeFromRamp(palette.ventDark, 0.3),
        );

        // Bottom-right vertical I/O shield + RJ45 NIC jack
        pushSurfaceRect(
          queue,
          rearOrigin,
          uRear,
          vRear,
          w * 0.16,
          -bodyH * 0.42,
          w * 0.36,
          -bodyH * 0.10,
          shadeFromRamp(palette.silverSteel, 0.88),
          palette.silverSteel.edge,
          0.7,
          -0.015,
        );
        pushDot3D(queue, nicById[node.id], 2.3, isHovered ? palette.accent : palette.ledGreen, -0.022);
      } else {
        // ATX rear layout for tall middle tower (node2) and wide right GPU tower (node3)
        // Upper-left silver motherboard I/O shield
        pushSurfaceRect(
          queue,
          rearOrigin,
          uRear,
          vRear,
          -w * 0.38,
          bodyH * 0.06,
          -w * 0.14,
          bodyH * 0.40,
          shadeFromRamp(palette.silverSteel, 0.72),
          palette.silverSteel.edge,
          0.75,
          -0.014,
        );

        // Upper-right 120mm exhaust fan grille (prominent square grille on node3, circular on node1)
        const fanCx = fx + w * 0.14;
        const fanCy = bodyCenterY + bodyH * 0.24;
        const fanR = w * 0.22;
        if (node.chassis.form === 'wide-gpu') {
          pushSurfaceRect(
            queue,
            rearOrigin,
            uRear,
            vRear,
            -w * 0.06,
            bodyH * 0.08,
            w * 0.38,
            bodyH * 0.40,
            shadeFromRamp(palette.ventDark, 0.35),
            palette.line,
            0.75,
            -0.014,
          );
        }
        pushRearFanGrille(
          queue,
          fanCx,
          fanCy,
          rearZ + 0.002,
          fanR,
          palette.line,
          shadeFromRamp(palette.ventDark, 0.2),
        );

        // 7 horizontal PCI expansion slots
        for (let s = 0; s < 7; s++) {
          const sy = bodyCenterY - bodyH * (0.02 + s * 0.042);
          const isGpuSlot = Boolean(node.gpu) && (s === 0 || s === 1);
          pushLine3D(
            queue,
            { x: fx - w * 0.36, y: sy, z: rearZ + 0.002 },
            { x: fx + w * 0.14, y: sy, z: rearZ + 0.002 },
            isGpuSlot ? (isHovered ? palette.accent : palette.silverSteel.edge) : palette.line,
            isGpuSlot ? 2.0 : 0.9,
            -0.016,
          );
        }

        // Bottom-mounted ATX PSU bay + fan grille
        pushSurfaceRect(
          queue,
          rearOrigin,
          uRear,
          vRear,
          -w * 0.36,
          -bodyH * 0.44,
          w * 0.36,
          -bodyH * 0.30,
          shadeFromRamp(palette.ventDark, 0.3),
          palette.line,
          0.75,
          -0.014,
        );
        // Active RJ45 NIC port LED
        pushDot3D(queue, nicById[node.id], 2.4, isHovered ? palette.accent : palette.ledGreen, -0.022);
      }
    }

    // ---------- FRONT BEZEL DETAILS (-Z face, visible when orbiting 180°) ----------
    const frontZ = fz - d * 0.5 - 0.006;
    const frontOrigin: Vec3 = { x: fx, y: bodyCenterY, z: frontZ };
    const uFront: Vec3 = { x: -1, y: 0, z: 0 };
    const vFront: Vec3 = { x: 0, y: 1, z: 0 };

    if (isSurfaceFacingCamera(frontOrigin, uFront, vFront)) {
      // Front intake mesh panel
      pushSurfaceRect(
        queue,
        frontOrigin,
        uFront,
        vFront,
        -w * 0.36,
        -bodyH * 0.40,
        w * 0.36,
        bodyH * 0.24,
        shadeFromRamp(palette.ventDark, 0.35),
        palette.line,
        0.75,
        -0.014,
      );
      // Optical drive / 5.25" bay divider seams near top
      for (let b = 0; b < 2; b++) {
        const by = bodyCenterY + bodyH * (0.30 + b * 0.08);
        pushLine3D(
          queue,
          { x: fx - w * 0.38, y: by, z: frontZ - 0.002 },
          { x: fx + w * 0.38, y: by, z: frontZ - 0.002 },
          palette.line,
          0.85,
          -0.016,
        );
      }
      // Subtle front power LED
      pushDot3D(
        queue,
        { x: fx + w * 0.28, y: bodyCenterY + bodyH * 0.41, z: frontZ - 0.004 },
        2.6,
        isHovered ? palette.accent : palette.ledGreen,
        -0.022,
      );
      // Subtle green front intake edge hint on node3 (matching green edge glow in IMG_6096)
      if (node.chassis.form === 'wide-gpu') {
        const pulse = reducedMotion ? 1 : 0.72 + Math.sin(time * 2.1) * 0.28;
        pushLine3D(
          queue,
          { x: fx + w * 0.40, y: bodyCenterY - bodyH * 0.34, z: frontZ - 0.003 },
          { x: fx + w * 0.40, y: bodyCenterY + bodyH * 0.22, z: frontZ - 0.003 },
          pulse > 0.85 ? palette.ledGreen : palette.ledGreenDim,
          1.7,
          -0.018,
        );
      }
    }
  }

  // Draw the Netgear GS308 8-port Gigabit switch perched on top of node3
  function buildNetgearSwitch(queue: DrawItem[], isDimmed: boolean, time: number) {
    const ramp = isDimmed ? palette.towerDim : palette.switchMetal;
    pushBox(queue, SWITCH_POS, SWITCH_SIZE.x, SWITCH_SIZE.y, SWITCH_SIZE.z, SWITCH_ROT, ramp, isDimmed ? 0.45 : 0.95, -0.025);
    if (isDimmed) return;

    // Only draw the +Z port strip LEDs when the port face is facing the camera
    const portOriginLocal = rotateY({ x: 0, y: 0, z: SWITCH_SIZE.z * 0.5 + 0.006 }, SWITCH_ROT);
    const portOrigin: Vec3 = {
      x: SWITCH_POS.x + portOriginLocal.x,
      y: SWITCH_POS.y + portOriginLocal.y,
      z: SWITCH_POS.z + portOriginLocal.z,
    };
    const uSwitch = rotateY({ x: 1, y: 0, z: 0 }, SWITCH_ROT);
    const vSwitch: Vec3 = { x: 0, y: 1, z: 0 };
    if (!isSurfaceFacingCamera(portOrigin, uSwitch, vSwitch)) return;

    // 8 RJ45 ports + blinking green link LEDs along the +Z front/port strip
    const activePorts = [0, 2, 4, 6, 7];
    for (let p = 0; p < 8; p++) {
      const u = -0.22 + (p / 7) * 0.44;
      const portLocal: Vec3 = { x: u, y: -0.012, z: SWITCH_SIZE.z * 0.5 + 0.008 };
      const rPort = rotateY(portLocal, SWITCH_ROT);
      const worldPort: Vec3 = { x: SWITCH_POS.x + rPort.x, y: SWITCH_POS.y + rPort.y, z: SWITCH_POS.z + rPort.z };

      if (activePorts.includes(p)) {
        const blink = reducedMotion ? true : Math.sin(time * (4.2 + p * 1.7) + p * 2.3) > -0.65;
        pushDot3D(queue, worldPort, 2.3, blink ? palette.ledGreen : palette.ledGreenDim, -0.045);
      } else {
        pushDot3D(queue, worldPort, 1.4, shadeFromRamp(palette.ventDark, 0.2), -0.04);
      }
    }
  }

  // Draw the white flat ISP box & small white fiber ONT on the floor
  function buildFloorNetworkBoxes(queue: DrawItem[], isDimmed: boolean) {
    const ramp = isDimmed ? palette.towerDim : palette.whitePlastic;
    pushBox(queue, ROUTER_POS, ROUTER_SIZE.x, ROUTER_SIZE.y, ROUTER_SIZE.z, ROUTER_ROT, ramp, isDimmed ? 0.45 : 0.8);
    pushBox(queue, ONT_POS, ONT_SIZE.x, ONT_SIZE.y, ONT_SIZE.z, ONT_ROT, ramp, isDimmed ? 0.45 : 0.8);
    if (isDimmed) return;

    // Two tiny status LEDs atop the white fiber ONT
    pushDot3D(queue, { x: ONT_POS.x - 0.04, y: ONT_POS.y + ONT_SIZE.y * 0.5 + 0.006, z: ONT_POS.z - 0.02 }, 2.0, palette.ledGreen, -0.02);
    pushDot3D(queue, { x: ONT_POS.x + 0.02, y: ONT_POS.y + ONT_SIZE.y * 0.5 + 0.006, z: ONT_POS.z - 0.01 }, 1.9, palette.ledGreenDim, -0.02);
  }

  // Depth-sorted 3D curved Ethernet cables (2-pass stroked so white/braided/black cables read cleanly!)
  function pushCables(queue: DrawItem[], isDimmed: boolean, hoveredNodeId: ClusterNode['id'] | null) {
    const steps = 16;
    for (const cable of cables) {
      const highlighted = hoveredNodeId !== null && cable.nodeId === hoveredNodeId;
      const innerColor = highlighted
        ? palette.accent
        : cable.style === 'white'
          ? palette.cableWhite
          : cable.style === 'braided'
            ? palette.cableBraided
            : cable.style === 'fiber'
              ? palette.cableFiber
              : palette.cableBlack;

      const outerColor = isDimmed ? palette.lineMuted : palette.cableOutline;
      const widthPx = highlighted ? 2.4 : (isDimmed ? 1.1 : 1.75);

      let prev = project(cable.p0);
      for (let i = 1; i <= steps; i++) {
        const pt = evalCubic(cable.p0, cable.p1, cable.p2, cable.p3, i / steps);
        const curr = project(pt);
        if (prev.visible && curr.visible) {
          queue.push({
            kind: 'cable',
            a: prev,
            b: curr,
            depth: (prev.depth + curr.depth) * 0.5 - 0.006,
            outer: outerColor,
            inner: isDimmed ? palette.lineMuted : innerColor,
            width: widthPx,
          });
        }
        prev = curr;
      }
    }
  }

  // Open CAD cutaway chassis when inspecting inside a selected PC tower
  function drawCutawayWireframe(queue: DrawItem[], node: ClusterNode) {
    const [w, h, d] = node.chassis.size;
    const [fx, fz] = node.chassis.floorPos;
    const bodyBaseY = CLUSTER_FLOOR_Y + 0.03;
    const bodyH = node.chassis.form === 'mid-louver' ? h - 0.19 : h - 0.03;
    const center: Vec3 = { x: fx, y: bodyBaseY + bodyH * 0.5, z: fz };

    const worldVerts = BOX_VERTS.map(v => ({
      x: center.x + v.x * w,
      y: center.y + v.y * bodyH,
      z: center.z + v.z * d,
    }));
    for (const [a, b] of BOX_EDGES) {
      pushLine3D(queue, worldVerts[a], worldVerts[b], palette.line, 1.05, 0);
    }

    // Include sculpted top hood wireframe for node1
    if (node.chassis.form === 'mid-louver') {
      const y0 = bodyBaseY + bodyH;
      const y1 = y0 + 0.16;
      const bx = w * 0.495;
      const bz = d * 0.49;
      const tx = w * 0.37;
      const tz = d * 0.44;
      const hoodPts: Vec3[] = [
        { x: fx - bx, y: y0, z: fz - bz },
        { x: fx + bx, y: y0, z: fz - bz },
        { x: fx + tx, y: y1, z: fz - tz },
        { x: fx - tx, y: y1, z: fz - tz },
        { x: fx - bx, y: y0, z: fz + bz },
        { x: fx + bx, y: y0, z: fz + bz },
        { x: fx + tx, y: y1, z: fz + tz },
        { x: fx - tx, y: y1, z: fz + tz },
      ];
      for (const [a, b] of BOX_EDGES) {
        pushLine3D(queue, hoodPts[a], hoodPts[b], palette.line, 0.9, 0);
      }
    }

    // Internal PSU silhouette (top for compact OEM node2, bottom for ATX node1 & node3)
    const psuY = node.chassis.form === 'compact-oem'
      ? bodyBaseY + bodyH - 0.13
      : bodyBaseY + 0.12;
    pushBox(
      queue,
      { x: fx, y: psuY, z: fz + d * 0.28 },
      w * 0.72,
      0.19,
      0.38,
      0,
      palette.towerDim,
      0.65,
    );

    // Internal GTX 1080 GPU card inside node3!
    if (node.gpu) {
      const gpuY = bodyBaseY + bodyH * 0.25;
      pushBox(
        queue,
        { x: fx - w * 0.04, y: gpuY, z: fz + 0.08 },
        0.16,
        0.10,
        0.74,
        0,
        palette.gpuBody,
        0.95,
      );
      // Rust accent GPU ridge stripe
      pushLine3D(
        queue,
        { x: fx + 0.05, y: gpuY + 0.02, z: fz - 0.26 },
        { x: fx + 0.05, y: gpuY + 0.02, z: fz + 0.42 },
        palette.accent,
        2.0,
        -0.015,
      );
    }
  }

  // Crisp architectural ground plane + rectangular cast shadows beneath each real box
  function drawArchitecturalFloor() {
    const minX = -2.2;
    const maxX = 2.2;
    const minZ = -1.4;
    const maxZ = 2.0;
    const step = 0.55;

    ctx!.save();
    ctx!.strokeStyle = palette.floorLine;
    ctx!.lineWidth = 0.85;
    ctx!.beginPath();

    for (let x = minX; x <= maxX + 0.01; x += step) {
      const p0 = project({ x, y: CLUSTER_FLOOR_Y, z: minZ });
      const p1 = project({ x, y: CLUSTER_FLOOR_Y, z: maxZ });
      if (p0.visible && p1.visible) {
        ctx!.moveTo(p0.x, p0.y);
        ctx!.lineTo(p1.x, p1.y);
      }
    }
    for (let z = minZ; z <= maxZ + 0.01; z += step) {
      const p0 = project({ x: minX, y: CLUSTER_FLOOR_Y, z });
      const p1 = project({ x: maxX, y: CLUSTER_FLOOR_Y, z });
      if (p0.visible && p1.visible) {
        ctx!.moveTo(p0.x, p0.y);
        ctx!.lineTo(p1.x, p1.y);
      }
    }
    ctx!.stroke();
    ctx!.restore();

    // Rectangular cast shadows on the floor beneath each PC tower + white router/ONT
    const drawFootprintShadow = (cx: number, cz: number, sx: number, sz: number, rotY: number, alpha = 1) => {
      const pad = 0.05;
      const hx = sx * 0.5 + pad;
      const hz = sz * 0.5 + pad;
      const corners = [
        { x: -hx, y: 0, z: -hz },
        { x: hx, y: 0, z: -hz },
        { x: hx, y: 0, z: hz },
        { x: -hx, y: 0, z: hz },
      ].map(v => {
        const r = rotateY(v, rotY);
        return project({ x: cx + r.x + 0.05, y: CLUSTER_FLOOR_Y + 0.002, z: cz + r.z - 0.03 });
      });
      if (corners.some(c => !c.visible)) return;
      ctx!.save();
      ctx!.globalAlpha = alpha;
      ctx!.fillStyle = palette.shadowColor;
      ctx!.beginPath();
      ctx!.moveTo(corners[0].x, corners[0].y);
      for (let i = 1; i < 4; i++) ctx!.lineTo(corners[i].x, corners[i].y);
      ctx!.closePath();
      ctx!.fill();
      ctx!.restore();
    };

    for (const node of CLUSTER_NODES) {
      const isDimmed = selectedNodeId !== null && selectedNodeId !== node.id;
      const [w, , d] = node.chassis.size;
      const [fx, fz] = node.chassis.floorPos;
      drawFootprintShadow(fx, fz, w, d, 0, isDimmed ? 0.35 : 1);
    }
    const floorDim = selectedNodeId !== null ? 0.3 : 0.85;
    drawFootprintShadow(ROUTER_POS.x, ROUTER_POS.z, ROUTER_SIZE.x, ROUTER_SIZE.z, ROUTER_ROT, floorDim);
    drawFootprintShadow(ONT_POS.x, ONT_POS.z, ONT_SIZE.x, ONT_SIZE.z, ONT_ROT, floorDim);
  }

  function flushDrawQueue(queue: DrawItem[]) {
    queue.sort((a, b) => b.depth - a.depth);
    for (const item of queue) {
      if (item.kind === 'poly') {
        ctx!.beginPath();
        ctx!.moveTo(item.pts[0].x, item.pts[0].y);
        for (let i = 1; i < item.pts.length; i++) ctx!.lineTo(item.pts[i].x, item.pts[i].y);
        ctx!.closePath();
        ctx!.fillStyle = item.fill;
        ctx!.fill();
        ctx!.strokeStyle = item.stroke;
        ctx!.lineWidth = item.lineWidth;
        ctx!.lineJoin = 'round';
        ctx!.stroke();
      } else if (item.kind === 'line') {
        ctx!.save();
        ctx!.strokeStyle = item.stroke;
        ctx!.lineWidth = item.lineWidth;
        if (item.dashed) ctx!.setLineDash([3, 4]);
        ctx!.beginPath();
        ctx!.moveTo(item.a.x, item.a.y);
        ctx!.lineTo(item.b.x, item.b.y);
        ctx!.stroke();
        ctx!.restore();
      } else if (item.kind === 'cable') {
        ctx!.save();
        ctx!.lineCap = 'round';
        ctx!.strokeStyle = item.outer;
        ctx!.lineWidth = item.width + 1.4;
        ctx!.beginPath();
        ctx!.moveTo(item.a.x, item.a.y);
        ctx!.lineTo(item.b.x, item.b.y);
        ctx!.stroke();

        ctx!.strokeStyle = item.inner;
        ctx!.lineWidth = item.width;
        ctx!.beginPath();
        ctx!.moveTo(item.a.x, item.a.y);
        ctx!.lineTo(item.b.x, item.b.y);
        ctx!.stroke();
        ctx!.restore();
      } else if (item.kind === 'dot') {
        ctx!.save();
        ctx!.fillStyle = item.fill;
        ctx!.beginPath();
        ctx!.arc(item.x, item.y, item.r, 0, Math.PI * 2);
        ctx!.fill();
        if (item.stroke) {
          ctx!.strokeStyle = item.stroke;
          ctx!.lineWidth = 0.7;
          ctx!.stroke();
        }
        ctx!.restore();
      }
    }
  }

  function drawCleanLabel(text: string, x: number, y: number, color: string, font: string) {
    ctx!.save();
    ctx!.font = font;
    ctx!.textAlign = 'center';
    ctx!.textBaseline = 'middle';
    const w = ctx!.measureText(text).width;
    ctx!.fillStyle = palette.paper;
    ctx!.globalAlpha = 0.88;
    ctx!.fillRect(x - w / 2 - 4, y - 8, w + 8, 16);
    ctx!.globalAlpha = 1;
    ctx!.fillStyle = color;
    ctx!.fillText(text, x, y);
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
          if (Math.abs(velYaw) > 0.002 || Math.abs(velPitch) > 0.002) {
            targetYaw += velYaw * dt;
            targetPitch = clamp(targetPitch + velPitch * dt, -0.35, 1.15);
            const decay = Math.exp(-3.6 * dt);
            velYaw *= decay;
            velPitch *= decay;
          } else if (!userHasOrbited && !selectedNodeId) {
            // Subtle breathing sway keeping the iconic 3/4 view always legible
            targetYaw = DEFAULT_YAW + Math.sin(time * 0.35) * 0.055;
          }
        }
      }

      // Per-node spring physics for hovering side-panel cutaway
      for (const n of CLUSTER_NODES) {
        const want = hoveredHit?.type === 'node' && hoveredHit.id === n.id && !selectedNodeId ? 1 : 0;
        if (reducedMotion) {
          nodeSlide[n.id] = want;
        } else {
          const force = (want - nodeSlide[n.id]) * 150 - nodeSlideVel[n.id] * 15;
          nodeSlideVel[n.id] += force * dt;
          nodeSlide[n.id] = clamp(nodeSlide[n.id] + nodeSlideVel[n.id] * dt, 0, 1.15);
        }
      }

      if (pointerX > -500) {
        const nx = (pointerX / Math.max(1, width) - 0.5) * 2;
        const ny = (pointerY / Math.max(1, height) - 0.5) * 2;
        parallaxYaw = lerp(parallaxYaw, reducedMotion ? 0 : nx * 0.08, 0.08);
        parallaxPitch = lerp(parallaxPitch, reducedMotion ? 0 : ny * 0.05, 0.08);
      } else {
        parallaxYaw = lerp(parallaxYaw, 0, 0.06);
        parallaxPitch = lerp(parallaxPitch, 0, 0.06);
      }

      const ease = reducedMotion ? 1 : clamp(dt * 6.8, 0.04, 0.26);
      yaw = lerp(yaw, targetYaw, ease);
      pitch = lerp(pitch, targetPitch, ease);
      zoom = lerp(zoom, targetZoom, ease);
      camTarget.x = lerp(camTarget.x, desiredTarget.x, ease);
      camTarget.y = lerp(camTarget.y, desiredTarget.y, ease);
      camTarget.z = lerp(camTarget.z, desiredTarget.z, ease);

      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, width, height);

      // 1. Ground plane & crisp rectangular shadows
      drawArchitecturalFloor();

      // 2. Unified back-to-front 3D hardware + cables + pods queue
      const queue: DrawItem[] = [];
      const hits: ProjectedHit[] = [];
      const labelQueue: { text: string; sub?: string; x: number; y: number; color: string; depth: number; mono?: boolean }[] = [];

      const hoveredNodeId = hoveredHit?.type === 'node' ? hoveredHit.nodeId : null;
      const sceneDim = selectedNodeId !== null;

      // Netgear GS308 switch + white floor ONT / router + real curved Ethernet cables
      buildNetgearSwitch(queue, sceneDim, time);
      buildFloorNetworkBoxes(queue, sceneDim);
      pushCables(queue, sceneDim, hoveredNodeId);

      // Animated data packets gliding along the real Ethernet cables
      for (const pkt of packets) {
        if (!reducedMotion) {
          pkt.t = (pkt.t + dt * pkt.speed * pkt.direction + 1) % 1;
        }
        const cable = cableById[pkt.cableId];
        if (!cable) continue;
        const isHighlighted = hoveredNodeId !== null && cable.nodeId === hoveredNodeId;
        const pt = evalCubic(cable.p0, cable.p1, cable.p2, cable.p3, pkt.t);
        pushDot3D(
          queue,
          pt,
          isHighlighted ? 3.2 : (sceneDim ? 1.5 : 2.3),
          isHighlighted || pkt.accent ? palette.packetAccent : palette.packetMuted,
          -0.024,
        );
      }

      // 3 real PC towers (or open CAD cutaway + pods for selected tower)
      for (const node of CLUSTER_NODES) {
        const isSelected = selectedNodeId === node.id;
        const isDimmed = selectedNodeId !== null && !isSelected;
        const isHovered = hoveredHit?.type === 'node' && hoveredHit.id === node.id;
        const [w, h] = node.chassis.size;
        const [fx, fz] = node.chassis.floorPos;
        const towerCenter: Vec3 = { x: fx, y: CLUSTER_FLOOR_Y + h * 0.5, z: fz };
        const pCenter = project(towerCenter);
        if (!pCenter.visible) continue;

        if (!isSelected) {
          buildRealTower(queue, node, nodeSlide[node.id], isHovered, isDimmed, time);

          if (!isDimmed) {
            // Place clean architectural callout label above each tower roof with hairline leader tick
            const roofY = CLUSTER_FLOOR_Y + h;
            const zAnchor = node.id === 'node3' ? fz - node.chassis.size[2] * 0.18 : fz;
            const xAnchor = node.id === 'node3' ? fx + 0.04 : fx;
            const lift = node.chassis.form === 'compact-oem' ? 0.32 : (node.id === 'node3' ? 0.34 : 0.24);
            const tickStart: Vec3 = { x: xAnchor, y: roofY + 0.02, z: zAnchor };
            const tickEnd: Vec3 = { x: xAnchor, y: roofY + lift, z: zAnchor };
            pushLine3D(queue, tickStart, tickEnd, isHovered ? palette.accent : palette.line, isHovered ? 1.2 : 0.85, -0.02);
            const labelAnchor = project(tickEnd);
            if (labelAnchor.visible) {
              labelQueue.push({
                text: node.name,
                sub: node.gpu ? node.gpu : node.cpu,
                x: labelAnchor.x,
                y: labelAnchor.y - 20,
                color: isHovered ? palette.accent : palette.ink,
                depth: labelAnchor.depth,
              });
            }
          }

          hits.push({
            type: 'node',
            id: node.id,
            nodeId: node.id,
            x: pCenter.x,
            y: pCenter.y,
            r: Math.max(34, Math.max(w, h * 0.65) * 0.56 * pCenter.scale),
            depth: pCenter.depth,
          });
        } else {
          // OPEN CUTAWAY CHASSIS: exact real tower proportions + clickable 3D Kubernetes pods inside!
          drawCutawayWireframe(queue, node);

          const podOffsets = getPodPositionsInsideTower(node, time, reducedMotion);
          const corePos: Vec3 = { x: fx, y: towerCenter.y - 0.04, z: fz };

          // Subtle Talos kernel anchor on motherboard plane
          pushBox(queue, corePos, 0.10, 0.10, 0.10, time * 0.35, palette.accentRamp, 0.85);

          for (let pi = 0; pi < node.pods.length; pi++) {
            const pod = node.pods[pi];
            const world: Vec3 = {
              x: towerCenter.x + podOffsets[pi].x,
              y: towerCenter.y + podOffsets[pi].y,
              z: towerCenter.z + podOffsets[pi].z,
            };
            const proj = project(world);
            if (!proj.visible) continue;

            const isPodActive = selectedPodId === pod.id;
            const isPodHovered = hoveredHit?.type === 'pod' && hoveredHit.id === pod.id;
            const podRadius = isPodActive ? 0.095 : (isPodHovered ? 0.082 : 0.068);

            // Trace line from Talos motherboard core to pod
            pushLine3D(
              queue,
              corePos,
              world,
              isPodActive || isPodHovered ? palette.accent : palette.line,
              isPodActive || isPodHovered ? 1.45 : 0.85,
              0,
            );

            // Faceted 3D pod module
            pushOcta(
              queue,
              world,
              podRadius,
              time * 0.5 + pi * 0.85,
              isPodActive || isPodHovered ? palette.podActive : palette.podIdle,
              isPodActive ? 1.1 : 0.85,
            );

            labelQueue.push({
              text: pod.name,
              x: proj.x,
              y: proj.y - Math.max(15, podRadius * proj.scale + 11),
              color: isPodActive || isPodHovered ? palette.accent : palette.ink,
              depth: proj.depth - 0.05,
              mono: true,
            });

            hits.push({
              type: 'pod',
              id: pod.id,
              nodeId: node.id,
              x: proj.x,
              y: proj.y,
              r: Math.max(24, podRadius * proj.scale + 13),
              depth: proj.depth,
            });
          }

          // Label the GTX 1080 cleanly beside the GPU card inside node3 cutaway
          if (node.gpu) {
            const gpuY = CLUSTER_FLOOR_Y + 0.03 + (h - 0.03) * 0.25;
            const gpuFrom: Vec3 = { x: fx + 0.06, y: gpuY, z: fz + 0.36 };
            const gpuTo: Vec3 = { x: fx + w * 0.54, y: gpuY - 0.06, z: fz + 0.42 };
            pushLine3D(queue, gpuFrom, gpuTo, palette.accent, 0.9, -0.02);
            const gpuLbl = project(gpuTo);
            if (gpuLbl.visible) {
              labelQueue.push({
                text: 'GTX 1080',
                x: gpuLbl.x + 18,
                y: gpuLbl.y + 8,
                color: palette.accent,
                depth: gpuLbl.depth,
                mono: true,
              });
            }
          }
        }
      }

      // Clean hardware labels in overview
      if (!selectedNodeId) {
        const swFrom: Vec3 = { x: SWITCH_POS.x + 0.28, y: SWITCH_POS.y + 0.04, z: SWITCH_POS.z + 0.08 };
        const swTo: Vec3 = { x: SWITCH_POS.x + 0.54, y: SWITCH_POS.y + 0.08, z: SWITCH_POS.z + 0.14 };
        pushLine3D(queue, swFrom, swTo, palette.line, 0.85, -0.02);
        const pSw = project(swTo);
        if (pSw.visible) {
          labelQueue.push({
            text: 'Netgear GS308',
            x: pSw.x + 26,
            y: pSw.y,
            color: palette.inkSoft,
            depth: pSw.depth,
          });
        }
        const pOnt = project({ x: lerp(ONT_POS.x, ROUTER_POS.x, 0.52), y: CLUSTER_FLOOR_Y + 0.02, z: ROUTER_POS.z + 0.42 });
        if (pOnt.visible) {
          labelQueue.push({
            text: locale === 'fr' ? 'Box & ONT fibre' : 'Router & Fiber ONT',
            x: pOnt.x,
            y: pOnt.y + 8,
            color: palette.inkSoft,
            depth: pOnt.depth,
          });
        }
      }

      // Draw all 3D geometry back-to-front
      flushDrawQueue(queue);

      // Draw crisp editorial labels on top
      labelQueue.sort((a, b) => b.depth - a.depth);
      for (const lbl of labelQueue) {
        drawCleanLabel(
          lbl.text,
          lbl.x,
          lbl.y,
          lbl.color,
          lbl.mono ? '600 11px "JetBrains Mono", monospace' : '600 12px "Manrope", sans-serif',
        );
        if (lbl.sub) {
          drawCleanLabel(lbl.sub, lbl.x, lbl.y + 15, palette.inkSoft, '400 11px "Manrope", sans-serif');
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
