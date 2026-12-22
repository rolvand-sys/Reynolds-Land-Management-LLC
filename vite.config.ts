import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  const isGhDocs = process.env.BUILD_GH_DOCS === '1';

  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'gh-pages-helpers',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const outDir = path.resolve(__dirname, isGhDocs ? 'docs' : 'dist');
          if (!fs.existsSync(outDir)) {
            return;
          }

          // Remove any leftover template folders inside the output directory
          for (const staleDir of ['assets/aistudio', 'assets/dls', 'assets/cflc', 'assets/krlm', 'assets/jsm']) {
            const target = path.join(outDir, staleDir);
            if (fs.existsSync(target)) {
              fs.rmSync(target, {recursive: true, force: true});
            }
          }

          if (isGhDocs) {
            fs.writeFileSync(path.join(outDir, '.nojekyll'), '');
            const indexHtml = path.join(outDir, 'index.html');
            const notFoundHtml = path.join(outDir, '404.html');
            if (fs.existsSync(indexHtml)) {
              fs.copyFileSync(indexHtml, notFoundHtml);
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      outDir: isGhDocs ? 'docs' : 'dist',
      emptyOutDir: true,
      minify: 'esbuild',
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/react-dom')) return 'vendor-react-dom';
            if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) {
              return 'vendor-react';
            }
            if (
              id.includes('node_modules/motion') ||
              id.includes('node_modules/framer-motion') ||
              id.includes('node_modules/motion-dom') ||
              id.includes('node_modules/motion-utils')
            ) {
              return 'vendor-motion';
            }
            if (id.includes('node_modules/lucide-react')) return 'vendor-icons';
            if (id.includes('/src/data/')) return 'app-data';
            return undefined;
          },
        },
      },
    },
    server: {
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
