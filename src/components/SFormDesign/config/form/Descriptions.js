const descriptionsLayout = "descriptionsLayout";

const Descriptions = {
  __config__: {
    layout: descriptionsLayout,
    tag: 'el-descriptions',
    tagKey: 'descriptions',
    label: '描述列表',
    tagIcon: 'fm-descriptions.svg',
    tagIconSmall: 'fm-descriptions',
    children: []
  },
  isFormField: false,
  type: 'descriptions',
  columns: 3,
  behavior: 'NORMAL',
  readonly: false,
  hidden: false,
  border: true,
  showIndex: true,
  showActions: true,
  addButtonText: '新增一行',
  addButtonBehavior: 'NORMAL',
  delButtonText: '删除',
  events: {
    // onFetchData: null,
    // onCellDataChange: null,
    // onRowClick: null,
    // onRowMouseEnter: null,
    // onRowMouseLeave: null,
    // onResizeChange: null
  },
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

export default Descriptions;
