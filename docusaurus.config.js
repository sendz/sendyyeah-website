// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion
require("dotenv").config();

 const {themes} = require('prism-react-renderer');
 const lightTheme = themes.github;
 const darkTheme = themes.dracula;
 const recentPostsPlugin = require('./plugins/recent-posts');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Sendy',
  tagline: 'Web frontend developer and mechanical keyboard maker based in Indonesia.',
  favicon: 'img/favicon.ico',

  url: 'https://sendyyeah.com',
  baseUrl: '/',

  organizationName: 'sendz',
  projectName: 'sendyyeah-website',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  customFields: {
    gtmId: process.env.GOOGLE_TAG_MANAGER_ID,
    turnstileSiteKey:
      process.env.TURNSTILE_SITE_KEY || process.env.TURNSTILE_KEY || '',
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
        },
        blog: {
          showReadingTime: true,
          blogSidebarCount: 5,
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
      image: 'img/social-card.jpg',
      metadata: [
        { name: 'author', content: 'Sendy Aditya Suryana' },
        {
          name: 'keywords',
          content:
            'Sendy Aditya Suryana, frontend developer, web developer, mechanical keyboards, keyboard designer, Indonesia, Gojek, Keyboard Kasep',
        },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Sendy' },
        { name: 'twitter:site', content: '@sendyyeah' },
        { name: 'twitter:creator', content: '@sendyyeah' },
      ],
      navbar: {
        title: 'Sendy',
        // logo: {
        //   alt: 'Site Logo',
        //   src: 'img/logo.svg',
        // },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Tutorial',
          },
          {
            type: 'dropdown',
            label: 'Works',
            position: 'left',
            items: [
              {
                label: 'Euy 40 Keyboard',
                to: '/euy-keyboard',
              },
              {
                label: 'Euis 40 Keyboard',
                to: '/euis-keyboard',
              }
            ]
          },
          {to: '/blog', label: 'Blog', position: 'left'},
          {
            to: '/the-lazy-projects',
            label: 'The Lazy Projects',
            position: 'left',
          },
          {
            to: '/about',
            label: 'About'
          }
        ],
      },
      footer: {
        style: 'light',
        links: [
          {
            title: 'Explore',
            items: [
              {
                label: 'Tutorial',
                to: '/docs/intro',
              },
              {
                label: 'Blog',
                to: '/blog',
              },
              {
                label: 'The Lazy Projects',
                to: '/the-lazy-projects',
              },
              {
                label: 'About',
                to: '/about',
              },
            ],
          },
          {
            title: 'Elsewhere',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/sendz',
              },
              {
                label: 'Twitter',
                href: 'https://twitter.com/sendyyeah',
              },
              {
                label: 'Discord',
                href: 'https://discord.gg/5MQxgv6U',
              },
              {
                label: 'Email',
                href: 'mailto:sendy.a.suryana@gmail.com',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Sendy. Built with Docusaurus.`,
      },
      prism: {
        additionalLanguages: ['bash', 'diff', 'json'],
        theme: lightTheme,
        darkTheme: darkTheme,
      },
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 5,
      },
    }),

    plugins: [
      recentPostsPlugin,
      async function myPlugin(context, options) {
        return {
          name: "docusaurus-tailwindcss",
          configurePostCss(postcssOptions) {
            // Appends TailwindCSS and AutoPrefixer.
            postcssOptions.plugins.push(require("tailwindcss"));
            postcssOptions.plugins.push(require("autoprefixer"));
            return postcssOptions;
          },
        };
      },
    ],
};

module.exports = config;
