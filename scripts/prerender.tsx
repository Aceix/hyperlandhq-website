import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from '../App';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');

const routes = [
  '/',
  '/works',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
  '/works/caption-hype',
  '/works/caption-hype/privacy',
  '/works/caption-hype/terms',
];

const SEO_PLACEHOLDER = /<!-- SEO:.*?-->/s;
const ROOT = '<div id="root"></div>';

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

/**
 * React 19 writes <title>, <meta> and <link> at the very start of its output when
 * the tree has no <head>. Link preview crawlers ignore them there, so split them
 * off. `data-prerendered` lets index.tsx remove them once React takes over.
 */
const splitHeadTags = (markup: string) => {
  const [headTags] = markup.match(/^(?:<title[^>]*>[^<]*<\/title>|<(?:meta|link)\b[^>]*>)*/)!;
  return {
    head: headTags.replace(/<(title|meta|link)\b/g, '\n  <$1 data-prerendered').trim(),
    body: markup.slice(headTags.length),
  };
};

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
if (!SEO_PLACEHOLDER.test(template) || !template.includes(ROOT)) {
  throw new Error('index.html is missing the SEO comment or the empty #root element');
}

for (const route of routes) {
  const { head, body } = splitHeadTags(
    renderToString(
      <HelmetProvider>
        <StaticRouter location={route}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    )
  );

  // Replacer functions: `$` in page text must not be read as a pattern.
  const html = template
    .replace(SEO_PLACEHOLDER, () => head)
    .replace(ROOT, () => `<div id="root">${body}</div>`);
  assertHeadTags(route, html);

  const outDir = path.join(distDir, route);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html);
  console.log(`Prerendered ${route}`);
}
