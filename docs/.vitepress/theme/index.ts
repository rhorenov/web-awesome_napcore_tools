// .vitepress/theme/index.ts
import { h, defineComponent } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import './custom.css'
import StatsBar from './components/StatsBar.vue'
import ToolStats from './components/ToolStats.vue'
import ToolCard from './components/ToolCard.vue'
import CategoryTools from './components/CategoryTools.vue'
import CategoryGrid from './components/CategoryGrid.vue'
import { useSidebarBadges } from './composables/useSidebarBadges'

// Custom layout component that enhances sidebar with badges
const CustomLayout = defineComponent({
  setup() {
    useSidebarBadges()
  },
  render() {
    return h(DefaultTheme.Layout)
  }
})

export default {
  extends: DefaultTheme,
  Layout: CustomLayout,
  enhanceApp({ app, router, siteData }) {
    // Register global components
    app.component('StatsBar', StatsBar)
    app.component('ToolStats', ToolStats)
    app.component('ToolCard', ToolCard)
    app.component('CategoryTools', CategoryTools)
    app.component('CategoryGrid', CategoryGrid)
  }
} satisfies Theme
