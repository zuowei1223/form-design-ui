import SAlert from './index.vue'

SAlert.install = function(Vue) {
  Vue.component(SAlert.name, SAlert)
}

export default SAlert
