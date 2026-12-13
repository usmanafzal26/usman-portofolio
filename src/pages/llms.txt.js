import { site, nav, about, certifications } from '../data/site.js';
import { projects } from '../data/projects.js';

// A plain-text summary for AI assistants and answer engines (llms.txt convention).
export const GET = () => {
  const u = (p) => new URL(p, site.url).href;
  const strip = (s) => s.replace(/\*\*/g, '');
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    ...about.paragraphs.map(strip),
    '',
    '## Pages',
    ...nav.map((n) => `- [${n.label}](${u(n.path)}): ${n.desc}`),
    '',
    '## Projects',
    ...projects.map((p) => `- [${p.title}](${u(`/projects/${p.slug}`)}): ${p.summary}`),
    '',
    ...(certifications.some((c) => c.url)
      ? ['## Certifications', ...certifications.filter((c) => c.url).map((c) => `- [${c.name}](${c.url}) — ${c.issuer}`), '']
      : []),
    '## Contact',
    `- Email: ${site.email}`,
    `- LinkedIn: ${site.linkedin}`,
    `- GitHub: ${site.github}`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
