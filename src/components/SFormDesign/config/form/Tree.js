import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";

const Tree = {
  __config__: {
    layout: 'treeLayout',
    tag: 'el-tree',
    tagKey: 'tree',
    label: '树',
    tagIcon: 'tree.png',
    tagIconSmall: 'tree-table',
    span: 24,
    children: []
  },
  __field__: [],
  __columns__: [],
  size: 'mini',
  isTree: false,
  showLine: false,
  editable: false,
  draggable: false,
  selectable: false,
  checkable: false,
  multiple: false,
  checkStrictly: false,
  checkedStrategy: 'all',

  treeProps: {
    idField: 'id',
    treeField: 'name',
    isExpandAll: true,
    isServerTree: true,
    parentField: 'parent_id',
    childrenField: 'children'
  },

  actions: {
    loadData: null,
    processDataSource: null,
    getExpandedKeys: null,
    getSelectedKeys: null,
    getCheckedKeys: null
  },
  sorts: [],
  dataSource: {
    data: '[]',
    scriptCode: ''
  },
  events: {
    // onFetchData: null,
    // onCellDataChange: null,
    // onRowClick: null,
    // onRowMouseEnter: null,
    // onRowMouseLeave: null,
    // onResizeChange: null
  },
  contentStyleProp: ContentStyle,
  style: { width: '100%' },
  __associate_form__: {},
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

export default Tree
