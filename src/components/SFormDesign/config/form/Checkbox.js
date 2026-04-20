import { ITEM_LABEL_WIDTH, ITEM_SPAN } from '@/components/SFormDesign/config/Constants';

export default {
  __config__: {
    layout: 'formItemLayout',
    tag: 'el-checkbox-group',
    tagKey: 'checkbox',
    label: '多选',
    tagIcon: 'checkbox.png',
    tagIconSmall: 'checkbox',
    isRender: true,
    showLabel: true,
    flex: true,
    span: ITEM_SPAN,
    labelWidth: ITEM_LABEL_WIDTH,
    labelField: 'label',
    valueField: 'id',
    dataSource: {
      name: 'static',
      code: ''
    },
    valueProvide: null,
    valueType: 'static',
    defaultValue: [],
    valueFormula: null,
    valueFormulaShow: null,
    refComponentModel: null,
    refComponentField: null,
    refInitMode: 'init'
  },
  isFormField: true,
  name: '',
  type: 'checkgroup',
  size: 'mini',
  behavior: 'NORMAL',
  readonly: false,
  disabled: false,
  hidden: false,
  border: false,
  shape: 'default',
  ellipsis: 0,
  style: { width: '100%' },
  __field__: {},
  __slot__: {
    prepend: '',
    append: '',
    options: [
      {
        id: 1,
        value: 'item_1',
        label: '选项一'
      }
    ]
  },
  events: {},
  __validator__: {
    required: {
      enabled: false,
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
