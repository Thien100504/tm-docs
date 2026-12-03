import { nextTick, watch } from 'vue'
import { inBrowser, useRoute } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import BotName from './BotName.vue'
import './custom.css'

// the page body only: moving the whole layout would shake the sticky sidebar
const PAGE_BODY = '.VPDoc .content-container, .VPHome, .VPPage'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('BotName', BotName)
  },
  setup() {
    const route = useRoute()
    // a new page fades in instead of replacing the old one in one blink
    watch(
      () => route.path,
      async () => {
        if (!inBrowser || matchMedia('(prefers-reduced-motion: reduce)').matches) return
        await nextTick()
        document.querySelectorAll(PAGE_BODY).forEach((el) =>
          el.animate(
            [
              { opacity: 0, transform: 'translateY(6px)' },
              { opacity: 1, transform: 'none' },
            ],
            { duration: 240, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' },
          ),
        )
      },
    )
  },
}
