import { ITEM_SPAN } from "@/components/SFormDesign/config/Constants";

export const Dashboard = {
  __config__: {
    layout: 'dashboardLayout',
    tag: 'dashboard',
    tagKey: 'dashboard',
    label: '首页',
    tagIcon: 'lt-components.png',
    tagIconSmall: 'lt-components',
    span: ITEM_SPAN,
    flex: false,
    children: []
  },
  headerConf: {
    showHeader: true,
    title: '首页',
    welcome: '欢迎您，'
  }
}

export default Dashboard
