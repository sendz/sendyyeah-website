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

  // Set the production url of your site here
  url: 'https://your-docusaurus-test-site.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'facebook', // Usually your GitHub org/user name.
  projectName: 'docusaurus', // Usually your repo name.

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
      // Replace with your project's social card
      image: 'img/docusaurus-social-card.jpg',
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
