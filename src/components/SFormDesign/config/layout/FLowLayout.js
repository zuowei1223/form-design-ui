import { ITEM_SPAN } from "@/components/SFormDesign/config/Constants";
import { renderChildren } from "@/components/SFormDesign/config/Utils";
import { createLayoutItem } from "@/components/SFormDesign/config/layout/BorderLayout";

const flowLayout = 'flowLayout';

const FlowLayout = {
  __config__: {
    layout: flowLayout,
    tag: flowLayout,
    tagKey: flowLayout,
    label: '上下布局',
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

export function createFlowLayout(layout, formConf, entity) {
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

export default FlowLayout
