import SFormDesign from './design/index'

// 导入样式
// import './styles/form-design.scss'

// 导出本地iconfont
import '@/assets/icons/iconfont'
import './styles/index.scss'
import './styles/home.scss'

import Vue from 'vue'
import Sui from './ui'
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

/* function setFormDesignConfig(config) {
  if (!config) {
    console.error('传入config的参数必须为对象')
    return
  }
  try {
    customComponents.title = config.title || '自义定组件'
    customComponents.list = config.list || []
    // 将自定义组件列表绑到window.$customComponentList上
    window.$customComponentList = config.list || []
    // uploadFile 配置 start
    // 配置uploadFile默认上传地址
    basicsList[10].options.action = config.uploadFile || 'http://cdn.kcz66.com/uploadFile.txt'

    // 配置uploadFile默认额外参数
    basicsList[10].options.data = JSON.stringify(config.uploadFileData || {})

    // 配置uploadFile默认name
    basicsList[10].options.fileName = config.uploadFileName || 'file'
    // 配置uploadFile默认headers
    basicsList[10].options.headers = config.uploadFileHeaders || {}
    // uploadFile 配置 end

    // uploadImage配置 start
    // 配置uploadImage默认上传地址
    basicsList[11].options.action = config.uploadImage || 'http://cdn.kcz66.com/upload-img.txt'
    // 配置uploadImage默认额外参数
    basicsList[11].options.data = JSON.stringify(config.uploadImageData || {})
    // 配置uploadFile默认name
    basicsList[11].options.fileName = config.uploadImageName || 'image'
    // 配置uploadFile默认headers
    basicsList[11].options.headers = config.uploadImageHeaders || {}
    // uploadImage配置 end

    return true
  } catch (err) {
    console.error(err)
    return false
  }
}

function setFormBuildConfig(config) {
  if (!config) {
    console.error('传入setFormBuildConfig的参数必须为对象')
    return
  }
  if (config.dynamicData) {
    window.$kfb_dynamicData = config.dynamicData
  }
} */

// 这里可以用es6的解构语法导入组件
export {
  SFormDesign
}

// 这里默认导入全部组件
export default {
  install
}
