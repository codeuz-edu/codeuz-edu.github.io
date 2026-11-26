<script setup>
// The landing page: a short line, then every course as one row of a list. The heading and the line
// come from the frontmatter of docs/index.md, the courses from docs/.vitepress/courses.json
// (passed in as themeConfig.tracks).
import { computed } from 'vue'
import { useData } from 'vitepress'

const { frontmatter, theme } = useData()
const home = computed(() => frontmatter.value.home)
const pad = n => String(n).padStart(2, '0')
// The word "codeuz" in the heading takes the logo's colors: "code" in the text color, "uz" in blue.
const titleParts = computed(() => home.value.title.split(/(codeuz)/).filter(Boolean))
</script>

<!-- The course sites share this site's address (codeuz-edu.github.io), so VitePress would open their
     links as pages of this site and show "not found". target="_self" makes them ordinary links. -->
<template>
 <div class="home">
  <section class="intro">
   <h1><template v-for="(part, i) in titleParts" :key="i"><span v-if="part === 'codeuz'" class="brand-name">code<span class="brand-uz">uz</span></span><template v-else>{{ part }}</template></template></h1>
   <p>{{ home.lead }}</p>
  </section>

  <section v-for="track in theme.tracks" :key="track.id" class="track" :aria-labelledby="track.id">
   <h2 :id="track.id">{{ track.title }}</h2>
   <ol>
    <li v-for="course in track.courses" :key="course.link">
     <a class="course" :href="course.link" target="_self">
      <span class="course-step">{{ course.step ? pad(course.step) : '' }}</span>
      <span class="course-main">
       <span class="course-name">{{ course.name }}</span>
       <span class="course-text">{{ course.text }}</span>
      </span>
      <span class="course-meta"><span>{{ course.size }}</span><span>{{ course.languages }}</span></span>
      <span class="course-arrow" aria-hidden="true">→</span>
     </a>
    </li>
   </ol>
  </section>
 </div>
</template>

<style scoped>
.intro { padding-top: 64px; }
.intro h1 { max-width: 16em; font-size: 48px; line-height: 1.1; font-weight: 600; letter-spacing: -.035em; text-wrap: balance; }
.brand-name { white-space: nowrap; }
.brand-uz { color: var(--accent); }
.intro p { margin-top: 20px; max-width: 34em; font-size: 18px; line-height: 1.6; color: var(--text-2); }

.track { margin-top: 80px; }
.track + .track { margin-top: 56px; }
h2 { padding-bottom: 12px; font-size: 13px; line-height: 1.5; font-weight: 500; color: var(--text-3); }
ol { list-style: none; }
li { border-top: 1px solid var(--line); }
li:last-child { border-bottom: 1px solid var(--line); }

/* One row: number, name over one line of text, size and languages, arrow. The columns line up
   on the first line's baseline. */
.course { display: grid; grid-template-columns: 40px minmax(0, 1fr) auto 24px; gap: 6px 24px; align-items: baseline; padding: 24px 0; }
.course-step { font: 800 14px/1 'JetBrains Mono', ui-monospace, monospace; color: var(--text-3); }
.course-main { display: flex; flex-direction: column; gap: 4px; }
.course-name { font-size: 22px; line-height: 1.3; font-weight: 600; letter-spacing: -.015em; }
.course-text { font-size: 15px; line-height: 1.6; color: var(--text-2); }
.course-meta { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; font-size: 14px; line-height: 1.5; color: var(--text-3); white-space: nowrap; }
.course-arrow { font-size: 18px; color: var(--text-3); }
.course-step, .course-name, .course-arrow { transition: color .2s, transform .2s; }
.course:hover .course-step, .course:hover .course-name, .course:hover .course-arrow { color: var(--accent); }
.course:hover .course-arrow { transform: translateX(4px); }

@media (max-width: 640px) {
 .intro { padding-top: 32px; }
 .intro h1 { font-size: 34px; }
 .intro p { font-size: 17px; }
 .track { margin-top: 56px; }
 .course { grid-template-columns: 28px minmax(0, 1fr) 20px; gap: 8px 12px; }
 .course-name { font-size: 20px; }
 /* Size and languages move under the text, on one line. */
 .course-meta { grid-column: 2; grid-row: 2; flex-direction: row; flex-wrap: wrap; align-items: baseline; gap: 0; white-space: normal; }
 .course-meta span + span::before { content: '·'; margin: 0 6px; }
 .course-arrow { grid-column: 3; grid-row: 1; }
}
@media (prefers-reduced-motion: reduce) {
 .course-step, .course-name, .course-arrow { transition: none; }
}
</style>
