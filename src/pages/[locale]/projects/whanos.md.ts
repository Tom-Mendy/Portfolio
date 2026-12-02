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
    ? `# Whanos — Du dépôt Git à Kubernetes

> Plateforme Jenkins CI/CD (projet Epitech 2024) qui détecte automatiquement 8 langages, publie l'image Docker sur GHCR et déploie sur Kubernetes si \`whanos.yml\` est présent.

- **Page HTML**: https://tom-mendy.com/fr/projects/whanos/
- **Dépôt public**: https://github.com/Tom-Mendy/Whanos

## Chaîne de livraison

1. **Provisionner** : Terraform crée quatre instances Linode. Ansible configure Jenkins sur une machine dédiée et installe Kubernetes via Kubespray.
2. **Construire** : \`jenkins/build.sh\` détecte exactement un langage parmi 8 piles (échoue explicitement sur 0 ou >1 correspondance), applique le \`Dockerfile\` du dépôt ou \`Dockerfile.standalone\`, et publie \`ghcr.io/.../whanos-<job>-<lang>:latest\`.
3. **Déployer** :
   - **Avec \`whanos.yml\`** : exécute \`generate_kubernetes_cluster.py\` puis \`kubectl apply -f whanos-deployment.yaml -f whanos-service.yaml\`.
   - **Sans \`whanos.yml\`** : publie l'image sur GHCR et s'arrête proprement.

## Matrice de détection (8 langages)

| Langage | Marqueur | Catégorie |
| :--- | :--- | :--- |
| C | \`Makefile\` | Cœur |
| Java | \`app/pom.xml\` | Cœur |
| JavaScript | \`package.json\` | Cœur |
| Python | \`requirements.txt\` | Cœur |
| Befunge | \`app/main.bf\` | Cœur |
| Go | \`app/go.mod\` | Bonus |
| C++ | \`CMakeLists.txt\` | Bonus |
| Rust | \`Cargo.toml\` | Bonus |

## Code source vérifiable

- [jenkins/build.sh](https://github.com/Tom-Mendy/Whanos/blob/main/jenkins/build.sh)
- [jenkins/job_dsl.groovy](https://github.com/Tom-Mendy/Whanos/blob/main/jenkins/job_dsl.groovy)
- [whanos_example_apps/](https://github.com/Tom-Mendy/Whanos/tree/main/whanos_example_apps)
`
    : `# Whanos — From a Git Repository to Kubernetes

> Jenkins CI/CD platform (2024 Epitech project) that deterministically detects 8 languages, publishes Docker images to GHCR, and deploys to Kubernetes when \`whanos.yml\` is present.

- **HTML page**: https://tom-mendy.com/en/projects/whanos/
- **Public repository**: https://github.com/Tom-Mendy/Whanos

## Delivery Pipeline

1. **Provision**: Terraform creates four Linode instances. Ansible configures a dedicated Jenkins host and deploys Kubernetes via Kubespray.
2. **Build**: \`jenkins/build.sh\` matches exactly one language across 8 stacks (failing fast on 0 or >1 match), builds using the repository \`Dockerfile\` or \`Dockerfile.standalone\`, and pushes \`ghcr.io/.../whanos-<job>-<lang>:latest\`.
3. **Deploy**:
   - **With \`whanos.yml\`**: runs \`generate_kubernetes_cluster.py\` and applies \`whanos-deployment.yaml\` and \`whanos-service.yaml\`.
   - **Without \`whanos.yml\`**: pushes the image to GHCR and exits cleanly.

## Language Detection Matrix (8 Languages)

| Language | Marker File | Tier |
| :--- | :--- | :--- |
| C | \`Makefile\` | Core |
| Java | \`app/pom.xml\` | Core |
| JavaScript | \`package.json\` | Core |
| Python | \`requirements.txt\` | Core |
| Befunge | \`app/main.bf\` | Core |
| Go | \`app/go.mod\` | Bonus |
| C++ | \`CMakeLists.txt\` | Bonus |
| Rust | \`Cargo.toml\` | Bonus |

## Source Code Proof

- [jenkins/build.sh](https://github.com/Tom-Mendy/Whanos/blob/main/jenkins/build.sh)
- [jenkins/job_dsl.groovy](https://github.com/Tom-Mendy/Whanos/blob/main/jenkins/job_dsl.groovy)
- [whanos_example_apps/](https://github.com/Tom-Mendy/Whanos/tree/main/whanos_example_apps)
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
