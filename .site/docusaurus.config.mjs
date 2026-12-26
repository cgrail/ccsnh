import { readFileSync } from 'node:fs';
import abschnitte from './abschnitte.mjs';
import { adresse, menue, predigten, termine } from './inhalt.mjs';

// The pull request preview sets both; see .github/workflows/website.yml.
const { VORSCHAU_PFAD, VORSCHAU_BRANCH = 'main' } = process.env;
const baseUrl = VORSCHAU_PFAD ?? '/ccsnh/';
const seite = (datei) => readFileSync(new URL(`../Seiten/${datei}`, import.meta.url), 'utf8');

async function podcastFeed() {
  const antwort = await fetch('https://predigten.ccsnh.de/podcast_feed.php', { signal: AbortSignal.timeout(30_000) });
  if (!antwort.ok) throw new Error(`Predigten: Der Podcast-Feed antwortet mit ${antwort.status}.`);
  return antwort.text();
}

/** @returns {Promise<import('@docusaurus/types').Config>} */
export default async () => ({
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
  customFields: { termine: termine(seite('Termine.yml')), predigten: predigten(await podcastFeed()) },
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
        rehypePlugins: [abschnitte],
        editUrl: ({ docPath }) => encodeURI(`https://github.com/cgrail/ccsnh/edit/${VORSCHAU_BRANCH}/Seiten/${docPath}`),
      },
      theme: { customCss: './src/css/custom.css' },
    }],
  ],
  themeConfig: {
    colorMode: { disableSwitch: true },
    navbar: {
      logo: { alt: 'Vaterhaus Calvary Chapel Sinsheim', src: 'logo.png' },
      items: menue(seite('Menue.yml')),
    },
    footer: {
      style: 'dark',
      links: [
        { label: 'Datenschutz', to: '/datenschutz/' },
        { label: 'Impressum', to: '/impressum/' },
      ],
    },
  },
});
