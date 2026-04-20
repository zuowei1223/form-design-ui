import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";

export default {
  __config__: {
    layout: 'linkLayout',
    tag: 'a',
    tagKey: 'link',
    label: '链接',
    tagIcon: 'link.svg',
    tagIconSmall: 'link',
    tagClass: 'vc-link',
    isRender: true
  },
  content: '这是一个链接',
  textOverflow: true,
  linkType: 'PAGE',
  page: null,
  url: null,
  isBlank: true,
  params: [],
  contentStyleProp: ContentStyle,
  style: { width: '100%' },
  events: {}
}
