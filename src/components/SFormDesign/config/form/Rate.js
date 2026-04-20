import { ITEM_LABEL_WIDTH, ITEM_SPAN } from '@/components/SFormDesign/config/Constants';

export default {
  __config__: {
    layout: 'formItemLayout',
    tag: 'el-rate',
    tagKey: 'rate',
    label: '评分',
    tagIcon: 'rate.png',
    tagIconSmall: 'rate',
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
  type: 'rate',
  size: 'mini',
  max: 5,
  behavior: 'NORMAL',
  readonly: false,
  disabled: false,
  hidden: false,
  allowHalf: false,
  showText: false,
  showScore: false,
  style: { width: '100%' },
  events: {},
  __field__: {},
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
}
