import Vue from 'vue'
import Sui from './ui'
import SFormDesign from './design/index'

Vue.use(Sui)

// import SIcon from '@/components/SIcon'
// Vue.use(SIcon)

const components = [SFormDesign]

const install = function(Vue) {
  if (install.installed) return
  install.installed = true

  components.map(component => {
    Vue.component(component.name, component)
  })
}

if (typeof window !== 'undefined' && window.Vue) {
  install(window.Vue)
}

// 这里可以用es6的解构语法导入组件
export {
  SFormDesign
}

// 这里默认导入全部组件
export default {
  install,
  SFormDesign
}
