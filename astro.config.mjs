import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://nexease.be',
  vite: {
    plugins: [tailwindcss()],
  },
});
