// Generate static HTML from HTML templates, including their assets and styles.
import { cp, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

await mkdir('reports', { recursive: true });
const staging = await mkdtemp(resolve('reports/prerender-'));
try {
  await build({
    logLevel: 'warn',
    build: { ssr: 'src/render-page.ts', outDir: staging, emptyOutDir: true, emitAssets: true, copyPublicDir: false },
  });
  const { render } = await import(pathToFileURL(join(staging, 'render-page.js')).href);
  const filename = resolve('dist/index.html');
  const template = await readFile(filename, 'utf8');
  const placeholder = '<div id="root"></div>';
  if (!template.includes(placeholder)) throw new Error('Missing page root in the production HTML');
  const stylesheets = (await readdir(join(staging, 'assets'))).filter(name => name.endsWith('.css'));
  const links = template.match(/<link rel="stylesheet"[^>]*>/g);
  if (stylesheets.length !== 1 || links?.length !== 1) throw new Error('Expected one page stylesheet');
  await cp(join(staging, 'assets'), resolve('dist/assets'), { recursive: true });
  // Include styles for the static sections that are absent from the client bundle.
  const html = template.replace(links[0], `<link rel="stylesheet" crossorigin href="/assets/${stylesheets[0]}">`);
  await writeFile(filename, html.replace(placeholder, () => `<div id="root">${render()}</div>`));
  console.log('Prerendered page content into dist/index.html');
} finally {
  await rm(staging, { recursive: true, force: true });
}
