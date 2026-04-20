import { ITEM_SPAN } from "@/components/SFormDesign/config/Constants";
import { renderChildren } from "@/components/SFormDesign/config/Utils";

const borderLayout = 'borderLayout';
const borderLayoutItem = 'borderLayoutItem';

const BorderLayout = {
  __config__: {
    layout: borderLayout,
    tag: borderLayout,
    tagKey: borderLayout,
    label: '上左右布局',
    tagIcon: 'layout-border.png',
    tagIconSmall: 'layout-border',
    flex: false,
    span: ITEM_SPAN,
    children: []
  },
  layout: {
    fixedLeft: false,
    fixedWidth: '30',
    fixedUnit: '%'
  },
  style: {
    margin: '0',
    padding: '0'
  },
  events: {}
};

export function createBorderLayout(layout, formConf, entity) {
  const config = layout.__config__;
  const formId = ++formConf.sequenceId;
  Object.assign(config, {
    formId: formId,
    componentId: `${borderLayout}-${formId}`,
    renderKey: `${borderLayout}-${formId}`
  });

  if (config.children && config.children.length > 0) {
    renderChildren(config.children, formConf);
  } else {
    // auto layout
    config.children = [];
    config.children.push(createLayoutItem(formConf, entity, 'top'));
    config.children.push(createLayoutItem(formConf, entity, 'center'));
    config.children.push(createLayoutItem(formConf, entity, 'right', { width: '30%' }));
  }
  return layout;
}

export function createLayoutItem(formConf, entity, dock, params = {}) {
  const itemId = ++formConf.sequenceId;
  const item = {
    __config__: {
      layout: borderLayoutItem,
      tag: borderLayoutItem,
      tagKey: borderLayoutItem,
      tagIcon: 'containerLayout.svg',
      tagIconSmall: 'layout-container',
      label: '容器',
      children: [],
      formId: itemId,
      componentId: `${borderLayoutItem}-${itemId}`,
      renderKey: `${borderLayoutItem}-${itemId}`,
      isRender: true
    },
    ...params,
    dock: dock,
    noRemove: true,
    isContainer: true,
    allowDrag: false,
    style: {
      margin: '0',
      padding: '0'
    },
    events: {}
  }
  if (dock === top) {
    // 设置默认属性
    if (entity.type === 'View') {
      item.header = {
        showFormName: true,
        showSwitchBtn: false,
        showPageBtn: true,
        shortcuts: {
          showClose: true,
          showRefresh: true,
          showFullscree: true
        },
        buttons: [
          {
            code: 'btn_edit_default',
            name: '编辑'
          }
        ]
      }
    } else {
      item.header = undefined
    }
  }
  return item
}

export function resizeBorderLayout(formConf, layout) {

}

export default BorderLayout
