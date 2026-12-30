import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicIndexPath = path.resolve(__dirname, 'public/index.html');

function publicIndexPlugin() {
  return {
    name: 'serve-public-index',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split('?')[0];
        const accept = req.headers.accept || '';
        const wantsHtml =
          !accept || accept.includes('text/html') || accept.includes('*/*');
        if (
          req.method === 'GET' &&
          wantsHtml &&
          url &&
          !url.startsWith('/@') &&
          !url.startsWith('/src/') &&
          !url.startsWith('/node_modules/') &&
          (url === '/' || url === '/index.html' || !path.extname(url))
        ) {
          try {
            const rawHtml = fs.readFileSync(publicIndexPath, 'utf-8');
            const html = await server.transformIndexHtml(req.url, rawHtml);
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html');
            res.end(html);
            return;
          } catch (err) {
            next(err);
            return;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), publicIndexPlugin()],
  build: {
    rollupOptions: {
      input: publicIndexPath,
    },
  },
});
