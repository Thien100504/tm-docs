import DefaultTheme from 'vitepress/theme'
import BotName from './BotName.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('BotName', BotName)
  },
}
