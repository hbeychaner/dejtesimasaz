import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  devToolbar: { enabled: false },
  site: 'https://www.dejtesimasaz.cz',
  vite: { plugins: [tailwindcss()] },
});
