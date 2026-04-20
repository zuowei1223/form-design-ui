import { deepClone } from "@/utils";
import { FORM_GUTTER, FORM_LABEL_WIDTH } from "@/components/SFormDesign/config/Constants";
import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";
import defaultDatapools from "@/components/SFormDesign/config/Datapool";

const defaultLayout = {
  mode: 'flow',
  fixedLeft: false,
  fixedWidth: '30',
  fixedUnit: '%'
}

// 表单属性【右面板】
export const mobileLayoutConf = {
  title: '移动端布局',
  formRef: 'form',
  formModel: 'entity',
  formRules: 'rules',
  size: 'mini',
  labelPosition: 'right',
  labelWidth: FORM_LABEL_WIDTH,
  gutter: FORM_GUTTER,
  columns: 1,
  span: 24,
  sequenceId: 100,

  // 新增属性
  tagIconSmall: 'page',
  simulatorMode: 'mobile', // desktop,mobile
  isHeaderVisible: false,
  isForm: true,
  noRemove: true,
  showCreate: true,

  layout: {
    ...defaultLayout
  },

  desktopProp: {
    contentMargin: 0,
    contentPadding: 0,
    contentBgColor: 'white'
  },
  mobileProp: {
    contentMargin: 0,
    contentPadding: 0,
    contentBgColor: 'white'
  },
  contentStyle: '',
  contentStyleProp: ContentStyle,
  datapools: deepClone(defaultDatapools),
  pageJs: {},
  events: {
    beforeLoad: null,
    afterLoad: null
  }
}

export const defaultMobileForm = {
  id: 'MobileLayout',
  code: 'MobileLayout',
  name: '移动端布局'
}

export default mobileLayoutConf
