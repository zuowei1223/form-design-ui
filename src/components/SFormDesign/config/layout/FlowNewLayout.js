import { ITEM_SPAN } from "@/components/SFormDesign/config/Constants";
import { renderChildren } from "@/components/SFormDesign/config/Utils";

const flowLayout = 'flowNewLayout';
const flowLayoutItem = 'flowNewLayoutItem';

const FlowNewLayout = {
  __config__: {
    layout: flowLayout,
    tag: flowLayout,
    tagKey: flowLayout,
    label: '新上下布局',
    tagIcon: 'layout-flow.png',
    tagIconSmall: 'layout-flow',
    flex: false,
    span: ITEM_SPAN,
    children: []
  },
  style: {
    margin: '0',
    padding: '0'
  },
  events: {}
};

export function createFlowNewLayout(layout, formConf, entity) {
  console.log('createFlowNewLayout', layout, formConf, entity);
  const config = layout.__config__;
  const formId = ++formConf.sequenceId;
  Object.assign(config, {
    formId: formId,
    componentId: `${flowLayout}-${formId}`,
    renderKey: `${flowLayout}-${formId}`
  });

  if (config.children && config.children.length > 0) {
    renderChildren(config.children, formConf);
  } else {
    // auto layout
    config.children = [];
    config.children.push(createLayoutItem(formConf, entity, 'top'));
    config.children.push(createLayoutItem(formConf, entity, 'center'));
  }
  return layout;
}

export function createLayoutItem(formConf, entity, dock, params = {}) {
  const itemId = ++formConf.sequenceId;
  const item = {
    __config__: {
      layout: flowLayoutItem,
      tag: flowLayoutItem,
      tagKey: flowLayoutItem,
      tagIcon: 'containerLayout.svg',
      tagIconSmall: 'layout-container',
      label: '容器',
      children: [],
      formId: itemId,
      componentId: `${flowLayoutItem}-${itemId}`,
      renderKey: `${flowLayoutItem}-${itemId}`,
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
export default FlowNewLayout
