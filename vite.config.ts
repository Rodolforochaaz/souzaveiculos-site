import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
    __ORIGIN__: JSON.stringify(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://souzaveiculos.vercel.app'),
  },
  build: { target: 'es2022', cssCodeSplit: true },
  ssr: { noExternal: ['motion', 'lucide-react'] },
});
