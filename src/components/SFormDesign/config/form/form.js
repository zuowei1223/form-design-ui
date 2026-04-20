import { ContentStyle, getContentStyle } from "../ContentStyle";
import { FORM_LABEL_WIDTH, FORM_GUTTER } from '../Constants';
import defaultDatapools from "../Datapool";
import defaultSqlParams from "../SqlParams";
import { didMountDefault } from "@/components/SFormDesign/config/PageAction";
import { deepClone } from "@/components/SFormDesign/packages/utils";

export const defaultLayout = {
  mode: 'flow',
  fixedLeft: false,
  fixedWidth: '30',
  fixedUnit: '%'
}

export const defaultActions = {
  custom: false,
  buttonItems: []
}

// 表单属性【右面板】
export const formConf = {
  title: '表单',
  formRef: 'form',
  formModel: 'entity',
  formRules: 'rules',
  size: 'mini',
  labelPosition: 'right',
  labelWidth: FORM_LABEL_WIDTH,
  gutter: FORM_GUTTER,
  columns: 2,
  span: 12,
  sequenceId: 100,

  // 属性
  layoutType: 'default', // default / paper A4
  buttonPosition: 'top', // top bottom

  // 新增属性
  tagIconSmall: 'page',
  simulatorMode: 'desktop', // desktop,mobile
  dialogMode: 'default',
  isHeaderVisible: false,
  isForm: true,
  noRemove: true,
  // ----- mobile start ------
  showCreate: true,
  showCommonFunc: true,
  // ----- mobile end ------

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
  validators: [], // 公式校验
  submitProps: {
    text: "保存"
  },
  datapools: deepClone(defaultDatapools),
  dataSource: {
    isBind: false,
    data: null
  },
  sqlParams: deepClone(defaultSqlParams),
  pageJs: {
    code: didMountDefault,
    exportNames: [
      {
        type: "function",
        name: "didMount",
        description: ""
      }
    ]
  },
  events: {
    didMount: null,
    willUnmount: null,
    beforeSubmit: null,
    afterSubmit: null,
    beforeLoad: null,
    afterLoad: null
  },
  actions: deepClone(defaultActions),
  __columns__: [],
  __entity__: [],
  fetchFields: [],
  associationRules: [] // 业务提交后处理
}

export function setFormLayout(formConf, drawingList) {
  if (!formConf.layout) {
    formConf.layout = { ...defaultLayout }
  }

  switch (formConf.layout.mode) {
    case "flow":
      break
    case "border":
      break
  }
}

const defaultStyle = { height: 'calc(100% - 40px)', margin: '20px' };

export function getDocumentStyle(styleProperties) {
  return getContentStyle(styleProperties);
}

export function getFormStyle(formConf, notDesign) {
  if (!formConf) {
    return defaultStyle;
  }
  const simulatorMode = formConf && formConf.simulatorMode || 'desktop';
  const styleProp = simulatorMode === 'desktop' ? formConf.desktopProp : formConf.mobileProp;
  if (!styleProp) {
    return defaultStyle;
  }

  const contentMargin = styleProp.contentMargin || 0;
  const contentPadding = styleProp.contentPadding || 0;
  const contentBgColor = styleProp.contentBgColor || 'white';
  const bodyHeight = `calc(100% - ${contentMargin + contentPadding}px)`;
  const styleObj = {}
  if (notDesign) {
    Object.assign(styleObj, defaultStyle, {
      height: 'auto',
      'min-height': '1px',
      margin: contentMargin + 'px',
      padding: contentPadding + 'px',
      'background-color': contentBgColor
    });
  } else {
    Object.assign(styleObj, defaultStyle, {
      height: bodyHeight,
      margin: contentMargin + 'px',
      padding: contentPadding + 'px',
      'background-color': contentBgColor
    });
  }
  return styleObj;
}

export function getFormSpan(viewSize) {
  let cols = 2;
  switch (viewSize) {
    case 'x-single':
      cols = 1;
      break;
    case 'x-large':
      cols = 2;
      break;
    case 'x-middle':
      cols = 3;
      break;
    case 'x-mini':
      cols = 4;
      break;
  }
  return (24 / cols);
}
