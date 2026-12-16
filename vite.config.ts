import { defineConfig } from 'vite';
import solid from 'vite-plugin-solid';

export default defineConfig({
  // GitHub Pages 部署在仓库子路径，ESA / 本地预览使用根路径
  base: process.env.VITE_BASE ?? '/',
  plugins: [solid()],
  server: {
    port: 5183,
    strictPort: true,
  },
});