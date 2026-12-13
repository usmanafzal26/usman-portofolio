import { site } from '../data/site.js';

// Generated from site.url, so it can never point at the wrong domain.
export const GET = () => {
  const ai = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended'];
  const body = [
    'User-agent: *',
    'Allow: /',
    '',
    ...ai.flatMap((a) => [`User-agent: ${a}`, 'Allow: /', '']),
    `Sitemap: ${new URL('/sitemap-index.xml', site.url).href}`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
