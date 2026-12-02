import type { APIRoute, GetStaticPaths } from 'astro';
import type { Locale } from '../../../data/portfolio';

export const getStaticPaths: GetStaticPaths = () => [
  { params: { locale: 'fr' } },
  { params: { locale: 'en' } },
];

export const GET: APIRoute = ({ params }) => {
  const locale = params.locale as Locale;
  const fr = locale === 'fr';

  const body = fr
    ? `# Homelab Kubernetes — Étude de cas

> Architecture GitOps d'un cluster Talos Linux v1.14.6 / Kubernetes v1.37.1 à trois nœuds control-plane HA exploité par Tom Mendy (vérifié le 2 décembre 2026).

- **Page HTML**: https://tom-mendy.com/fr/projects/homelab/
- **Dépôt public**: https://github.com/Tom-Mendy/homelab

## Topologie du cluster

1. **01 · Chaîne GitOps** : Forgejo (source Git hébergée dans le cluster) -> Forgejo Actions CI (\`gitleaks\`, rendu Helm, \`kubeconform -strict\`, politique de stockage) -> Flux (30 Kustomizations & 9 HelmReleases avec \`dependsOn\`), Harbor (registre privé + Trivy), Verdaccio et runners ARC.
2. **02 · Cluster Talos Linux v1.14.6 / Kubernetes v1.37.1 (3× control-plane · quorum etcd HA)** :
   - \`node1\` : control-plane (8 vCPU · 8 Go RAM)
   - \`node2\` : control-plane (4 vCPU · 16 Go RAM)
   - \`node3\` : control-plane (24 vCPU · 32 Go RAM · GPU GTX 1080)
   - Réseau & edge : Cilium (+ Envoy), MetalLB L2, Traefik, cert-manager (ACME DNS-01).
3. **03 · Plateforme, données & maintenance** :
   - 13 clusters PostgreSQL CloudNativePG répliqués chacun sur 2 instances (primaire + réplica Ready sur hôtes distincts) avec PodDisruptionBudgets et sauvegardes automatisées.
   - Authentik : SSO / OIDC ; Infisical : secrets injectés à l'exécution (\`InfisicalStaticSecret\`).
   - Synology NAS : stockage partagé \`storageClassName: nfs-k8s\` (\`Retain\`), observabilité Prometheus + Grafana, et 4 CronJobs hebdomadaires \`talos-maintenance\` le dimanche.

## Contrôles CI hors ligne avant réconciliation Flux

\`\`\`bash
gitleaks detect --no-banner --redact
./scripts/check-storage-policy.sh
./scripts/test-helm-chart.sh
./scripts/render-local-charts-for-kubeconform.sh
kubeconform -strict -summary -ignore-missing-schemas .forgejo-rendered
\`\`\`

## Preuves dans le dépôt public

- [docs/architecture.md](https://github.com/Tom-Mendy/homelab/blob/main/docs/architecture.md)
- [docs/talos-migration.md](https://github.com/Tom-Mendy/homelab/blob/main/docs/talos-migration.md)
- [docs/talos-cluster-maintenance.md](https://github.com/Tom-Mendy/homelab/blob/main/docs/talos-cluster-maintenance.md)
- [docs/flux-gitops.md](https://github.com/Tom-Mendy/homelab/blob/main/docs/flux-gitops.md)
- [docs/kubernetes-storage.md](https://github.com/Tom-Mendy/homelab/blob/main/docs/kubernetes-storage.md)
- [docs/disaster-recovery.md](https://github.com/Tom-Mendy/homelab/blob/main/docs/disaster-recovery.md)
- [scripts/check-storage-policy.sh](https://github.com/Tom-Mendy/homelab/blob/main/scripts/check-storage-policy.sh)

## Limites documentées

Le plan de contrôle HA à 3 nœuds et la réplication 2× CloudNativePG éliminent la panne unique du plan de contrôle. Le cluster reste toutefois hébergé à domicile : le NAS Synology (\`nfs-k8s\`) et la connexion internet demeurent des dépendances uniques partagées (atténuées par les sauvegardes automatisées, sans stockage HA hors site), et les charges GPU restent épinglées à \`node3\`.
`
    : `# Kubernetes Homelab — Case Study

> GitOps architecture of a three-node HA Talos Linux v1.14.6 / Kubernetes v1.37.1 control-plane cluster operated by Tom Mendy (verified December 2, 2026).

- **HTML page**: https://tom-mendy.com/en/projects/homelab/
- **Public repository**: https://github.com/Tom-Mendy/homelab

## Cluster Topology

1. **01 · GitOps delivery**: Self-hosted Forgejo Git source inside the cluster -> Forgejo Actions CI (\`gitleaks\`, Helm rendering, \`kubeconform -strict\`, storage policy) -> Flux (30 Kustomizations & 9 HelmReleases with \`dependsOn\`), Harbor (private registry + Trivy), Verdaccio and ARC runners.
2. **02 · Talos Linux v1.14.6 / Kubernetes v1.37.1 cluster (3× control-plane · HA etcd quorum)**:
   - \`node1\`: control-plane (8 vCPU · 8 GB RAM)
   - \`node2\`: control-plane (4 vCPU · 16 GB RAM)
   - \`node3\`: control-plane (24 vCPU · 32 GB RAM · GTX 1080 GPU)
   - Networking & edge: Cilium (+ Envoy), MetalLB L2, Traefik, cert-manager (ACME DNS-01).
3. **03 · Platform, data & maintenance**:
   - 13 CloudNativePG PostgreSQL clusters each replicated across 2 instances (primary + Ready replica on separate hosts) with PodDisruptionBudgets and automated backups.
   - Authentik: SSO / OIDC; Infisical: runtime secrets (\`InfisicalStaticSecret\`).
   - Synology NAS: shared \`storageClassName: nfs-k8s\` (\`Retain\`), Prometheus + Grafana observability, and 4 automated Sunday \`talos-maintenance\` CronJobs.

## Offline CI Gates Before Flux Reconciliation

\`\`\`bash
gitleaks detect --no-banner --redact
./scripts/check-storage-policy.sh
./scripts/test-helm-chart.sh
./scripts/render-local-charts-for-kubeconform.sh
kubeconform -strict -summary -ignore-missing-schemas .forgejo-rendered
\`\`\`

## Repository Evidence

- [docs/architecture.md](https://github.com/Tom-Mendy/homelab/blob/main/docs/architecture.md)
- [docs/talos-migration.md](https://github.com/Tom-Mendy/homelab/blob/main/docs/talos-migration.md)
- [docs/talos-cluster-maintenance.md](https://github.com/Tom-Mendy/homelab/blob/main/docs/talos-cluster-maintenance.md)
- [docs/flux-gitops.md](https://github.com/Tom-Mendy/homelab/blob/main/docs/flux-gitops.md)
- [docs/kubernetes-storage.md](https://github.com/Tom-Mendy/homelab/blob/main/docs/kubernetes-storage.md)
- [docs/disaster-recovery.md](https://github.com/Tom-Mendy/homelab/blob/main/docs/disaster-recovery.md)
- [scripts/check-storage-policy.sh](https://github.com/Tom-Mendy/homelab/blob/main/scripts/check-storage-policy.sh)

## Documented Limits

Moving to a 3-node HA control plane and 2-instance CloudNativePG replication eliminated the single control-plane point of failure. However, this remains a home cluster: the Synology NAS (\`nfs-k8s\`) and residential uplink remain shared single dependencies (mitigated by automated backups, not off-site HA storage), and GPU workloads stay pinned to \`node3\`.
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
