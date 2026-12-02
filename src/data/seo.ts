import type { Locale } from './portfolio';

const SITE_URL = 'https://tom-mendy.com';
const PERSON_ID = `${SITE_URL}/#tom-mendy`;
const WEBSITE_ID = `${SITE_URL}/#website`;
export const SITE_LAST_MODIFIED = '2026-12-02';

export function createProfilePageStructuredData(locale: Locale, description: string) {
  const french = locale === 'fr';
  const pageUrl = french ? `${SITE_URL}/fr/` : `${SITE_URL}/en/`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: 'Tom Mendy',
        url: `${SITE_URL}/`,
        inLanguage: ['fr', 'en'],
        author: { '@id': PERSON_ID },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${pageUrl}#profile`,
        url: pageUrl,
        name: 'Tom Mendy | DevOps & Platform Engineer',
        description,
        inLanguage: locale,
        dateModified: SITE_LAST_MODIFIED,
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': PERSON_ID },
      },
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: 'Tom Mendy',
        url: pageUrl,
        email: 'mailto:contact@tom-mendy.com',
        image: `${SITE_URL}/social-card.png`,
        jobTitle: french ? 'Ingénieur DevOps, Plateforme & IA' : 'DevOps, Platform & AI Engineer',
        description: french
          ? 'Ingénieur DevOps, Plateforme et IA basé à Bordeaux, étudiant en 5e année à Epitech Bordeaux et certifié CKAD (Linux Foundation), en poste chez Axians France sur les politiques de sécurité, l’adoption de l’IA en entreprise et Kubernetes.'
          : 'DevOps, Platform & AI Engineer based in Bordeaux, France. Fifth-year Epitech Bordeaux student and Linux Foundation CKAD-certified engineer at Axians France focused on security policies, enterprise AI adoption, Kubernetes, and GitOps.',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bordeaux',
          addressCountry: 'FR',
        },
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'Epitech Bordeaux',
        },
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          name: 'Certified Kubernetes Application Developer (CKAD)',
          credentialCategory: 'certification',
          recognizedBy: {
            '@type': 'Organization',
            name: 'Linux Foundation',
          },
          validFrom: '2026-08',
          validUntil: '2028-08',
        },
        knowsLanguage: ['fr', 'en'],
        sameAs: [
          'https://github.com/Tom-Mendy',
          'https://linkedin.com/in/tom-mendy',
        ],
        knowsAbout: [
          'Kubernetes',
          'Talos Linux',
          'Cilium',
          'CloudNativePG',
          'DevOps',
          'Platform Engineering',
          'Security Policies',
          'Enterprise AI Adoption',
          'GitOps',
          'Flux',
          'Helm',
          'CI/CD',
          'Docker',
          'Terraform',
          'Ansible',
          'Infrastructure as Code',
          'Observability',
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${pageUrl}#projects`,
        name: french ? 'Projets sélectionnés' : 'Selected projects',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            item: {
              '@type': 'SoftwareSourceCode',
              name: french ? 'Homelab Kubernetes' : 'Kubernetes homelab',
              url: `${SITE_URL}/${locale}/projects/homelab/`,
              codeRepository: 'https://github.com/Tom-Mendy/homelab',
              programmingLanguage: ['YAML', 'Bash', 'Helm'],
              author: { '@id': PERSON_ID },
            },
          },
          {
            '@type': 'ListItem',
            position: 2,
            item: {
              '@type': 'SoftwareSourceCode',
              name: 'Whanos',
              url: `${SITE_URL}/${locale}/projects/whanos/`,
              codeRepository: 'https://github.com/Tom-Mendy/Whanos',
              programmingLanguage: ['Groovy', 'Bash', 'Python', 'Terraform', 'Ansible'],
              author: { '@id': PERSON_ID },
            },
          },
        ],
      },
    ],
  };
}

interface EditorialPage {
  site: URL;
  path: string;
  locale: Locale;
  title: string;
  description: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  keywords?: string[];
}

export function createEditorialStructuredData({
  site,
  path,
  locale,
  title,
  description,
  image = '/social-card.png',
  datePublished = '2026-11-25',
  dateModified = SITE_LAST_MODIFIED,
  keywords,
}: EditorialPage) {
  const url = new URL(path, site).href;
  const homeUrl = new URL(`/${locale}/`, site).href;
  const socialCardUrl = new URL('/social-card.png', site).href;
  const imageUrl = new URL(image, site).href;
  const images = imageUrl === socialCardUrl ? imageUrl : [socialCardUrl, imageUrl];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${url}#article`,
        mainEntityOfPage: url,
        headline: title,
        description,
        inLanguage: locale,
        datePublished,
        dateModified,
        image: images,
        isPartOf: { '@id': WEBSITE_ID },
        author: {
          '@id': PERSON_ID,
          '@type': 'Person',
          name: 'Tom Mendy',
          url: homeUrl,
        },
        publisher: {
          '@id': PERSON_ID,
          '@type': 'Person',
          name: 'Tom Mendy',
          url: homeUrl,
        },
        ...(keywords && { keywords }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: locale === 'fr' ? 'Portfolio de Tom Mendy' : 'Tom Mendy’s portfolio',
            item: homeUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: title,
            item: url,
          },
        ],
      },
    ],
  };
}
