import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";

export default {
  __config__: {
    layout: 'divLayout',
    tag: 'div',
    tagKey: 'text',
    label: '文本',
    tagIcon: 'text.svg',
    tagIconSmall: 'fm-text',
    tagClass: 'vc-text',
    isRender: true
  },
  content: '文本',
  behavior: 'NORMAL',
  hidden: false,
  showTitle: false,
  maxLine: null,
  contentPaddingMobile: '',
  useFieldIdAsDomId: false,
  customClassName: '',
  contentStyleProp: ContentStyle,
  style: { width: '100%' },
  events: {}
}
