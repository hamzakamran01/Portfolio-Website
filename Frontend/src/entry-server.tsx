import { renderToString } from 'react-dom/server';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import App from './App';
import ProjectDetail from './components/Projects/ProjectDetail';
import ServicePage from './components/Services/ServicePage';
import { getAllProjects } from './data/projects';
import { SERVICES } from './data/services';

/**
 * Build-time renderer. Every route is rendered to static HTML so search
 * engines, AI assistants and link previews read the full page without
 * running JavaScript. The browser then renders the same app over it.
 */
export interface Rendered {
  html: string;
  head: string;
}

export const routes = (): { url: string; template: 'index' | 'project-detail' | 'service'; out: string }[] => [
  { url: '/', template: 'index', out: 'index.html' },
  ...getAllProjects().map(p => ({ url: `/work/${p.id}`, template: 'project-detail' as const, out: `work/${p.id}.html` })),
  ...SERVICES.map(s => ({ url: `/${s.slug}`, template: 'service' as const, out: `${s.slug}.html` })),
];

export const render = (url: string): Rendered => {
  const ctx: { helmet?: HelmetServerState } = {};
  let node: React.ReactNode;
  if (url === '/') node = <App />;
  else if (url.startsWith('/work/')) node = <ProjectDetail slug={url.slice(6)} />;
  else node = <ServicePage slug={url.slice(1)} />;

  const html = renderToString(<HelmetProvider context={ctx}>{node}</HelmetProvider>);
  const h = ctx.helmet;
  const head = h ? [h.title.toString(), h.meta.toString(), h.link.toString(), h.script.toString()].join('\n') : '';
  return { html, head };
};
