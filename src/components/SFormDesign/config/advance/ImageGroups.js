import { ITEM_SPAN } from "@/components/SFormDesign/config/Constants";
import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";

const imageGroupLayout = 'imageGroupLayout';

const ImageGroups = {
  __config__: {
    layout: imageGroupLayout,
    tag: 'image-groups',
    tagKey: 'image-groups',
    label: '轮播图',
    tagIcon: 'lc-image',
    tagIconSmall: 'lc-image',
    flex: false,
    span: ITEM_SPAN,
    children: []
  },
  url: '',
  dataSource: {},
  style: {},
  contentStyleProp: ContentStyle,
  events: {}
}

export default ImageGroups
