import { ITEM_LABEL_WIDTH, ITEM_SPAN } from '@/components/SFormDesign/config/Constants';

export const TableField = {
  __config__: {
    layout: 'tableFieldLayout',
    tag: 'table-field',
    tagKey: 'table-field',
    label: '明细',
    tagIcon: 'fm-list.svg',
    tagIconSmall: 'fm-list',
    children: [],
    isRender: true,
    showLabel: false,
    flex: true,
    span: ITEM_SPAN,
    labelWidth: ITEM_LABEL_WIDTH,
    defaultValue: []
  },
  __associate_form__: {},
  isContainer: true,
  type: 'table-field',
  behavior: 'NORMAL',
  readonly: false,
  hidden: false,
  size: 'mini',
  layout: 'table',
  theme: 'border',
  showIndex: true,
  showTableHead: true,
  showSortable: true,
  showActions: true,
  addButtonText: '新增一行',
  addButtonBehavior: 'NORMAL',
  delButtonText: '删除',
  moveUpText: '上移',
  moveDownText: '下移',
  pageSize: 20,
  maxRows: 50,
  actionsColumnWidth: 200,
  enableImport: false,
  enableExport: false,
  useCustomColumnsWidth: false,
  showDeleteConfirm: true,
  actionColumn: {
    visible: true,
    actionTitle: '操作',
    actionWidth: 100,
    actionType: 'text',
    actionFixed: null,
    maxWebShownActionCount: 1,
    items: []
  },
  toolbar: {
    __config__: {},
    visible: true,
    showSearch: false,
    searchPlaceholder: '请输入',
    showCustomColumn: false,
    showCustomBarItem: false,
    items: []
  },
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

export default TableField;
