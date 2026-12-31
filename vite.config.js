import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function fileProtocolAndSharePlugin() {
  return {
    name: 'file-protocol-and-share',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml(html) {
      return html
        .replace(
          /<script\s+type="module"\s+crossorigin\s+src="([^"]+)"><\/script>/g,
          '<script defer src="$1"></script>'
        )
        .replace(
          /<link\s+rel="stylesheet"\s+crossorigin\s+href="([^"]+)">/g,
          '<link rel="stylesheet" href="$1">'
        )
        .replace(/<link\s+rel="modulepreload"[^>]*>\s*/g, '');
    },
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const indexPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      let html = fs.readFileSync(indexPath, 'utf8');
      const scriptMatch = html.match(/<script\s+defer\s+src="\.\/(assets\/[^"]+\.js)"><\/script>/);
      if (!scriptMatch) return;

      const jsPath = path.join(distDir, scriptMatch[1]);
      if (!fs.existsSync(jsPath)) return;

      const jsCode = fs.readFileSync(jsPath, 'utf8').replace(/<\/script/gi, '<\\/script');
      const iconPath = path.join(distDir, 'icons', 'grape-icon.svg');
      const iconDataUri = fs.existsSync(iconPath)
        ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(fs.readFileSync(iconPath, 'utf8'))}`
        : null;

      let portableHtml = html
        .replace(scriptMatch[0], '')
        .replace(/<link\s+rel="manifest"[^>]*>\s*/g, '');

      if (iconDataUri) {
        portableHtml = portableHtml.replace(/\.\/icons\/grape-icon\.svg/g, iconDataUri);
      }

      portableHtml = portableHtml.replace('</body>', `<script>${jsCode}</script>\n  </body>`);

      const shareDir = path.resolve(process.cwd(), 'compartir');
      fs.mkdirSync(shareDir, { recursive: true });
      fs.writeFileSync(path.join(shareDir, 'Las-12-Uvas-del-31.html'), portableHtml, 'utf8');
    }
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), fileProtocolAndSharePlugin()],
  esbuild: {
    drop: ['console', 'debugger']
  },
  server: {
    host: true,
    port: 5173
  },
  build: {
    target: 'es2020',
    minify: 'esbuild',
    cssMinify: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true
      }
    }
  }
});
