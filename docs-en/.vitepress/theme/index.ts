import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import EditorialMasthead from '../../../shared/editorial/EditorialMasthead.vue'
import EditorialFooter from '../../../shared/editorial/EditorialFooter.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      // 报刊报头（仅首页）
      'layout-top': () => h(EditorialMasthead),
      // 报刊页脚
      'layout-bottom': () => h(EditorialFooter)
    })
  }
}
