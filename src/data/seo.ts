import type { Locale } from './portfolio';

export function createProfilePageStructuredData(locale: Locale, description: string) {
  const pageUrl = locale === 'fr' ? 'https://tom-mendy.com/fr/' : 'https://tom-mendy.com/en/';

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: pageUrl,
    inLanguage: locale,
    mainEntity: {
      '@id': 'https://tom-mendy.com/fr/#tom-mendy',
      '@type': 'Person',
      name: 'Tom Mendy',
      url: 'https://tom-mendy.com/fr/',
      jobTitle: locale === 'fr' ? 'Ingénieur DevOps et Platform Engineer' : 'DevOps and Platform Engineer',
      description,
      sameAs: [
        'https://github.com/Tom-Mendy',
        'https://linkedin.com/in/tom-mendy',
      ],
      knowsAbout: [
        'Kubernetes',
        'DevOps',
        'Platform Engineering',
        'CI/CD',
        'Infrastructure as Code',
        'Observability',
      ],
    },
  };
}

interface EditorialPage {
  site: URL;
  path: string;
  locale: Locale;
  title: string;
  description: string;
  image?: string;
}

export function createEditorialStructuredData({ site, path, locale, title, description, image }: EditorialPage) {
  const url = new URL(path, site).href;
  const authorUrl = new URL(`/${locale}/`, site).href;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        mainEntityOfPage: url,
        headline: title,
        description,
        inLanguage: locale,
        author: {
          '@id': new URL('/fr/#tom-mendy', site).href,
          '@type': 'Person',
          name: 'Tom Mendy',
          url: authorUrl,
        },
        ...(image && { image: new URL(image, site).href }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: locale === 'fr' ? 'Portfolio de Tom Mendy' : 'Tom Mendy’s portfolio', item: authorUrl },
          { '@type': 'ListItem', position: 2, name: title, item: url },
        ],
      },
    ],
  };
}
