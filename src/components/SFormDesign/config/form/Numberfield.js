import { ITEM_LABEL_WIDTH, ITEM_SPAN } from '@/components/SFormDesign/config/Constants';

export default {
  __config__: {
    layout: 'formItemLayout',
    tag: 'el-input',
    tagKey: 'numberfield',
    label: '数字输入框',
    tagIcon: 'number.png',
    tagIconSmall: 'number',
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
  type: 'number',
  size: 'mini',
  'prefix-icon': '',
  'suffix-icon': '',
  controls: false,
  precision: 0,
  groupStyle: '',
  thousandSeparator: '',
  readonly: false,
  disabled: false,
  hidden: false,
  behavior: 'NORMAL',
  placeholder: '请输入',
  maxLength: null,
  minLength: null,
  min: null,
  max: null,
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
    maxLength: {
      enabled: false,
      value: '',
      errorMessage: ''
    },
    minLength: {
      enabled: false,
      value: '',
      errorMessage: ''
    },
    min: {
      enabled: false,
      value: '',
      errorMessage: ''
    },
    max: {
      enabled: false,
      value: '',
      errorMessage: ''
    },
    custom: {
      enabled: false,
      code: '',
      errorMessage: ''
    }
  }
}
