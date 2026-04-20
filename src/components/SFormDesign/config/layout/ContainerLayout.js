import { ITEM_SPAN } from "@/components/SFormDesign/config/Constants";
import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";
import { renderChildren } from "@/components/SFormDesign/config/Utils";

export const containerLayout = "containerLayout"

const ContainerLayout = {
  __config__: {
    layout: containerLayout,
    tag: containerLayout,
    tagKey: containerLayout,
    tagIcon: 'layout-container.svg',
    tagIconSmall: 'layout-container',
    label: '分组容器',
    flex: false,
    span: ITEM_SPAN,
    children: []
  },
  customClassName: null,
  useFieldIdAsDomId: false,
  style: {
    margin: '0',
    padding: '0'
  },
  events: {},
  contentStyleProp: ContentStyle
}

export function createContainerLayout(layout, formConf, entity) {
  const config = layout.__config__
  const formId = ++formConf.sequenceId
  Object.assign(config, {
    formId: formId,
    componentId: `${containerLayout}-${formId}`,
    renderKey: `${containerLayout}-${formId}`
  })

  if (config.children && config.children.length > 0) {
    renderChildren(config.children, formConf);
  } else {
    // auto layout
    config.children = []
  }
  return layout
}

export default ContainerLayout;
