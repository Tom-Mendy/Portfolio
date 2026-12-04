import type { Locale } from './portfolio';

export interface ClusterPod {
  id: string;
  name: string;
  namespace: string;
  category: 'control' | 'network' | 'gitops' | 'data' | 'security' | 'ai' | 'app';
  role: Record<Locale, string>;
  detail: Record<Locale, string>;
  tag: string;
}

export interface NodeChassisSpec {
  form: 'compact-oem' | 'mid-louver' | 'wide-gpu';
  /** Width (X), Height (Y), Depth (Z) in normalized 3D scene units */
  size: [number, number, number];
  /** Ground-level [x, z] footprint center (towers rest side-by-side on the floor) */
  floorPos: [number, number];
  label: Record<Locale, string>;
}

export interface ClusterNode {
  id: 'node1' | 'node2' | 'node3';
  name: string;
  role: string;
  cpu: string;
  ram: string;
  gpu?: string;
  migrated: Record<Locale, string>;
  summary: Record<Locale, string>;
  /** 3D center coordinates in normalized cluster space */
  pos: [number, number, number];
  chassis: NodeChassisSpec;
  accent: string;
  pods: ClusterPod[];
}

export const CLUSTER_FLOOR_Y = -0.82;

export const CLUSTER_NODES: ClusterNode[] = [
  {
    id: 'node1',
    name: 'node1',
    role: 'control-plane · etcd 1/3',
    cpu: '8 vCPU',
    ram: '8 Go RAM',
    migrated: { fr: 'Basculé le 25 nov. 2026', en: 'Converted Nov 25, 2026' },
    summary: {
      fr: 'Troisième nœud control-plane ayant scellé le quorum etcd HA. Héberge Forgejo, cert-manager, ce portfolio et plusieurs primaires PostgreSQL CloudNativePG.',
      en: 'Third control-plane host completing HA etcd quorum. Runs Forgejo, cert-manager, this portfolio, and several CloudNativePG primaries.',
    },
    pos: [-0.98, CLUSTER_FLOOR_Y + 1.02 * 0.5, 0.12],
    chassis: {
      form: 'compact-oem',
      size: [0.56, 1.02, 1.16],
      floorPos: [-0.98, 0.12],
      label: { fr: 'Tour micro-ATX compacte (gauche)', en: 'Compact micro-ATX tower (left)' },
    },
    accent: '#8ff5c6',
    pods: [
      {
        id: 'node1-apiserver',
        name: 'kube-apiserver',
        namespace: 'kube-system',
        category: 'control',
        tag: 'HA etcd 1/3',
        role: { fr: 'Plan de contrôle Kubernetes', en: 'Kubernetes control plane' },
        detail: {
          fr: 'Membre du quorum etcd à 3 nœuds sous Talos Linux v1.14.6 (Kubernetes v1.37.1), administré sans SSH via talosctl.',
          en: 'Member of the 3-node etcd quorum on Talos Linux v1.14.6 (Kubernetes v1.37.1), managed without SSH via talosctl.',
        },
      },
      {
        id: 'node1-portfolio',
        name: 'portfolio',
        namespace: 'portfolio',
        category: 'app',
        tag: 'Live site',
        role: { fr: 'Ce site portfolio en production', en: 'This live portfolio site' },
        detail: {
          fr: 'Conteneur Astro + Nginx servi depuis ce nœud avec CSP stricte, réconcilié automatiquement par Flux GitOps.',
          en: 'Astro + Nginx container served straight from this node under strict CSP and reconciled automatically by Flux GitOps.',
        },
      },
      {
        id: 'node1-forgejo',
        name: 'forgejo',
        namespace: 'forgejo',
        category: 'gitops',
        tag: 'Git + CI',
        role: { fr: 'Forge Git & Actions CI auto-hébergées', en: 'Self-hosted Git & Actions CI' },
        detail: {
          fr: 'Source de vérité Git du cluster. Exécute gitleaks, le rendu Helm, kubeconform -strict et check-storage-policy.sh avant toute réconciliation.',
          en: 'Git source of truth for the cluster. Runs gitleaks, Helm rendering, strict kubeconform, and storage-policy checks before reconciliation.',
        },
      },
      {
        id: 'node1-certmanager',
        name: 'cert-manager',
        namespace: 'cert-manager',
        category: 'security',
        tag: 'TLS ACME',
        role: { fr: 'Gestion automatisée des certificats TLS', en: 'Automated TLS certificates' },
        detail: {
          fr: 'Émet et renouvelle automatiquement les certificats HTTPS des services exposés via challenge ACME DNS-01.',
          en: 'Automatically issues and renews HTTPS certificates for exposed services using ACME DNS-01 challenges.',
        },
      },
      {
        id: 'node1-cilium',
        name: 'cilium-ebpf',
        namespace: 'kube-system',
        category: 'network',
        tag: 'CNI eBPF',
        role: { fr: 'Réseau eBPF & proxy Envoy', en: 'eBPF networking & Envoy' },
        detail: {
          fr: 'Assure le routage pods, les politiques réseau et l’observabilité réseau L4/L7 avec MetalLB L2.',
          en: 'Handles pod networking, network policies, and L4/L7 visibility alongside MetalLB L2.',
        },
      },
      {
        id: 'node1-cnpg',
        name: 'cnpg-primaries',
        namespace: 'cnpg',
        category: 'data',
        tag: '13× PG HA',
        role: { fr: 'Primaires PostgreSQL CloudNativePG', en: 'CloudNativePG primaries' },
        detail: {
          fr: 'Porte plusieurs instances primaires (Forgejo, Authentik, Infisical, Coder) répliquées en temps réel vers un second nœud.',
          en: 'Hosts primary PostgreSQL instances (Forgejo, Authentik, Infisical, Coder) streaming synchronously to standby replicas on other hosts.',
        },
      },
    ],
  },
  {
    id: 'node2',
    name: 'node2',
    role: 'control-plane · etcd 2/3',
    cpu: '4 vCPU',
    ram: '16 Go RAM',
    migrated: { fr: 'Initialisé le 8 nov. 2026', en: 'Bootstrapped Nov 8, 2026' },
    summary: {
      fr: 'Premier nœud initialisé sur Talos Linux. Porte Grafana, les runners GitHub Actions ARC, le cache npm Verdaccio et des réplicas PostgreSQL.',
      en: 'First host bootstrapped on Talos Linux. Runs Grafana, GitHub Actions ARC runners, Verdaccio npm cache, and standby PostgreSQL replicas.',
    },
    pos: [-0.12, CLUSTER_FLOOR_Y + 1.58 * 0.5, 0.0],
    chassis: {
      form: 'mid-louver',
      size: [0.66, 1.58, 1.44],
      floorPos: [-0.12, 0.0],
      label: { fr: 'Tour ATX haute (milieu)', en: 'Tall ATX mid-tower (center)' },
    },
    accent: '#9fa8ff',
    pods: [
      {
        id: 'node2-apiserver',
        name: 'kube-apiserver',
        namespace: 'kube-system',
        category: 'control',
        tag: 'HA etcd 2/3',
        role: { fr: 'Plan de contrôle Kubernetes', en: 'Kubernetes control plane' },
        detail: {
          fr: 'Nœud d’amorçage initial du cluster Talos Linux, membre à part entière du quorum etcd à 3 nœuds.',
          en: 'Original Talos bootstrap node and full voting member of the 3-node etcd quorum.',
        },
      },
      {
        id: 'node2-grafana',
        name: 'grafana',
        namespace: 'grafana',
        category: 'app',
        tag: 'Dashboards',
        role: { fr: 'Visualisation & tableaux de bord', en: 'Observability dashboards' },
        detail: {
          fr: 'Interface d’observabilité connectée à Prometheus, protégée par Authentik OIDC et sauvegardée sur CloudNativePG.',
          en: 'Observability UI backed by Prometheus, authenticated via Authentik OIDC, and persisted on CloudNativePG.',
        },
      },
      {
        id: 'node2-arc',
        name: 'arc-runners',
        namespace: 'arc-runners',
        category: 'gitops',
        tag: 'CI Runners',
        role: { fr: 'Runners éphémères GitHub Actions', en: 'Ephemeral GitHub Actions runners' },
        detail: {
          fr: 'Exécute les pipelines CI/CD dans des pods isolés créés à la demande puis détruits après chaque job.',
          en: 'Runs CI/CD pipelines inside ephemeral pods spun up on demand and torn down after each workflow job.',
        },
      },
      {
        id: 'node2-verdaccio',
        name: 'verdaccio',
        namespace: 'verdaccio',
        category: 'gitops',
        tag: 'npm cache',
        role: { fr: 'Registre cache npm interne', en: 'Internal npm proxy cache' },
        detail: {
          fr: 'Accélère les installations de dépendances JS/TS en CI et limite la dépendance aux registres publics.',
          en: 'Accelerates JS/TS dependency installs in CI while reducing exposure to external registry hiccups.',
        },
      },
      {
        id: 'node2-cilium',
        name: 'cilium-ebpf',
        namespace: 'kube-system',
        category: 'network',
        tag: 'CNI + MetalLB',
        role: { fr: 'Data-plane eBPF & L2 speaker', en: 'eBPF data-plane & L2 speaker' },
        detail: {
          fr: 'Relaye le trafic réseau interne chiffré/routé via Cilium et annonce les VIP MetalLB sur le réseau local.',
          en: 'Handles Cilium eBPF routing and announces MetalLB L2 service IPs across the cluster.',
        },
      },
      {
        id: 'node2-cnpg',
        name: 'cnpg-replicas',
        namespace: 'cnpg',
        category: 'data',
        tag: '2× Réplicas',
        role: { fr: 'Réplicas PostgreSQL & NFS', en: 'PostgreSQL replicas & NFS' },
        detail: {
          fr: 'Assure la haute disponibilité des bases CloudNativePG et vérifie la santé du stockage Synology nfs-k8s.',
          en: 'Maintains Ready standby replicas for CloudNativePG clusters and probes Synology nfs-k8s storage health.',
        },
      },
    ],
  },
  {
    id: 'node3',
    name: 'node3',
    role: 'control-plane · etcd 3/3 · GPU',
    cpu: '24 vCPU',
    ram: '32 Go RAM',
    gpu: 'GTX 1080',
    migrated: { fr: 'Rejoint le 24 nov. 2026', en: 'Joined Nov 24, 2026' },
    summary: {
      fr: 'Nœud le plus puissant (24 vCPU, 32 Go, GTX 1080). Porte Flux, Traefik, Harbor, Authentik, Infisical, Prometheus et l’inférence IA locale.',
      en: 'Highest-capacity host (24 vCPU, 32 GB, GTX 1080). Runs Flux, Traefik, Harbor, Authentik, Infisical, Prometheus, and local AI inference.',
    },
    pos: [0.86, CLUSTER_FLOOR_Y + 1.46 * 0.5, -0.02],
    chassis: {
      form: 'wide-gpu',
      size: [0.84, 1.46, 1.4],
      floorPos: [0.86, -0.02],
      label: { fr: 'Tour ATX large · GTX 1080 (droite)', en: 'Wide ATX tower · GTX 1080 (right)' },
    },
    accent: '#6be6ff',
    pods: [
      {
        id: 'node3-flux',
        name: 'flux-controllers',
        namespace: 'flux-system',
        category: 'gitops',
        tag: '30 Kust · 9 HR',
        role: { fr: 'Moteur de réconciliation GitOps', en: 'GitOps reconciliation engine' },
        detail: {
          fr: 'Réconcilie en continu 30 Kustomizations et 9 HelmReleases depuis Forgejo avec ordre explicite dependsOn.',
          en: 'Continuously reconciles 30 Kustomizations and 9 HelmReleases from Forgejo with explicit dependsOn ordering.',
        },
      },
      {
        id: 'node3-traefik',
        name: 'traefik',
        namespace: 'traefik',
        category: 'network',
        tag: 'Ingress HTTPS',
        role: { fr: 'Reverse proxy & routage ingress', en: 'Ingress reverse proxy' },
        detail: {
          fr: 'Termine le trafic HTTPS entrant, applique les middlewares de sécurité et route vers les services internes.',
          en: 'Terminates inbound HTTPS traffic, applies security middlewares, and routes requests to cluster services.',
        },
      },
      {
        id: 'node3-harbor',
        name: 'harbor + trivy',
        namespace: 'harbor',
        category: 'security',
        tag: 'Registry + CVE',
        role: { fr: 'Registre privé & scan de vulnérabilités', en: 'Private registry & CVE scanner' },
        detail: {
          fr: 'Stocke les images privées, agit en proxy-cache Docker Hub et analyse automatiquement les images avec Trivy.',
          en: 'Stores private images, caches Docker Hub pulls, and scans container layers automatically with Trivy.',
        },
      },
      {
        id: 'node3-authentik',
        name: 'authentik',
        namespace: 'authentik',
        category: 'security',
        tag: 'SSO · OIDC',
        role: { fr: 'Identité centralisée SSO / OIDC', en: 'Centralized SSO / OIDC identity' },
        detail: {
          fr: 'Unifie l’authentification des outils d’administration (Grafana, Forgejo, Harbor, services internes).',
          en: 'Provides unified SSO authentication across admin and platform tools (Grafana, Forgejo, Harbor, internal apps).',
        },
      },
      {
        id: 'node3-infisical',
        name: 'infisical',
        namespace: 'infisical',
        category: 'security',
        tag: 'Runtime Secrets',
        role: { fr: 'Gestionnaire & opérateur de secrets', en: 'Secrets manager & operator' },
        detail: {
          fr: 'Injecte les secrets à l’exécution via InfisicalStaticSecret afin qu’aucun identifiant ne vive dans Git.',
          en: 'Injects runtime credentials via InfisicalStaticSecret so zero secrets are stored in Git.',
        },
      },
      {
        id: 'node3-prometheus',
        name: 'prometheus',
        namespace: 'prometheus',
        category: 'app',
        tag: 'Métriques',
        role: { fr: 'Collecte de métriques & alertes', en: 'Metrics scraping & alerts' },
        detail: {
          fr: 'Agrège node-exporter, kube-state-metrics, les sondes NFS Synology et l’état des réplicas PostgreSQL.',
          en: 'Scrapes node-exporter, kube-state-metrics, Synology NFS probes, and CloudNativePG replica health.',
        },
      },
      {
        id: 'node3-ollama',
        name: 'ollama-gpu',
        namespace: 'ollama',
        category: 'ai',
        tag: 'GTX 1080',
        role: { fr: 'Inférence IA locale sur GPU', en: 'Local GPU AI inference' },
        detail: {
          fr: 'Exécute des modèles locaux accélérés sur la GTX 1080 exposée à Kubernetes, couplé à Open WebUI.',
          en: 'Runs local AI models accelerated by the GTX 1080 exposed to Kubernetes, paired with Open WebUI.',
        },
      },
    ],
  },
];
