export type Locale = 'fr' | 'en';

export interface Metric {
  value: string;
  label: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  status?: string;
  bullets: string[];
}

export interface Project {
  name: string;
  eyebrow: string;
  description: string;
  tags: string[];
  repository?: string;
  caseStudy?: string;
  visibilityNote?: string;
  workflow?: { label: string; detail: string }[];
}

export interface PortfolioContent {
  locale: Locale;
  meta: { title: string; description: string };
  nav: { work: string; experience: string; skills: string; contact: string; language: string };
  hero: {
    eyebrow: string;
    title: string;
    intro: string;
    availability: string;
    contact: string;
    cv: string;
    diagramLabel: string;
  };
  metrics: Metric[];
  projects: { eyebrow: string; title: string; intro: string; source: string; read: string; items: Project[] };
  experience: { eyebrow: string; title: string; items: Experience[] };
  skills: { eyebrow: string; title: string; groups: { name: string; items: string[] }[] };
  profile: {
    certificationLabel: string;
    certificationTitle: string;
    certificationDetail: string;
    educationLabel: string;
    educationTitle: string;
    educationDetail: string;
    languageLabel: string;
    languageDetail: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    body: string;
    email: string;
    copyEmail: string;
    copied: string;
    linkedin: string;
  };
  footer: string;
}

