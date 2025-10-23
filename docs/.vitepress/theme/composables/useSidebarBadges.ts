// Composable to enhance sidebar items with badge styling for counts
import { onMounted, watch } from 'vue'
import { useRoute } from 'vitepress'

export function useSidebarBadges() {
  const route = useRoute()

  const enhanceSidebar = () => {
    // Wait for sidebar to be rendered
    setTimeout(() => {
      // Find all sidebar links
      const sidebarLinks = document.querySelectorAll('.VPSidebarItem .link .text')

      sidebarLinks.forEach((linkText) => {
        if (linkText instanceof HTMLElement) {
          const text = linkText.textContent || ''

          // Match pattern: "Category Name (number)"
          const match = text.match(/^(.+?)\s*\((\d+)\)$/)

          if (match) {
            const [, categoryName, count] = match

            // Replace text with category name + badge span
            linkText.innerHTML = `${categoryName} <span class="sidebar-count-badge">${count}</span>`
          }
        }
      })
    }, 100)
  }

  onMounted(() => {
    enhanceSidebar()
  })

  // Re-run when route changes (in case sidebar updates)
  watch(() => route.path, () => {
    enhanceSidebar()
  })
}
