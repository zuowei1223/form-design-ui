import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";

export default {
  __config__: {
    layout: 'linkLayout',
    tag: 'a',
    tagKey: 'link-block',
    label: '链接块',
    tagIcon: 'link-block.svg',
    tagIconSmall: 'link-block',
    tagClass: 'vc-link-block',
    isRender: true,
    children: []
  },
  linkType: 'PAGE',
  page: null,
  url: null,
  isBlank: true,
  params: [],
  contentStyleProp: ContentStyle,
  style: { width: '100%' },
  events: {}
}
