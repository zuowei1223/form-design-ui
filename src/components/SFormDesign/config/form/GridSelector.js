import { defaultTreeProps } from "./constants";

const GridSelector = {
  __config__: {
    layout: 'gridSelectorLayout',
    tag: 'el-table',
    tagKey: 'grid-selector',
    label: '列表选择器',
    tagIcon: 'associate.svg',
    tagIconSmall: 'associate',
    children: []
  },
  __field__: [],
  __columns__: [],
  isGrid: true,
  noPadding: true,
  loading: false,
  editable: false,
  editMode: 'cell', // cell, row, dialog
  size: 'mini',
  primaryKey: 'id',
  hasRowNumber: true,
  sorts: [],

  height: 30,
  heightUnit: 'vh',
  selected: {
    visible: true,
    width: '200',
    widthUnit: 'px',
    columns: []
  },
  // toolbar
  toolbar: {
    __config__: {},
    visible: true, // 显示隐藏整个顶部操作区块
    showTitle: false, // 显示标题
    title: '',

    showButtons: true, // 显示隐藏按钮区块：新增、编辑、删除、导入、导出等
    showButtonSize: 3,
    buttonStyle: 'icon',
    buttonItems: [],

    showSearch: true, // 显示隐藏查找框
    searchItems: [], // 筛选字段条目
    searchPlaceholder: '请输入',

    showFilterBtn: true, // 显示快速筛选

    showScenes: false, // 显示隐藏场景功能
    scenesItems: [], // 场景条目

    // 预留属性
    showCustomColumn: false,
    showCustomBarItem: false,
    showLinkBar: false,
    linkItems: []
  },
  pagingbar: {
    visible: true,
    position: 'right',
    small: false,
    size: 'mini',
    type: 'small',
    shape: 'arrow',
    pageSizes: [20, 50, 100, 200, 500, 1000, 2000, 5000],
    pageSize: 20,
    total: 100,
    pagerCount: 5,
    pageSizeSelector: 'dropdown',
    pageSizePosition: 'start',
    hideOnlyOnePage: false,
    showMiniPager: false
  },
  actionColumn: {
    visible: false,
    actionTitle: '操作',
    actionWidth: 100,
    actionType: 'text',
    actionFixed: null,
    maxWebShownActionCount: 1,
    items: []
  },
  theme: {
    theme: 'border',
    hasHeader: true,
    fixedHeader: false,
    stickyHeader: false,
    useVirtual: false,
    setLoadingComponent: false,
    setEmptyContent: false,
    maxBodyHeight: 300,
    events: {
      loadingComponent: null,
      cellProps: null,
      rowProps: null,
      emptyContent: null
    }
  },
  tree: {
    isTree: false,
    indent: 16,
    treeProps: {
      ...defaultTreeProps
    },
    events: {
      getOpenRowKeys: null,
      expandedRowRender: null,
      getExpandedColProps: null,
      onRowOpen: null
    }
  },
  treeFilter: {
    visible: false,
    isFilterTree: true,
    associatedFieldId: null,
    showHeader: true,
    header: '',
    width: 200,
    indent: 16,
    treeProps: {
      ...defaultTreeProps
    },
    events: {
      getOpenRowKeys: null,
      expandedRowRender: null,
      getExpandedColProps: null,
      onRowOpen: null
    }
  },
  summary: {
    visible: false
  },
  selection: {
    visible: true,
    mode: 'multiple',
    selectOnClickRow: false,
    events: {
      getSelectedRowKeys: null,
      onSelectionChange: null,
      onSelected: null,
      onSelectAll: null,
      getSelectionProps: null,
      getSelectionColumnProps: null,
      getSelectionTitleProps: null,
      getSelectionTitleAddons: null
    }
  },
  mobile: {
    mode: 'normal',
    expandViewMode: 'normal',
    actionsStyle: 'normal'
  },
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

export default GridSelector
