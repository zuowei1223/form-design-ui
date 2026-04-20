import { renderChildren } from "@/components/SFormDesign/config/Utils";
import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";
import { VAT_FIELDS } from "@/components/SFormDesign/config/group/VAT";
import { defaultTreeProps, defaultQueryParams } from "./constants";

const gridLayout = "gridLayout";
const gridColumnLayout = "gridColumnLayout"

export const defaultSearchFormConf = {
  visible: false,
  showSearchButton: false,
  showRows: 1,
  showCols: 2,
  items: []
}

export const quickSearchConf = {
  visible: false,
  showAuditFilter: true,
  showWorkflowFilter: false
}

export const __Grid = {
  __config__: {
    layout: gridLayout,
    tag: 'el-table',
    tagKey: 'grid',
    label: '表格',
    tagIcon: 'table.png',
    tagIconSmall: 'table',
    children: []
  },
  __field__: [],
  __columns__: [],
  isGrid: true,
  noPadding: true,
  loading: false,
  editable: true,
  editMode: 'cell', // cell, row, dialog
  size: 'mini',
  primaryKey: 'id',
  hasRowNumber: true,
  noAutoOrder: false,
  autoContentWrap: true,
  showWorkflowStatus: false,
  showAuditStatus: false,

  // 移动端配置，显示标题
  showTitle: true,

  // 移动端配置，显示详情
  showDescription: true,
  descriptionStyle: 'text',
  descriptionSplit: '',
  descriptionSplitText: '',

  sorts: [],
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
    remoteSearch: false, // 本地查询
    searchItems: [], // 筛选字段条目
    searchPlaceholder: '请输入',

    showFilterBtn: true, // 显示快速筛选

    showScenes: false, // 显示隐藏场景功能
    scenesItems: [], // 场景条目

    // 预留属性
    showCustomColumn: false,
    showCustomBarItem: false,
    showLinkBar: false,
    linkItems: [],

    // 快速查询
    quickSearch: {
      ...quickSearchConf
    },
    // 高级查询框
    searchForm: {
      ...defaultSearchFormConf
    }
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
    fieldId: null,
    __field__: {
      id: null,
      name: '',
      column_name: '',
      label: '',
      type: ''
    },
    queryParams: {
      ...defaultQueryParams
    },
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
    selectOnClickRow: true,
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
  rowStyle: {
    isCustom: false,
    styleFn: null
  },
  mergeRow: false,
  mergeRowFields: [],
  // 是否固定行号和行选择器
  fixedRowSelection: false,
  mobile: {
    mode: 'normal',
    expandViewMode: 'normal',
    actionsStyle: 'normal'
  },
  dataSource: {
    isCustom: false,
    hasCreator: false,
    hasEditor: false,
    creator: null,
    editor: null,
    data: '[]',
    scriptCode: ''
  },
  queryParams: {
    ...defaultQueryParams
  },
  events: {
    // onSummaryData: null,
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
  },
  contentStyleProp: ContentStyle,
  style: {}
}

export function createGridLayout(layout, formConf) {
  const config = layout.__config__;
  const formId = ++formConf.sequenceId;
  Object.assign(config, {
    formId: formId,
    componentId: `${gridLayout}-${formId}`,
    renderKey: `${gridLayout}-${formId}`
  });

  if (config.children && config.children.length > 0) {
    renderChildren(config.children, formConf);
  } else {
    config.children = [];
  }

  return layout;
}

// const NUMBERS = ['INTEGER', 'DECIMAL', 'NUMBER', 'PRICE', 'CURRENCY', 'PERCENTAGE']

