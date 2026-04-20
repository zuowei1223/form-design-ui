import { ITEM_SPAN } from '@/components/SFormDesign/config/Constants';
import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";
import { renderChildren } from "@/components/SFormDesign/config/Utils";
import { isNumberStr } from "@/components/SFormDesign/packages/utils";

const columnsLayout = 'columnsLayout';
const columnsLayoutItem = 'columnsLayoutItem';
const defaultColumns = '12:9:3';

const ColumnsLayout = {
  __config__: {
    layout: columnsLayout,
    tag: columnsLayout,
    tagKey: columnsLayout,
    label: '布局容器',
    tagIcon: 'columnsLayout.png',
    tagIconSmall: 'layout-columns',
    span: ITEM_SPAN,
    isRender: true,
    children: []
  },
  takeOff: true,
  isCustom: true,
  behavior: 'NORMAL',
  columns: defaultColumns,
  columnGap: '12px',
  rowGap: '12px',
  displayMobile: 'vertical',
  rowGapMobile: '0px',
  style: {},
  events: {},
  contentStyleProp: ContentStyle
};

export const ColumnLayoutStyles = [
  {
    value: '12',
    iconClass: 'icon-12'
  },
  {
    value: '6:6',
    iconClass: 'icon-6-6'
  },
  {
    value: '3:9',
    iconClass: 'icon-3-9'
  },
  {
    value: '9:3',
    iconClass: 'icon-9-3'
  },
  {
    value: '4:4:4',
    iconClass: 'icon-4-4-4'
  },
  {
    value: '3:6:3',
    iconClass: 'icon-3-6-3'
  },
  {
    value: '3:3:3:3',
    iconClass: 'icon-3-3-3-3'
  },
  {
    value: '2:2:2:2:2:2',
    iconClass: 'icon-2-2-2-2-2-2'
  }
];

export function createColumnsLayout(layout, formConf) {
  const config = layout.__config__;
  const formId = ++formConf.sequenceId;
  Object.assign(config, {
    formId: formId,
    componentId: `${columnsLayout}-${formId}`,
    renderKey: `${columnsLayout}-${formId}`
  });

  if (config.children && config.children.length > 0) {
    renderChildren(config.children, formConf);
  } else {
    // auto layout
    config.children = [];
    const columns = layout.columns = layout.columns || defaultColumns;
    const columnList = columns.trim().split(':');
    columnList.forEach(col => {
      config.children.push(createColumnLayoutItem(formConf, col));
    });
  }

  return layout;
}

export function createColumnLayoutItem(formConf, span) {
  const itemId = ++formConf.sequenceId;
  let spanNum = isNumberStr(span) ? parseInt(span) : 0;
  spanNum = spanNum > 0 ? spanNum < 12 ? spanNum : 12 : 0;
  return {
    __config__: {
      layout: columnsLayoutItem,
      tag: columnsLayoutItem,
      tagKey: columnsLayoutItem,
      tagIcon: 'layout',
      tagIconSmall: 'layout',
      label: '布局',
      span: spanNum,
      children: [],
      formId: itemId,
      componentId: `${columnsLayoutItem}-${itemId}`,
      renderKey: `${columnsLayoutItem}-${itemId}`,
      isRender: true
    },
    isContainer: true,
    allowDrag: false,
    style: {},
    events: {},
    contentStyleProp: ContentStyle
  }
}

export function resizeColumnsLayout(formConf, layout) {
  const columns = layout.columns = layout.columns || defaultColumns;
  const columnList = columns.trim().split(':');
  const children = layout.__config__.children = layout.__config__.children || [];
  columnList.forEach((span, index) => {
    if (children.length > index) {
      let spanNum = isNumberStr(span) ? parseInt(span) : 0;
      spanNum = spanNum > 0 ? spanNum < 12 ? spanNum : 12 : 0;
      children[index].__config__.span = spanNum;
    } else {
      children.push(createColumnLayoutItem(formConf, span));
    }
  });
  children.length = columnList.length;
}

export function getColumnsLayoutBaseStyle(layout) {
  return {
    "width": "100%",
    "row-gap": layout.rowGap,
    "column-gap": layout.columnGap,
    "grid-template-columns": "repeat(12, 1fr)",
    "place-items": "stretch",
    "grid-auto-rows": "auto",
    "grid-area": "span 1 / span 1 / auto / auto",
    "display": "grid",
    "position": "relative"
  }
}

export function getColumnsLayoutItemBaseStyle(item) {
  const span = item.__config__.span;
  return {
    "flex-flow": "column nowrap",
    "justify-content": "flex-start",
    "align-items": "stretch",
    "display": "flex",
    "position": "relative",
    "grid-area": `span 1 / span ${span} / auto / auto`,
    "min-width": "auto"
  }
}

export default ColumnsLayout;
