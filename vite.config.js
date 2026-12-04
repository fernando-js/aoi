import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { defineConfig } from 'vite';
import App from './src/App.jsx';
import { clinica } from './src/config.js';

const siteUrl = `https://${clinica.dominio}/`;

export default defineConfig({
  appType: 'mpa',
  build: { modulePreload: { polyfill: false } },
  plugins: [{
    name: 'aoi-html-estatico',
    transformIndexHtml(html) {
      return {
        html: html.replace('<!-- conteúdo AOI -->', () => renderToStaticMarkup(createElement(App))),
        tags: [
          { tag: 'link', attrs: { rel: 'canonical', href: siteUrl }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:url', content: siteUrl }, injectTo: 'head' },
        ],
      };
    },
  }],
});
