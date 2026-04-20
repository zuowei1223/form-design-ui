import { renderChildren } from "@/components/SFormDesign/config/Utils"
import { ITEM_SPAN } from "@/components/SFormDesign/config/Constants"
import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";

const formContainerLayout = 'formContainerLayout'

const FormContainerLayout = {
  __config__: {
    layout: formContainerLayout,
    tag: formContainerLayout,
    tagKey: formContainerLayout,
    tagIcon: 'layout-container.svg',
    tagIconSmall: 'layout-container',
    label: '表单容器',
    flex: false,
    span: ITEM_SPAN,
    children: []
  },
  takeOff: true,
  customClassName: null,
  useFieldIdAsDomId: false,
  style: {
    margin: '0',
    padding: '0'
  },
  events: {},
  contentStyleProp: ContentStyle
}

export function createFormContainerLayout(layout, formConf, entity) {
  const config = layout.__config__
  const formId = ++formConf.sequenceId
  Object.assign(config, {
    formId: formId,
    componentId: `${formContainerLayout}-${formId}`,
    renderKey: `${formContainerLayout}-${formId}`
  })

  if (config.children && config.children.length > 0) {
    renderChildren(config.children, formConf);
  } else {
    // auto layout
    config.children = []
  }
  return layout
}

export default FormContainerLayout
