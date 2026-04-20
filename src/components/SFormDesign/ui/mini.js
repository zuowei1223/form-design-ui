import SAlert from './alert'
import SDivider from './divider'
import SHtml from './html'
import SText from './text'

const components = [SAlert, SDivider, SHtml, SText]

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

export {
  SAlert,
  SDivider,
  SHtml,
  SText
}

export default { install }

