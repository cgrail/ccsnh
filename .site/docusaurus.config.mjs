import { readFileSync } from 'node:fs';
import { adresse, menue } from './inhalt.mjs';

// The pull request preview sets both; see .github/workflows/website.yml.
const { VORSCHAU_PFAD, VORSCHAU_BRANCH = 'main' } = process.env;
const baseUrl = VORSCHAU_PFAD ?? '/ccsnh/';

/** @type {import('@docusaurus/types').Config} */
export default {
  title: 'Calvary Chapel Sinsheim',
  tagline: 'Vaterhaus Calvary Chapel Sinsheim',
  url: 'https://grails.de',
  baseUrl,
  noIndex: Boolean(VORSCHAU_PFAD),
  favicon: 'favicon.png',
  trailingSlash: true,
  i18n: { defaultLocale: 'de', locales: ['de'] },
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  onDuplicateRoutes: 'throw',
  markdown: {
    // Plain Markdown instead of MDX: a "<" or "{" in a text must not break the build.
    format: 'md',
    hooks: { onBrokenMarkdownLinks: 'throw', onBrokenMarkdownImages: 'throw' },
    parseFrontMatter: async (params) => {
      const result = await params.defaultParseFrontMatter(params);
      result.frontMatter = { slug: adresse(params.filePath), hide_table_of_contents: true, ...result.frontMatter };
      return result;
    },
  },
  presets: [
    ['classic', {
      blog: false,
      pages: false,
      docs: {
        path: '../Seiten',
        routeBasePath: '/',
        sidebarPath: false,
        breadcrumbs: false,
        editUrl: ({ docPath }) => encodeURI(`https://github.com/cgrail/ccsnh/edit/${VORSCHAU_BRANCH}/Seiten/${docPath}`),
      },
      theme: { customCss: './src/css/custom.css' },
    }],
  ],
  themeConfig: {
    colorMode: { disableSwitch: true },
    navbar: {
      logo: { alt: 'Vaterhaus Calvary Chapel Sinsheim', src: 'logo.png' },
      items: menue(readFileSync(new URL('../Seiten/Menue.yml', import.meta.url), 'utf8')),
    },
    footer: {
      links: [
        { label: 'Datenschutz', to: '/datenschutz/' },
        { label: 'Impressum', to: '/impressum/' },
      ],
    },
  },
};
