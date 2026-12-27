import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { createMemoryHistory } from 'vue-router';
import { createHead, renderSSRHead } from '@unhead/vue/server';
import App from '../App.vue';
import { createAppRouter } from '../router';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');

const routes = [
  '/',
  '/works',
  '/fluorine',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
  '/works/caption-hype',
  '/works/caption-hype/privacy',
  '/works/caption-hype/terms',
];

const SEO_PLACEHOLDER = /<!-- SEO:.*?-->/s;
const APP_ROOT = '<div id="app"></div>';

/** Tags every page needs in <head>, exactly once, for link previews and search. */
const REQUIRED_TAGS = {
  title: /<title[\s>]/g,
  description: /<meta[^>]* name="description"/g,
  canonical: /<link[^>]* rel="canonical"/g,
  'og:title': /<meta[^>]* property="og:title"/g,
  'og:description': /<meta[^>]* property="og:description"/g,
  'og:url': /<meta[^>]* property="og:url"/g,
  'og:image': /<meta[^>]* property="og:image"/g,
  'twitter:card': /<meta[^>]* name="twitter:card"/g,
};

/** Mark SSR head tags with `data-prerendered` so main.ts removes them once Vue takes over. */
const markPrerendered = (headTags: string) =>
  headTags.replace(/<(title|meta|link|script)\b/g, '\n  <$1 data-prerendered').trim();

const assertHeadTags = (route: string, html: string) => {
  const [head, body] = html.split('</head>');
  for (const [name, pattern] of Object.entries(REQUIRED_TAGS)) {
    const inHead = head.match(pattern)?.length ?? 0;
    const inBody = body.match(pattern)?.length ?? 0;
    if (inHead !== 1 || inBody !== 0) {
      throw new Error(`${route}: expected one ${name} tag in <head>, found ${inHead} there and ${inBody} in <body>`);
    }
  }
  const image = head.match(/property="og:image" content="https?:\/\/[^/"]+([^"]+)"/)?.[1];
  if (!image || !fs.existsSync(path.join(distDir, decodeURIComponent(image)))) {
    throw new Error(`${route}: share image ${image} does not exist`);
  }
};

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
if (!SEO_PLACEHOLDER.test(template) || !template.includes(APP_ROOT)) {
  throw new Error('index.html is missing the SEO comment or the empty #app element');
}

for (const route of routes) {
  const app = createSSRApp(App);
  const head = createHead();
  const router = createAppRouter(createMemoryHistory());

  app.use(head);
  app.use(router);

  await router.push(route);
  await router.isReady();

  const body = await renderToString(app);
  const { headTags } = renderSSRHead(head);
  const markedHead = markPrerendered(headTags);

  // Replacer functions: `$` in page text must not be read as a pattern.
  const html = template
    .replace(SEO_PLACEHOLDER, () => markedHead)
    .replace(APP_ROOT, () => `<div id="app">${body}</div>`);
  assertHeadTags(route, html);

  const outDir = path.join(distDir, route);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html);
  console.log(`Prerendered ${route}`);
}
