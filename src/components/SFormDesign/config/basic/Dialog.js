import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";

const Dialog = {
  __config__: {
    layout: 'dialogLayout',
    tag: 'dialog',
    tagKey: 'dialog',
    tagIcon: 'dialog.svg',
    tagIconSmall: 'dialog',
    label: '对话框',
    isRender: true,
    children: []
  },
  chooseDialog: false,
  type: 'selector', // selector,form,normal
  isContainer: true,
  isDrawing: true,
  width: 50,
  widthUnit: '%',
  height: 200,
  heightUnit: 'px',
  visible: false,
  modal: true,
  showClose: true,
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

export default Dialog;
