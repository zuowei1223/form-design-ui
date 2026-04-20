import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";

export const DisplayBox = {
  __config__: {
    layout: 'displayBoxLayout',
    tag: 'display-box',
    tagKey: 'display-box',
    label: '显示区块',
    tagIcon: 'lt-template.svg',
    tagIconSmall: 'lt-template',

    children: []
  },
  flexDirection: 'row',
  iconConf: {
    visible: true,
    dock: 'right',
    icon: '',
    iconSize: 20
  },
  titleConf: {
    visible: true,
    title: '标题'
  },
  contentConf: {
    visible: true,
    content: '内容',
    contentSuffix: ''
  },
  events: {
    onClick: null
  },
  contentStyleProp: ContentStyle,
  style: { width: '100%' }
}

export default DisplayBox
