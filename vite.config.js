import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// Tachyons still has a line for old Internet Explorer that the build warns about.
const tachyonsWithoutOldIeLine = {
  name: 'tachyons-without-old-ie-line',
  enforce: 'pre',
  transform: {
    filter: { id: /tachyons.*\.css$/ },
    handler: css => ({ code: css.replace('*zoom: 1;', ''), map: null })
  }
};

export default defineConfig({
  // GitHub Pages serves the site from this subfolder.
  base: '/searchforrobofriends/',
  plugins: [react(), tachyonsWithoutOldIeLine],
  build: { outDir: 'build' },
  test: { environment: 'jsdom' }
});
