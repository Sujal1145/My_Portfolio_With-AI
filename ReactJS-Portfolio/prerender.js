import { readFile, writeFile } from 'node:fs/promises';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

// Load the same JSX used by the browser without starting a listening server.
const vite = await createServer({
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true }
});
try {
    const { default: Portfolio } = await vite.ssrLoadModule('/src/Portfolio.jsx');
    const markup = renderToString(React.createElement(Portfolio));
    const html = await readFile('dist/index.html', 'utf8');
    if (!html.includes('<!--portfolio-->')) throw new Error('Missing portfolio placeholder');
    await writeFile('dist/index.html', html.replace('<!--portfolio-->', () => markup));
} finally {
    await vite.close();
}
