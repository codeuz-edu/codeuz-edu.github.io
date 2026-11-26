<script setup>
import { useData, withBase } from 'vitepress'
import { siGithub, siYoutube } from 'simple-icons'

const { page, theme, isDark } = useData()
// Brand marks for the footer links, from the simple-icons package (drawn on a 24 x 24 grid).
const icons = { github: siGithub.path, youtube: siYoutube.path }
const toggleAppearance = () => { isDark.value = !isDark.value }
</script>

<template>
 <div class="site">
  <header class="wrap site-header">
   <a class="logo" :href="withBase('/')" aria-label="codeuz">
    <span class="site-brand" aria-hidden="true">code<span class="site-tld">uz</span><span class="site-cursor"></span></span>
   </a>
   <div class="site-tools">
    <nav class="site-links">
     <a v-for="item in theme.links" :key="item.link" :href="item.link">{{ item.text }}</a>
    </nav>
    <!-- Both icons are in the page; CSS shows the moon in light mode and the sun in dark mode, so the
         pre-rendered HTML is right before the scripts load. -->
    <button type="button" class="appearance" :aria-label="theme.appearanceLabel" :title="theme.appearanceLabel" @click="toggleAppearance">
     <svg class="icon-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
     <svg class="icon-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
    </button>
   </div>
  </header>

  <main class="wrap site-main">
   <section v-if="page.isNotFound" class="not-found">
    <p class="not-found-code">404</p>
    <h1>{{ theme.notFound.title }}</h1>
    <p>{{ theme.notFound.text }}</p>
    <a :href="withBase('/')">{{ theme.notFound.link }} <span aria-hidden="true">→</span></a>
   </section>
   <Content v-else />
  </main>

  <footer class="wrap site-footer">
   <span>© codeuz</span>
   <nav class="footer-icons">
    <a v-for="item in theme.links" :key="item.link" :href="item.link" :aria-label="item.text" :title="item.text">
     <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="icons[item.icon]" /></svg>
    </a>
   </nav>
  </footer>
 </div>
</template>

<style scoped>
.site { display: flex; flex-direction: column; min-height: 100vh; }
.site-main { flex: 1; }

.site-header { display: flex; align-items: center; justify-content: space-between; gap: 24px; padding-top: 32px; padding-bottom: 32px; }
.logo { display: inline-flex; color: var(--text); }
.site-brand { font-size: 24px; }
.site-tools { display: flex; align-items: center; gap: 16px; }
.site-links { display: flex; gap: 24px; }
.site-links a { font-size: 15px; font-weight: 500; color: var(--text-2); transition: color .2s; }
.site-links a:hover { color: var(--text); }

.appearance { display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; margin-right: -8px; padding: 0; border: 0; border-radius: 8px; background: none; color: var(--text-2); cursor: pointer; transition: color .2s, background-color .2s; }
.appearance:hover { color: var(--text); background: color-mix(in srgb, var(--text) 6%, transparent); }
.appearance:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.appearance svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
/* Which icon shows is set in style.css: it depends on the `dark` class on <html>, outside this component. */

.site-footer { display: flex; align-items: center; justify-content: space-between; gap: 24px; margin-top: 96px; padding-top: 20px; padding-bottom: 28px; border-top: 1px solid var(--line); font-size: 14px; color: var(--text-3); }
.footer-icons { display: flex; gap: 4px; margin-right: -8px; }
.footer-icons a { display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 8px; color: var(--text-3); transition: color .2s; }
.footer-icons a:hover { color: var(--text); }
.footer-icons svg { width: 20px; height: 20px; fill: currentColor; }

.not-found { padding: 96px 0; }
.not-found-code { font: 800 14px/1 'JetBrains Mono', monospace; color: var(--text-3); }
.not-found h1 { margin-top: 16px; font-size: 40px; line-height: 1.15; font-weight: 600; letter-spacing: -.03em; }
.not-found p:not(.not-found-code) { margin-top: 16px; font-size: 17px; line-height: 1.6; color: var(--text-2); }
.not-found a { display: inline-block; margin-top: 32px; font-weight: 500; color: var(--accent); }
.not-found a:hover { text-decoration: underline; }

@media (max-width: 640px) {
 .site-header { padding-top: 20px; padding-bottom: 20px; }
 .site-brand { font-size: 20px; }
 .site-links { gap: 16px; }
 .site-tools { gap: 8px; }
 .site-footer { margin-top: 64px; }
}
@media (prefers-reduced-motion: reduce) {
 .site-links a, .appearance, .footer-icons a { transition: none; }
}
</style>
