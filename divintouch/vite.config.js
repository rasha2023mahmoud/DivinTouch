import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url';
// performance
import { visualizer } from 'rollup-plugin-visualizer';
// https://vite.dev/config/
export default defineConfig({
  plugins: [react({
    babel: { plugins: [['babel-plugin-react-compiler', {}]] },
  }),
  // performance
  visualizer({ open: false, gzipSize: true, brotliSize: true }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  // performance
  build: {
    target: 'es2020',
    sourcemap: false,            // مش محتاجها للمستخدم العادي
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        // فصل المكتبات الثابتة في ملف vendor بيتعمله cache طويل
        manualChunks(id) {
          if (
            id.includes('/node_modules/react/') ||
            id.includes('/node_modules/react-dom/') ||
            id.includes('/node_modules/react-router-dom/') ||
            id.includes('/node_modules/react-router/')
          ) {
            return 'react';
          }

          if (id.includes('/node_modules/@tanstack/react-query/')) {
            return 'query';
          }
        },
      },
    },
  },
})
