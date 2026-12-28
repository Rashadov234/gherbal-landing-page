import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * The page is served at /en/ and /ar/. After a build, copy index.html into dist/en and dist/ar,
 * so both addresses work on any static host without server rewrites.
 * ("/" itself opens the page too, which then switches the address to /en/.)
 */
function languageFolders() {
  let outDir;
  return {
    name: 'language-folders',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      for (const lang of ['en', 'ar']) {
        mkdirSync(resolve(outDir, lang), { recursive: true });
        copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, lang, 'index.html'));
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), languageFolders()],
});
