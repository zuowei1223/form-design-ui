import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";

const QrCode_Default = {
  content: 'https://www.baidu.com',
  size: 2, // 25*size
  margin: 0, // 二维码四周留白
  mode: 'Byte', // Numeric: 数字 Alphanumeric：数字字母混合 Byte:字节 Kanji:汉字
  isShowBtn: true
}

const QrCode = {
  __config__: {
    layout: 'qrcodeLayout',
    tag: 'div',
    tagKey: 'qrcode',
    label: '二维码',
    tagIcon: 'qrcode.svg',
    tagIconSmall: 'qrcode',
    tagClass: 'vc-qrcode',
    isRender: true
  },
  ...QrCode_Default,
  behavior: 'NORMAL',
  disabled: false,
  hidden: false,
  customClassName: '',
  contentStyleProp: ContentStyle,
  events: {}
}

export default QrCode;