export function createGridColumn(formConf, grid, field) {
  const itemId = ++formConf.sequenceId

  const __field__ = {
    isField: false,
    id: null,
    name: "name",
    label: "名称",
    type: 'TEXT',
    format: ''
  }
  if (field && field.id) {
    Object.assign(__field__, field, { isField: true })
    const index = grid.__columns__.findIndex(e => e === field.column_name)
    if (index === -1) {
      grid.__columns__.push(field.column_name)
    }
  }

  let width = 120
  switch (field.type) {
    case "BOOLEAN":
      width = 80
      break
    case "INTEGER":
    case "DECIMAL":
    case "NUMBER":
    case "PRICE":
    case "CURRENCY":
    case "PERCENTAGE":
      width = 100
      break
    default:
      break
  }
  // if (NUMBERS.indexOf(field.type) !== -1) {
  //
  // }

  let title = __field__.label
  if (field.__path_label__ && field.__path_label__.indexOf('->') > 0) {
    title = field.__path_label__.split('->')[0]
  }

  const item = {
    __config__: {
      layout: gridColumnLayout,
      tag: 'el-table-column',
      tagKey: 'el-table-column',
      tagIcon: 'table.png',
      tagIconSmall: 'table',
      label: __field__.label,
      children: [],
      formId: itemId,
      componentId: `${gridColumnLayout}-${itemId}`,
      renderKey: `${gridColumnLayout}-${itemId}`,
      isRender: true,
      bindValue: {
        enabled: false,
        field: '',
        jsCode: '',
        display: ''
      },
      valueType: 'static',
      defaultValue: undefined,
      valueFormula: null
    },
    __field__: __field__,
    title: title,
    dataKey: __field__.column_name,
    dataType: __field__.type,
    formatter: __field__.format,
    decimals: __field__.decimals,
    link: {
      isLink: field && field.isProperty && true,
      type: 'none', // none, view, edit, func,
      mode: 'dialog',
      eventFunc: null,
      targetForm: null,
      targetField: null
      // target: field.form.code
    },
    type: null,
    flex: false,
    width: width,
    titleAlign: "center",
    align: getDefaultAlign(field && field.type),
    groupName: '',
    message: '',
    lock: 'none',
    sortable: true,
    highlight: false,
    hidden: false,
    hideMobile: false,
    resizable: true,
    controlType: 'switch',
    // 渲染
    titleRender: null,
    render: null,
    renderField: null,
    filters: null,
    filterMode: 'multiple',
    hasSummary: false,
    summaryType: null,
    // 编辑类型
    canEdit: null,
    editType: "",
    editProps: null,
    queryParams: {
      ...defaultQueryParams
    },
    hasSubSummary: false, // 显示小计
    hideSubSummaryOnSingle: false,
    subSummaries: [],
    sorts: [],
    fetchFields: [],
    events: {
      onChange: undefined
    },
    contentStyleProp: ContentStyle,
    style: {}
  }
  return item;
}

function getDefaultAlign(type) {
  if (type) {
    switch (type) {
      case 'INTEGER':
      case 'DECIMAL':
      case 'NUMBER':
      case 'PRICE':
      case 'CURRENCY':
      case 'PERCENTAGE':
      case 'DATETIME':
        return 'right'
      case 'BOOLEAN':
      case 'WORKFLOW':
      case 'AUDITOR':
        return 'center'
      default:
        break
    }
  }
  return 'left'
}

export function createToolbarButton(formConf) {
  const formId = ++formConf.sequenceId;
  return {
    __config__: {
      formId: formId,
      componentId: `toolbarButton-${formId}`,
      renderKey: `toolbarButton-${formId}`
    },
    type: 'primary',
    title: '操作',
    option: 'callback',
    link: {
      type: 'page',
      url: '',
      pageName: null,
      pageState: null,
      isBlank: false,
      params: []
    },
    events: {
      onActionBarItemClick: null,
      isActionBarItemDisabled: null
    }
  };
}

export function createToolbarLinkButton(formConf) {
  const formId = ++formConf.sequenceId;
  return {
    __config__: {
      formId: formId,
      componentId: `toolbarButton-${formId}`,
      renderKey: `toolbarButton-${formId}`
    },
    title: '外链操作',
    events: {
      onActionBarLinkClick: null
    }
  };
}

export const PageSizeList = [20, 50, 100, 200, 500, 1000, 2000, 5000];

export function getVATColumns(grid) {
  const result = {}
  let isVAT = false
  grid.__config__.children.forEach(col => {
    const dataKeyUpper = col.dataKey.toUpperCase()
    if (VAT_FIELDS.indexOf(dataKeyUpper) !== -1) {
      result[col.dataKey] = col
      isVAT = true
    }
  })
  return isVAT ? result : undefined
}

export function isVATColumns(dataKey) {
  const dataKeyUpper = dataKey.toUpperCase();
  return VAT_FIELDS.indexOf(dataKeyUpper) !== -1;
}

export default __Grid;
