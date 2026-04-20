import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";

const Drawer = {
  __config__: {
    layout: 'drawerLayout',
    tag: 'drawer',
    tagKey: 'drawer',
    label: 'Drawer',
    tagIcon: 'drawer.svg',
    tagIconSmall: 'drawer',
    isRender: true,
    children: []
  },
  isContainer: true,
  isDrawing: true,
  width: 520,
  height: 177,
  visible: false,
  modal: true,
  closeable: [],
  direction: 'rtl',
  autoFocus: true,
  hasFooter: true,
  footerAlign: 'right',
  footerActions: 'confirm,cancel',
  confirmText: '确定',
  cancelText: '取消',
  confirmStyle: 'primary',
  confirmState: 'NORMAL',
  popupOutDialog: true,
  style: { width: '100%' },
  events: {},
  contentStyleProp: ContentStyle
}

export default Drawer;
