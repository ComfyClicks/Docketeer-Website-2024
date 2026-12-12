import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [{
    name: 'prerender-development-page',
    handleHotUpdate({ file, server }) {
      if (file.startsWith(`${server.config.root}/src/`)) {
        server.moduleGraph.invalidateAll();
        server.ws.send({ type: 'full-reload' });
        return [];
      }
    },
    transformIndexHtml: {
      order: 'pre',
      async handler(html, context) {
        if (!context.server) return html;
        const { render } = await context.server.ssrLoadModule('/src/render-page.ts');
        return html.replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`);
      },
    },
  }],
});
