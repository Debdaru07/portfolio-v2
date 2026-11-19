import { defineConfig, type Plugin } from 'vite';
import { replacements } from './src/templates';

function renderContent(): Plugin {
  return {
    name: 'render-content',
    transformIndexHtml(html) {
      return html.replace(/<!--\s*@([a-z-]+)\s*-->/g, (match, key: string) => {
        const render = replacements[key];
        if (!render) throw new Error(`No template for ${match}`);
        return render();
      });
    },
  };
}

export default defineConfig({
  plugins: [renderContent()],
  server: { port: 5199, strictPort: true },
  build: { target: 'es2022', cssCodeSplit: false },
});
