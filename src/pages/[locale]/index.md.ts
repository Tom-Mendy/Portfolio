import type { APIRoute, GetStaticPaths } from 'astro';
import { portfolioContent, type Locale } from '../../data/portfolio';

export const getStaticPaths: GetStaticPaths = () => [
  { params: { locale: 'fr' } },
  { params: { locale: 'en' } },
];

export const GET: APIRoute = ({ params }) => {
  const locale = params.locale as Locale;
  const content = portfolioContent[locale];
  const fr = locale === 'fr';

  const lines = [
    `# Tom Mendy — ${content.hero.eyebrow}`,
    '',
    `> ${content.hero.title} ${content.hero.intro}`,
    '',
    `- **${fr ? 'Disponibilité' : 'Availability'}**: ${content.hero.availability}`,
    `- **URL**: https://tom-mendy.com/${locale}/`,
    `- **Email**: contact@tom-mendy.com`,
    `- **GitHub**: https://github.com/Tom-Mendy`,
    `- **LinkedIn**: https://linkedin.com/in/tom-mendy`,
    `- **CV (PDF)**: https://tom-mendy.com/downloads/Tom-Mendy-CV-2027.pdf`,
    '',
    `## ${fr ? 'Chiffres clés' : 'Key figures'}`,
    '',
    ...content.metrics.map(m => `- **${m.value}** — ${m.label}`),
    '',
    `## ${content.projects.eyebrow}: ${content.projects.title}`,
    '',
    content.projects.intro,
    '',
    ...content.projects.items.flatMap(project => [
      `### ${project.name} (${project.eyebrow})`,
      project.description,
      `- **Stack**: ${project.tags.join(', ')}`,
      ...(project.caseStudy ? [`- **${content.projects.read}**: https://tom-mendy.com${project.caseStudy}`] : []),
      ...(project.repository ? [`- **${content.projects.source}**: ${project.repository}`] : []),
      ...(project.visibilityNote ? [`- **${fr ? 'Visibilité' : 'Visibility'}**: ${project.visibilityNote}`] : []),
      ...(project.workflow ? project.workflow.map(w => `  - **${w.label}**: ${w.detail}`) : []),
      '',
    ]),
    `## ${content.experience.eyebrow}`,
    '',
    ...content.experience.items.flatMap(job => [
      `### ${job.company} — ${job.role} (${job.period}${job.status ? ` · ${job.status}` : ''})`,
      ...job.bullets.map(b => `- ${b}`),
      '',
    ]),
    `## ${content.skills.eyebrow}`,
    '',
    ...content.skills.groups.map(g => `- **${g.name}**: ${g.items.join(', ')}`),
    '',
    `## ${content.profile.certificationLabel} & ${content.profile.educationLabel}`,
    '',
    `- **${content.profile.certificationTitle}**: ${content.profile.certificationDetail}`,
    `- **${content.profile.educationTitle}**: ${content.profile.educationDetail}`,
    `- **${content.profile.languageLabel}**: ${content.profile.languageDetail}`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
