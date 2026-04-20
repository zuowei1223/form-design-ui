import { ITEM_LABEL_WIDTH, ITEM_SPAN } from '@/components/SFormDesign/config/Constants';

export const DatePicker = {
  __config__: {
    layout: 'formItemLayout',
    tag: 'el-date-picker',
    tagKey: 'date-picker',
    label: '日期',
    tagIcon: 'date-picker.png',
    tagIconSmall: 'date',
    isRender: true,
    showLabel: true,
    flex: true,
    span: ITEM_SPAN,
    labelWidth: ITEM_LABEL_WIDTH,
    valueProvide: null,
    valueType: 'static',
    defaultValue: undefined,
    valueFormula: null,
    valueFormulaShow: null,
    refComponentModel: null,
    refComponentField: null,
    refInitMode: 'init'
  },
  isFormField: true,
  name: '',
  type: 'date',
  format: 'YYYY-MM-DD',
  size: 'mini',
  behavior: 'NORMAL',
  readonly: false,
  disabled: false,
  hidden: false,
  border: false,
  clearable: true,
  placeholder: '请选择',
  returnType: 'date',
  hasClear: true,
  disabledDate: {
    type: '',
    start: null,
    end: null,
    customScript: null
  },
  style: { width: '100%' },
  __field__: {},
  __slot__: {
    prepend: '',
    append: ''
  },
  events: {},
  __validator__: {
    required: {
      enabled: false,
      errorMessage: ''
    },
    custom: {
      enabled: false,
      code: '',
      errorMessage: ''
    }
  }
};

export const DisabledDateTypeList = [
  {
    value: '',
    label: '无限制'
  },
  {
    value: 'after',
    label: '可选今天之后（含今天）'
  },
  {
    value: 'before',
    label: '可选今天之前（含今天）'
  },
  {
    value: 'range',
    label: '不可选区间（含开始和结束）'
  },
  {
    value: 'custom',
    label: '自定义'
  }
];

export const DateFormatList = [
  {
    value: 'YYYY',
    label: 'YYYY',
    elFormat: "yyyy",
    type: 'year'
  },
  {
    value: 'YYYY年',
    label: 'YYYY年',
    elFormat: "yyyy年",
    type: 'year'
  },
  {
    value: 'YYYY-MM',
    label: 'YYYY-MM',
    elFormat: "yyyy-MM",
    type: 'month'
  },
  {
    value: 'YYYY年MM月',
    label: 'YYYY年MM月',
    elFormat: "yyyy年MM月",
    type: 'month'
  },
  {
    value: 'YYYY-MM-DD',
    label: 'YYYY-MM-DD',
    elFormat: "yyyy-MM-dd",
    type: 'date'
  },
  {
    value: 'YYYY年MM月DD日',
    label: 'YYYY年MM月DD日',
    elFormat: "yyyy年MM月dd日",
    type: 'date'
  },
  {
    value: 'YYYY-MM-DD HH:mm',
    label: 'YYYY-MM-DD HH:mm',
    elFormat: "yyyy-MM-dd HH:mm",
    type: 'datetime'
  },
  {
    value: 'YYYY年MM月DD日HH时mm分',
    label: 'YYYY年MM月DD日HH时mm分',
    elFormat: "yyyy年MM月dd日HH时mm分",
    type: 'datetime'
  },
  {
    value: 'YYYY-MM-DD HH:mm:ss',
    label: 'YYYY-MM-DD HH:mm:ss',
    elFormat: "yyyy-MM-dd HH:mm:ss",
    type: 'datetime'
  },
  {
    value: 'YYYY年MM月DD日HH时mm分ss秒',
    label: 'YYYY年MM月DD日HH时mm分ss秒',
    elFormat: "yyyy年MM月dd日HH时mm分ss秒",
    type: 'datetime'
  },
  {
    value: 'YYYY 第 WW 周',
    label: 'yyyy 第 WW 周',
    elFormat: "yyyy 第 WW 周",
    type: 'week'
  },
  {
    value: 'HH:mm',
    label: 'HH:mm',
    elFormat: "HH:mm",
    type: 'time'
  }
]

export default DatePicker;
