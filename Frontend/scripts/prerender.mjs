/**
 * Writes a static HTML file for every route after `vite build`.
 *   dist/index.html                     home
 *   dist/work/<slug>.html               case studies
 *   dist/<service>.html                 service landing pages
 * plus sitemap.xml generated from the same route list, so it can never drift.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const SITE = 'https://hamzakamran.tech';

const { render, routes } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href);

const templates = {
  index: readFileSync(resolve(dist, 'index.html'), 'utf8'),
  'project-detail': readFileSync(resolve(dist, 'project-detail.html'), 'utf8'),
  service: readFileSync(resolve(dist, 'service.html'), 'utf8'),
};

const today = new Date().toISOString().slice(0, 10);
const urls = [];

for (const r of routes()) {
  const { html, head } = render(r.url);
  let page = templates[r.template].replace('<!--app-html-->', html);
  // Helmet emits an empty <title> on pages that set none (the homepage keeps
  // its static head); only a real per-page title replaces the template's.
  const cleanHead = head.replace(/<title[^>]*><\/title>/, '').trim();
  if (cleanHead) {
    if (/<title[^>]*>[^<]+<\/title>/.test(cleanHead)) page = page.replace(/<title>[^<]*<\/title>/, '');
    page = page.replace('</head>', `${cleanHead}\n</head>`);
  }
  const file = resolve(dist, r.out);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page);
  urls.push(r.url);
  console.log(`prerendered ${r.url.padEnd(34)} ${(html.length / 1024).toFixed(0)} kB`);
}

// A real 404 page (served with a 404 status by Vercel) instead of the homepage.
{
  const { html, head } = render('/__not-found');
  writeFileSync(resolve(dist, '404.html'), templates.service.replace('<!--app-html-->', html).replace('</head>', `${head.replace(/<title[^>]*><\/title>/, '')}\n<meta name="robots" content="noindex" />\n</head>`));
}

const priority = u => (u === '/' ? '1.0' : u.startsWith('/work/') ? '0.7' : '0.9');
writeFileSync(
  resolve(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(u => `  <url>\n    <loc>${SITE}${u}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority(u)}</priority>\n  </url>`)
    .join('\n')}\n</urlset>\n`
);
rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true });
// The service template has no page of its own; every service URL is prerendered.
rmSync(resolve(dist, 'service.html'), { force: true });
console.log(`sitemap.xml: ${urls.length} urls`);
