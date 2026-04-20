import { ITEM_LABEL_WIDTH, ITEM_SPAN } from '@/components/SFormDesign/config/Constants';

export default {
  __config__: {
    layout: 'formItemLayout',
    tag: 'el-radio-group',
    tagKey: 'radio',
    label: '单选',
    tagIcon: 'radio.png',
    tagIconSmall: 'radio',
    isRender: true,
    showLabel: true,
    flex: true,
    span: ITEM_SPAN,
    labelWidth: ITEM_LABEL_WIDTH,
    labelField: 'label',
    valueField: 'id',
    supportInverse: false,
    dataSource: {
      name: 'static',
      code: ''
    },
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
  type: 'radiogroup',
  size: 'mini',
  behavior: 'NORMAL',
  readonly: false,
  disabled: false,
  hidden: false,
  border: false,
  shape: 'default',
  itemDirection: 'hoz',
  useDrawerInMobile: 'popup',
  iconPositionInMobile: 'left',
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
      },
      {
        id: 2,
        value: 'item_2',
        label: '选项二'
      },
      {
        id: 3,
        value: 'item_3',
        label: '选项三'
      }
    ]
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
}
