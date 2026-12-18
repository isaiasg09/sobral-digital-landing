import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Espelha os rewrites de URL limpa do vercel.json no dev e no preview locais.
const URLS_LIMPAS = {
  '/quanto-custa-um-site': '/quanto-custa-um-site.html',
  '/site-para-dentista': '/site-para-dentista.html',
  '/site-para-barbearia': '/site-para-barbearia.html',
  '/como-colocar-empresa-no-google-maps': '/como-colocar-empresa-no-google-maps.html',
};

function reescreverUrlsLimpas(req, _res, next) {
  const [caminho, busca = ''] = req.url.split('?');
  const destino = URLS_LIMPAS[caminho.replace(/\/$/, '')];
  if (destino) req.url = busca ? `${destino}?${busca}` : destino;
  next();
}

const urlsLimpas = {
  name: 'urls-limpas',
  configureServer(server) {
    server.middlewares.use(reescreverUrlsLimpas);
  },
  configurePreviewServer(server) {
    server.middlewares.use(reescreverUrlsLimpas);
  },
};

export default defineConfig({
  plugins: [react(), urlsLimpas],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        en: resolve(__dirname, 'en/index.html'),
      },
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          motion: ['motion'],
          lenis: ['lenis'],
        },
      },
    },
  },
});
