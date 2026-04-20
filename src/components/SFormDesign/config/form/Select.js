import { ITEM_LABEL_WIDTH, ITEM_SPAN } from '@/components/SFormDesign/config/Constants';
import { defaultTreeProps, defaultQueryParams } from "./constants";

export const defaultDataSource = {
  isCustom: false,
  name: 'static',
  code: ''
}

export const Select = {
  __config__: {
    layout: 'formItemLayout',
    tag: 'el-select',
    tagKey: 'select',
    label: '下拉选择',
    tagIcon: 'select.png',
    tagIconSmall: 'select',
    flex: true,
    span: ITEM_SPAN,
    labelWidth: ITEM_LABEL_WIDTH,
    isRender: true,
    showLabel: true,
    labelField: 'label',
    labelFieldList: ['label'],
    valueField: 'id',
    dataSource: {
      ...defaultDataSource
    },
    valueType: 'variable',
    defaultValue: null,
    valueFormula: null,
    valueFormulaShow: null,
    refComponentModel: null,
    refComponentField: null,
    refInitMode: 'init'
  },
  isFormField: true,
  optionMode: 'select',
  name: '',
  type: 'select',
  size: 'mini',
  placeholder: '请选择',
  behavior: 'NORMAL',
  readonly: false,
  disabled: false,
  hidden: false,
  clearable: true,
  filterable: true,
  filterLocal: true,
  multiple: false,
  autoWidth: true,
  hasSelectAll: false,
  showSearch: true,
  useDetailValue: true,
  disableOptions: false,
  notFoundContent: '',
  searchDelay: 300,
  isTree: false,
  showDialog: false,
  chooseDialogId: null,
  hasCreateBtn: false,
  treeProps: {
    ...defaultTreeProps
  },
  queryParams: {
    ...defaultQueryParams
  },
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
    custom: {
      enabled: false,
      code: '',
      errorMessage: ''
    }
  }
}

export default Select;
