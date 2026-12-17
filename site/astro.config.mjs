import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  devToolbar: { enabled: false },
  base: process.env.BASE_PATH || '/',
  site: 'https://dejtesimasaz.cz',
  vite: { plugins: [tailwindcss()] },
});