export const portfolioContent: Record<Locale, PortfolioContent> = {
  fr: {
    locale: 'fr',
    meta: {
      title: 'Tom Mendy | DevOps, Platform & AI Engineer',
      description: 'Portfolio de Tom Mendy, étudiant en 5e année à Epitech Bordeaux et certifié CKAD, en poste chez Axians France sur la sécurité, l’adoption de l’IA et les plateformes Kubernetes.',
    },
    nav: { work: 'Projets', experience: 'Expérience', skills: 'Outils', contact: 'Contact', language: 'English' },
    hero: {
      eyebrow: 'Ingénieur plateforme · Bordeaux',
      title: 'J’exploite du Kubernetes, j’écris des politiques de sécurité et j’aide une entreprise à adopter l’IA.',
      intro: 'Étudiant en 5e année à Epitech Bordeaux et certifié CKAD. En poste chez Axians France et administrateur d’un cluster Talos Linux personnel géré en GitOps.',
      availability: 'En poste chez Axians France · DevOps, sécurité et IA · Bordeaux',
      contact: 'contact@tom-mendy.com',
      cv: 'CV (PDF)',
      diagramLabel: 'Explorateur 3D interactif du cluster Talos Linux à trois nœuds control-plane avec Cilium, Flux, CloudNativePG, Infisical et les pods en cours d’exécution.',
    },
    metrics: [
      { value: '< 3 min', label: 'pour déployer, contre environ 10 minutes auparavant' },
      { value: '5 min', label: 'pour traiter une charge Java qui demandait environ 30 minutes' },
      { value: '3× Talos', label: 'cluster Kubernetes HA (quorum etcd, Cilium, Flux et 13 bases CNPG répliquées)' },
      { value: 'CKAD', label: 'certification valide jusqu’en août 2028' },
    ],
    projects: {
      eyebrow: 'Projets',
      title: 'Projets',
      intro: 'Trois systèmes que j’ai conçus ou que j’exploite : un cluster personnel Talos Linux, une chaîne CI/CD multi-langages et l’outillage d’un projet d’équipe.',
      source: 'Voir le dépôt',
      read: 'Lire l’étude de cas',
      items: [
        {
          name: 'Homelab Kubernetes',
          eyebrow: 'Projet personnel · dépôt public',
          description: 'Un cluster Talos Linux à trois nœuds control-plane (quorum etcd HA) réconcilié par Flux depuis Forgejo. J’y exploite Cilium, MetalLB, Traefik, cert-manager, Harbor, Authentik SSO, Infisical, 13 clusters PostgreSQL CloudNativePG répliqués sur 2 instances, le stockage NFS Synology, Prometheus/Grafana et la maintenance hebdomadaire automatisée.',
          tags: ['Talos Linux', 'Kubernetes', 'Cilium', 'Flux', 'CloudNativePG', 'Infisical'],
          repository: 'https://github.com/Tom-Mendy/homelab',
          caseStudy: '/fr/projects/homelab/',
        },
        {
          name: 'Whanos',
          eyebrow: 'Projet Epitech · 2024',
          description: 'Une plateforme Jenkins qui détecte automatiquement le langage d’un dépôt (8 langages pris en charge), construit et publie son image sur GHCR, puis le déploie sur Kubernetes si un fichier whanos.yml est présent.',
          tags: ['Jenkins', 'Docker', 'Kubernetes', 'Terraform', 'Ansible'],
          repository: 'https://github.com/Tom-Mendy/Whanos',
          caseStudy: '/fr/projects/whanos/',
          workflow: [
            { label: 'Provisionner', detail: 'Terraform crée quatre instances Linode. Ansible configure Jenkins sur une machine dédiée et installe Kubernetes via Kubespray.' },
            { label: 'Construire', detail: 'Jenkins détecte le langage parmi 8 piles (C, Java, JS, Python, Befunge, Go, C++, Rust) et publie l’image sur GitHub Container Registry.' },
            { label: 'Déployer', detail: 'Si whanos.yml est présent, le pipeline génère un Deployment et un Service Kubernetes. Sinon, il s’arrête après la publication de l’image.' },
          ],
        },
        {
          name: 'Sumfleet',
          eyebrow: 'Projet de fin d’études (EIP) · depuis 2025',
          description: 'Mon périmètre plateforme sur ce projet d’équipe : environnements de développement reproductibles avec Dev Containers, tests E2E Playwright conteneurisés et déploiements staging et production avec Docker Compose.',
          tags: ['Next.js', 'ElysiaJS', 'PostgreSQL', 'Playwright', 'Docker'],
          visibilityNote: 'Dépôt privé · projet en cours',
          workflow: [
            { label: 'Développer', detail: 'Les Dev Containers unifient l’outillage local (Next.js, ElysiaJS, PostgreSQL) pour limiter les écarts entre postes.' },
            { label: 'Tester', detail: 'Playwright exécute les tests de bout en bout dans des conteneurs isolés avant la mise en ligne.' },
            { label: 'Déployer', detail: 'Docker Compose décrit les services de staging et de production de manière reproductible.' },
          ],
        },
      ],
    },
    experience: {
      eyebrow: 'Expérience',
      title: 'Expérience',
      items: [
        {
          company: 'Axians France',
          role: 'Stagiaire DevOps, Sécurité & IA',
          period: 'depuis sept. 2026',
          status: 'En cours',
          bullets: [
            'Mise en place de politiques de sécurité pour répondre au quotidien aux vulnérabilités détectées, en s’appuyant sur l’IA.',
            'Définition du cadre et des usages de l’IA à l’échelle de toute l’entreprise, et accompagnement de sa mise en application auprès des équipes.',
            'Analyse de faisabilité technique sur des appels d’offres afin d’éclairer les décisions de l’équipe Intégration de Services.',
          ],
        },
        {
          company: 'Axians France',
          role: 'Stagiaire ingénieur d’études',
          period: 'mars à août 2025',
          bullets: [
            'Migration de dépôts et pipelines Azure DevOps vers GitLab CI/CD, avec SonarQube, Docker et Trivy.',
            'Automatisation des déploiements Angular et Spring Boot sur Windows Server et Linux. Durée ramenée d’environ 10 minutes à moins de 3 minutes.',
            'Traitement Java parallélisé par multithreading. Temps réduit d’environ 30 à 5 minutes sur une charge comparable.',
          ],
        },
        {
          company: 'Belharra Numérique',
          role: 'Stagiaire DevOps',
          period: 'juil. à déc. 2023',
          bullets: [
            'Conteneurisation d’applications Spring Boot et création d’un chart Helm pour un POC Kubernetes.',
            'Préparation de serveurs de test Linux et mise en place de tests JMeter, Prometheus, Grafana, Loki et Promtail.',
          ],
        },
      ],
    },
    skills: {
      eyebrow: 'Outils',
      title: 'Outils',
      groups: [
        { name: 'Conteneurs et orchestration', items: ['Kubernetes', 'Talos Linux', 'Flux', 'Helm', 'Cilium', 'Docker', 'Traefik'] },
        { name: 'CI/CD et infrastructure', items: ['GitLab CI/CD', 'Forgejo Actions', 'GitHub Actions', 'Jenkins', 'Terraform', 'Ansible'] },
        { name: 'Sécurité, IA et observabilité', items: ['Politiques sécurité & CVE', 'Adoption IA entreprise', 'Prometheus', 'Grafana', 'Loki', 'SonarQube', 'Trivy', 'Infisical', 'Authentik'] },
        { name: 'Développement et données', items: ['Bash', 'Python', 'Go', 'Java / Spring Boot', 'TypeScript', 'PostgreSQL', 'CloudNativePG'] },
      ],
    },
    profile: {
      certificationLabel: 'Certification',
      certificationTitle: 'Certified Kubernetes Application Developer (CKAD)',
      certificationDetail: 'Linux Foundation · obtenue en août 2026 · valide jusqu’en août 2028',
      educationLabel: 'Formation',
      educationTitle: 'Epitech Bordeaux',
      educationDetail: 'Expert en technologies de l’information · RNCP niveau 7 · 2022 à 2027',
      languageLabel: 'Langues',
      languageDetail: 'Français natif · anglais professionnel B2',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Contact',
      body: 'Basé à Bordeaux, en poste chez Axians France. Joignable par e-mail ou LinkedIn pour parler infrastructure, Kubernetes ou sécurité.',
      email: 'Écrire un e-mail',
      copyEmail: 'Copier l’adresse',
      copied: 'Adresse copiée',
      linkedin: 'LinkedIn',
    },
    footer: 'Conçu et développé par Tom Mendy avec Astro.',
  },
  en: {
    locale: 'en',
    meta: {
      title: 'Tom Mendy | DevOps, Platform & AI Engineer',
      description: 'Tom Mendy’s portfolio. Fifth-year Epitech student and CKAD-certified engineer at Axians France working on security policies, enterprise AI adoption, and Kubernetes platforms.',
    },
    nav: { work: 'Projects', experience: 'Experience', skills: 'Tools', contact: 'Contact', language: 'Français' },
    hero: {
      eyebrow: 'Platform engineer · Bordeaux',
      title: 'I run Kubernetes, write security policies and help a company adopt AI.',
      intro: 'Fifth-year student at Epitech Bordeaux and Certified Kubernetes Application Developer. Currently at Axians France, and running a personal GitOps Talos Linux cluster at home.',
      availability: 'Currently at Axians France · DevOps, Security & AI · Bordeaux',
      contact: 'contact@tom-mendy.com',
      cv: 'CV (FR PDF)',
      diagramLabel: 'Interactive 3D explorer of the three-node Talos Linux control-plane cluster showing Cilium, Flux, CloudNativePG, Infisical, and live running pods.',
    },
    metrics: [
      { value: '< 3 min', label: 'to deploy, down from roughly 10 minutes' },
      { value: '5 min', label: 'for a Java workload that previously took about 30 minutes' },
      { value: '3× Talos', label: 'HA Kubernetes cluster (etcd quorum, Cilium, Flux & 13 replicated CNPG databases)' },
      { value: 'CKAD', label: 'certification valid through August 2028' },
    ],
    projects: {
      eyebrow: 'Projects',
      title: 'Projects',
      intro: 'Three systems I built or operate: a personal Talos Linux cluster, a multi-language CI/CD pipeline, and the platform setup for a team project.',
      source: 'View repository',
      read: 'Read the case study',
      items: [
        {
          name: 'Kubernetes homelab',
          eyebrow: 'Personal project · public repository',
          description: 'A three-node Talos Linux control-plane cluster (HA etcd quorum) reconciled by Flux from Forgejo. It runs Cilium, MetalLB, Traefik, cert-manager, Harbor, Authentik SSO, Infisical, 13 CloudNativePG PostgreSQL clusters replicated across 2 instances, Synology NFS storage, Prometheus/Grafana and automated weekly upgrades.',
          tags: ['Talos Linux', 'Kubernetes', 'Cilium', 'Flux', 'CloudNativePG', 'Infisical'],
          repository: 'https://github.com/Tom-Mendy/homelab',
          caseStudy: '/en/projects/homelab/',
        },
        {
          name: 'Whanos',
          eyebrow: 'Epitech project · 2024',
          description: 'A Jenkins platform that detects a repository’s language across 8 supported stacks, builds and publishes its Docker image to GHCR, then deploys it to Kubernetes when a whanos.yml file is present.',
          tags: ['Jenkins', 'Docker', 'Kubernetes', 'Terraform', 'Ansible'],
          repository: 'https://github.com/Tom-Mendy/Whanos',
          caseStudy: '/en/projects/whanos/',
          workflow: [
            { label: 'Provision', detail: 'Terraform provisions four Linode instances. Ansible sets up a dedicated Jenkins host and installs Kubernetes through Kubespray.' },
            { label: 'Build', detail: 'Jenkins detects the language across 8 stacks (C, Java, JS, Python, Befunge, Go, C++, Rust) and publishes the image to GitHub Container Registry.' },
            { label: 'Deploy', detail: 'When whanos.yml exists, the pipeline generates a Kubernetes Deployment and Service. Otherwise it stops after publishing the image.' },
          ],
        },
        {
          name: 'Sumfleet',
          eyebrow: 'Final-year project (EIP) · since 2025',
          description: 'My platform scope on this team project: reproducible local setups with Dev Containers, containerised Playwright E2E tests, and staging and production deployments with Docker Compose.',
          tags: ['Next.js', 'ElysiaJS', 'PostgreSQL', 'Playwright', 'Docker'],
          visibilityNote: 'Private repository · in progress',
          workflow: [
            { label: 'Develop', detail: 'Dev Containers standardise local tooling (Next.js, ElysiaJS, PostgreSQL) so every teammate runs the same environment.' },
            { label: 'Test', detail: 'Playwright runs end-to-end tests inside isolated containers before release.' },
            { label: 'Deploy', detail: 'Docker Compose defines the staging and production services reproducibly.' },
          ],
        },
      ],
    },
    experience: {
      eyebrow: 'Experience',
      title: 'Experience',
      items: [
        {
          company: 'Axians France',
          role: 'DevOps, Security & AI Intern',
          period: 'since Sep. 2026',
          status: 'Current',
          bullets: [
            'Implementing security policies to respond daily to newly discovered vulnerabilities, supported by AI workflows.',
            'Defining enterprise-wide guidelines for how AI is used across the entire company and helping teams put it into practice.',
            'Evaluating technical feasibility on RFPs and tenders to guide go/no-go decisions for the Service Integration team.',
          ],
        },
        {
          company: 'Axians France',
          role: 'Software engineering intern',
          period: 'Mar. to Aug. 2025',
          bullets: [
            'Migrated repositories and pipelines from Azure DevOps to GitLab CI/CD, adding SonarQube, Docker and Trivy.',
            'Automated Angular and Spring Boot deployments to Windows Server and Linux. Deployment time fell from about 10 minutes to under 3.',
            'Parallelised Java file processing with multithreading. A comparable workload fell from about 30 minutes to 5.',
          ],
        },
        {
          company: 'Belharra Numérique',
          role: 'DevOps intern',
          period: 'Jul. to Dec. 2023',
          bullets: [
            'Containerised Spring Boot applications and created a Helm chart for a Kubernetes proof of concept.',
            'Prepared Linux test servers and introduced JMeter tests, Prometheus, Grafana, Loki and Promtail.',
          ],
        },
      ],
    },
    skills: {
      eyebrow: 'Tools',
      title: 'Tools',
      groups: [
        { name: 'Containers and orchestration', items: ['Kubernetes', 'Talos Linux', 'Flux', 'Helm', 'Cilium', 'Docker', 'Traefik'] },
        { name: 'CI/CD and infrastructure', items: ['GitLab CI/CD', 'Forgejo Actions', 'GitHub Actions', 'Jenkins', 'Terraform', 'Ansible'] },
        { name: 'Security, AI and observability', items: ['Security & CVE Policies', 'Enterprise AI Adoption', 'Prometheus', 'Grafana', 'Loki', 'SonarQube', 'Trivy', 'Infisical', 'Authentik'] },
        { name: 'Development and data', items: ['Bash', 'Python', 'Go', 'Java / Spring Boot', 'TypeScript', 'PostgreSQL', 'CloudNativePG'] },
      ],
    },
    profile: {
      certificationLabel: 'Certification',
      certificationTitle: 'Certified Kubernetes Application Developer (CKAD)',
      certificationDetail: 'Linux Foundation · earned August 2026 · valid through August 2028',
      educationLabel: 'Education',
      educationTitle: 'Epitech Bordeaux',
      educationDetail: 'Expert in Information Technology · EQF level 7 equivalent · 2022 to 2027',
      languageLabel: 'Languages',
      languageDetail: 'Native French · professional English B2',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Contact',
      body: 'Based in Bordeaux, currently at Axians France. Reachable by email or LinkedIn for infrastructure, Kubernetes or security topics.',
      email: 'Send an email',
      copyEmail: 'Copy email',
      copied: 'Email copied',
      linkedin: 'LinkedIn',
    },
    footer: 'Designed and built by Tom Mendy with Astro.',
  },
};
