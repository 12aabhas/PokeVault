import { defineConfig } from 'vite';

// GitHub Pages serves this project from /PokeVault/, not from the domain root.
const pagesBase = '/PokeVault/';

export default defineConfig({
  base: pagesBase,
  plugins: [
    {
      name: 'github-pages-public-asset-paths',
      enforce: 'pre',
      transform(code, id) {
        if (id.endsWith('/src/main.js')) {
          return code
            .replaceAll('`/cards/', '`${import.meta.env.BASE_URL}cards/')
            .replaceAll("'/cards/", "import.meta.env.BASE_URL + 'cards/");
        }

        if (id.endsWith('/src/style.css')) {
          return code.replaceAll("url('/cards/", `url('${pagesBase}cards/`);
        }

        return null;
      },
      transformIndexHtml(html) {
        return html.replaceAll('src="/cards/', `src="${pagesBase}cards/`);
      }
    }
  ],
  server: {
    host: '0.0.0.0',
    // The preview is served from a per-session *.e2b.app hostname.
    allowedHosts: ['.e2b.app']
  }
});
