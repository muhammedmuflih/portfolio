import { readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

// Render the same component tree that the browser hydrates on GitHub Pages.
const server = await createServer({
  mode: 'production',
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});

try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx');
  const html = await readFile('dist/index.html', 'utf8');
  const root = '<div id="root"></div>';
  if (!html.includes(root)) throw new Error('Missing portfolio root in Vite output');
  const page = renderToString(createElement(App));
  await writeFile('dist/index.html', html.replace(root, () => `<div id="root">${page}</div>`));
} finally {
  await server.close();
}
