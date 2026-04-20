import SHtml from './index.vue'

SHtml.install = function(Vue) {
  Vue.component(SHtml.name, SHtml)
}

export default SHtml
