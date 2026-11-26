// The site's own theme: a header, the page, a footer. It does not use VitePress's
// documentation theme.
import Layout from './Layout.vue'
import CodeuzHome from './CodeuzHome.vue'
import './style.css'

export default {
 Layout,
 enhanceApp({ app }) {
  app.component('CodeuzHome', CodeuzHome)
 }
}
