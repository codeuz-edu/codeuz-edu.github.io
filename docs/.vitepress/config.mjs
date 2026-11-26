import { defineConfig } from 'vitepress'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

// The organization site, served at https://codeuz-edu.github.io/. Each course is its own
// repository, and GitHub Pages serves it under /<repository>/, so this site only links to them.
// Do not give a page or folder here the name of a course repository: the course site takes
// over that path. The page's heading is in docs/index.md, the course list in courses.json.
//
// VitePress builds the site, but with this site's own theme (theme/Layout.vue), not the
// documentation theme the course sites use.
const base = process.env.SITE_BASE || '/'
const SITE = 'https://codeuz-edu.github.io/'
const description = 'codeuz özbek tilidagi taʼlim loyihasi. Loyihaning barça darsliklari bir joyda.'

// The course list. The home page shows it; the structured data, robots.txt and llms.txt below are
// made from it, so a new course goes in here only.
const tracks = JSON.parse(readFileSync(new URL('./courses.json', import.meta.url), 'utf-8'))
const courses = tracks.flatMap(track => track.courses)
// A course site's address is the first folder of its link: .../python-tutorials/uz/ -> .../python-tutorials/
const courseSites = [...new Set(courses.map(course => SITE + new URL(course.link).pathname.split('/')[1] + '/'))]

// VitePress has no `author` option (unlike Jekyll's _config.yml), so the author goes into the
// page head below: <meta name="author"> for the name, <link rel="author"> for the author's page.
// It is also in themeConfig, for the theme to show if it ever needs to.
const author = { name: 'Yakhyokhuja Valikhujaev', link: 'https://yakhyo.github.io/' }

// schema.org for search engines and AI tools: the organisation, its author, this website and the
// courses it lists. The course sites name the same organisation by its @id (seo.mjs in each).
const organizationId = SITE + '#organization'
const personId = author.link + '#person'
const structuredData = {
 '@context': 'https://schema.org',
 '@graph': [
  { '@type': 'Organization', '@id': organizationId, name: 'codeuz', url: SITE, logo: SITE + 'icon.png', sameAs: ['https://github.com/codeuz-edu', 'https://youtube.com/@codeuz'] },
  { '@type': 'Person', '@id': personId, name: author.name, url: author.link },
  { '@type': 'WebSite', '@id': SITE + '#website', name: 'codeuz', url: SITE, description, inLanguage: 'uz', publisher: { '@id': organizationId }, author: { '@id': personId } },
  {
   '@type': 'ItemList', name: 'codeuz darsliklari',
   itemListElement: courses.map((course, index) => ({
    '@type': 'ListItem', position: index + 1,
    item: { '@type': 'Course', name: course.name, description: course.text, url: course.link, inLanguage: course.inLanguage, provider: { '@id': organizationId } }
   }))
  }
 ]
}

// Crawlers read robots.txt only at the root of an address, and every course site shares this one,
// so this file speaks for all of them: everything may be crawled, and here are all the sitemaps.
const robots = [
 '# codeuz-edu.github.io serves this home page and every codeuz course site, each from its own',
 '# repository at /<repository>/. Crawlers read robots.txt only here, so it covers all of them.',
 '# Made by docs/.vitepress/config.mjs from courses.json.',
 'User-agent: *',
 'Allow: /',
 '',
 `Sitemap: ${SITE}sitemap.xml`,
 ...courseSites.map(site => `Sitemap: ${site}sitemap.xml`)
].join('\n') + '\n'

// llms.txt (llmstxt.org): a plain list of the courses for AI tools. A proposal, not a standard;
// it costs nothing to keep.
const llms = [
 '# codeuz',
 '',
 '> codeuz is an education project in Uzbek ("codeuz özbek tilidagi taʼlim loyihasi"). It publishes interactive courses in programming and physics. Each course is its own website, with lessons, examples that run in the browser, and exercises.',
 '',
 `Author: ${author.name} (${author.link}). Source code: https://github.com/codeuz-edu`,
 '',
 ...tracks.flatMap(track => [
  `## ${track.title} (${track.en})`,
  '',
  ...track.courses.map(course => `- [${course.name}](${course.link}): ${course.text} ${course.size}; ${course.languages}.`),
  ''
 ])
].join('\n')

export default defineConfig({
 lang: 'uz',
 title: 'codeuz',
 description,
 base, outDir: '../dist',
 sitemap: { hostname: SITE },
 // Light or dark: the system setting until the visitor uses the switch in the header, then their
 // choice, kept in the browser. VitePress sets the `dark` class on <html> before the page paints.
 appearance: true,
 head: [
  ['link', { rel: 'icon', href: `${base}favicon.svg` }],
  ['meta', { name: 'author', content: author.name }],
  ['link', { rel: 'author', href: author.link }],
  // Link previews (Open Graph, Twitter card). The image is drawn from
  // codeuz-edu/.github brand/github/preview/codeuz-edu.github.io.json.
  ['meta', { property: 'og:type', content: 'website' }],
  ['meta', { property: 'og:site_name', content: 'codeuz' }],
  ['meta', { property: 'og:locale', content: 'uz_UZ' }],
  ['meta', { property: 'og:image', content: SITE + 'og-image.png' }],
  ['meta', { property: 'og:image:width', content: '1200' }],
  ['meta', { property: 'og:image:height', content: '600' }],
  ['meta', { property: 'og:image:alt', content: 'codeuz özbek tilidagi taʼlim loyihasi' }],
  ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
  ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
  ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@800&display=swap' }]
 ],
 // The home page's own address, title and description for search and link previews, and the
 // structured data. The 404 page gets none of these.
 transformHead({ pageData, description }) {
  if (pageData.relativePath !== 'index.md') return []
  return [
   ['link', { rel: 'canonical', href: SITE }],
   ['meta', { property: 'og:url', content: SITE }],
   ['meta', { property: 'og:title', content: pageData.frontmatter.home?.title || 'codeuz' }],
   ['meta', { property: 'og:description', content: description }],
   ['script', { type: 'application/ld+json' }, JSON.stringify(structuredData)]
  ]
 },
 buildEnd(siteConfig) {
  writeFileSync(join(siteConfig.outDir, 'robots.txt'), robots)
  writeFileSync(join(siteConfig.outDir, 'llms.txt'), llms)
 },
 // Read by theme/Layout.vue (header links, 404 page) and theme/CodeuzHome.vue (tracks).
 themeConfig: {
  author,
  tracks,
  links: [
   // `icon` names the footer icon in theme/Layout.vue.
   { text: 'GitHub', link: 'https://github.com/codeuz-edu', icon: 'github' },
   { text: 'YouTube', link: 'https://youtube.com/@codeuz', icon: 'youtube' }
  ],
  appearanceLabel: 'Rang rejimini özgartiriş',
  // GitHub Pages shows the 404 page for every unknown address on codeuz-edu.github.io,
  // including mistyped course addresses.
  notFound: { title: 'Sahifa topilmadi', text: 'Bu manzilda sahifa yöq. Balki u köçirilgandir.', link: 'Boş sahifaga' }
 }
})
