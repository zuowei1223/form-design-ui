import { ITEM_LABEL_WIDTH, ITEM_SPAN } from '../Constants'
import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";

export const Textfield = {
  __config__: {
    layout: 'formItemLayout',
    tag: 'el-input',
    tagKey: 'textfield',
    label: '输入框',
    tagIcon: 'textfield.png',
    tagIconSmall: 'fm-textfield',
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
  type: 'text',
  size: 'mini',
  'prefix-icon': '',
  'suffix-icon': '',
  'show-word-limit': false,
  maxLength: null,
  minLength: null,
  clearable: false,
  hasLimitHint: true,
  hasClear: false,
  isTrim: false,
  autoFocus: false,
  behavior: 'NORMAL',
  readonly: false,
  disabled: false,
  hidden: false,
  placeholder: '请输入',
  labelTips: 'none',
  htmlType: 'input', // input,textarea,password
  validateType: '',
  contentStyleProp: ContentStyle,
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

export default Textfield;
