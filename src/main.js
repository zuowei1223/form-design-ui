import Vue from 'vue'
import { Table as TTable, Pagination as Tpagination, Row as TRow, Col as TCol, DatePicker as TDatePicker } from 'tdesign-vue';
import 'tdesign-vue/es/style/index.css';
import Element from 'element-ui'
import zhLang from 'element-ui/lib/locale/lang/zh-CN'
import 'normalize.css/normalize.css'
import '@/styles/element-variables.scss'
import '@/styles/element-ui.scss';
import 'font-awesome/css/font-awesome.min.css';
import "@/styles/global/global.css";
import "@/styles/global/designplugin.css";
import "@/styles/global/deep.css";
import "@/styles/global/editor.preset.vision.css";
import "@/styles/global/mobile.css";
import "@/styles/global/proto.form.css";
import "@/styles/global/simulator.renderer.css";
import '@/styles/index.scss';

// 导入 SVG 图标
import '@/icons'
import '@/styles/design.scss';

// 导入表单设计右侧面板组件
import RightUI from "@/components/SFormDesign/design/rightarea/ui";

import App from './App'
import store from '@/store'
import router from '@/router'
import UIComponent from '@/components/ui/index'

Vue.use(Element, {
  size: 'small',
  locale: zhLang,
  zIndex: 3000
});

Vue.use(TTable).use(Tpagination).use(TRow).use(TCol).use(TDatePicker);

// 使用表单设计右侧面板组件
Vue.use(RightUI);

UIComponent.install(Vue);

Vue.config.productionTip = false;
Vue.config.devtools = false;

// 直接挂载应用
new Vue({
  store,
  router,
  render: h => h(App)
}).$mount('#app');
