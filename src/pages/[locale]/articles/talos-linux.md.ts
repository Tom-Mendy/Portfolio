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
    ? `# Passer mon homelab à Talos Linux

> Retour d'expérience sur la migration complète de mes trois machines d'Ubuntu vers un cluster Talos Linux v1.14.6 / Kubernetes v1.37.1 HA (quorum etcd 3/3, vérifié le 2 décembre 2026).

- **Page HTML**: https://tom-mendy.com/fr/articles/talos-linux/
- **Étude du homelab**: https://tom-mendy.com/fr/projects/homelab/
- **Runbook de maintenance**: https://github.com/Tom-Mendy/homelab/blob/main/docs/talos-cluster-maintenance.md

## Chronologie de la migration (achevée)

- **8–11 novembre 2026 (\`node2\` · 4 vCPU)** : initialisation du premier nœud Talos Linux, bascule du portfolio statique le 11 novembre (même image conteneur, sans base de données), répétition du retour arrière vers Ubuntu et validation de santé Flux.
- **24 novembre 2026 (\`node3\` · 24 vCPU + GTX 1080)** : ajout du deuxième nœud control-plane — validation GPU Kubernetes, test d'inférence isolé Ollama et lecture/écriture NFS depuis les deux nœuds.
- **25 novembre 2026 (\`node1\` · 8 vCPU)** : conversion de la dernière machine Ubuntu en troisième nœud control-plane -> **quorum etcd à 3 membres complet** (tolère la perte d'un nœud), 13 clusters PostgreSQL CloudNativePG répliqués sur 2 instances et mise en place des 4 CronJobs hebdomadaires \`talos-maintenance\`.

## Ce que Talos change

- **Administration machine** : OS immuable Talos v1.14.6 sans SSH, géré de manière déclarative via l'API Talos et \`talosctl\`.
- **Réseau & réconciliation** : Cilium + MetalLB + Traefik + cert-manager ; Flux réconcilie 30 Kustomizations et 9 HelmReleases depuis Forgejo.
- **Maintenance automatisée** : 4 CronJobs le dimanche matin (\`upgrade-node1\`, \`upgrade-node2\`, \`upgrade-node3\`, \`upgrade-kubernetes\`) avec verrou partagé et vérifications pré/post sur etcd et PostgreSQL.
`
    : `# Moving My Homelab to Talos Linux

> Field notes on completing the migration of all three hosts from Ubuntu to an HA Talos Linux v1.14.6 / Kubernetes v1.37.1 cluster (3/3 etcd quorum, verified December 2, 2026).

- **HTML page**: https://tom-mendy.com/en/articles/talos-linux/
- **Homelab case study**: https://tom-mendy.com/en/projects/homelab/
- **Maintenance runbook**: https://github.com/Tom-Mendy/homelab/blob/main/docs/talos-cluster-maintenance.md

## Completed Migration Timeline

- **November 8–11, 2026 (\`node2\` · 4 vCPU)**: Bootstrapped the first Talos Linux node, cut over this stateless portfolio on November 11 (exact same container image, no database) after rehearsing rollback to Ubuntu, and verified Flux health.
- **November 24, 2026 (\`node3\` · 24 vCPU + GTX 1080)**: Joined the second control-plane host — verified Kubernetes GPU visibility, ran an isolated Ollama inference test, and validated cross-node NFS read/write.
- **November 25, 2026 (\`node1\` · 8 vCPU)**: Converted the last Ubuntu machine into the third control-plane member -> **full 3-member HA etcd quorum** (tolerates single-node loss), 13 CloudNativePG PostgreSQL clusters replicated across 2 instances, and 4 automated Sunday \`talos-maintenance\` CronJobs.

## Operational Changes

- **Machine management**: Immutable Talos v1.14.6 OS without SSH, managed declaratively via the Talos API and \`talosctl\`.
- **Networking & delivery**: Cilium + MetalLB + Traefik + cert-manager; Flux reconciles 30 Kustomizations and 9 HelmReleases from Forgejo.
- **Automated maintenance**: 4 Sunday CronJobs (\`upgrade-node1\`, \`upgrade-node2\`, \`upgrade-node3\`, \`upgrade-kubernetes\`) guarded by a shared lock plus pre/post etcd and PostgreSQL replica checks.
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
