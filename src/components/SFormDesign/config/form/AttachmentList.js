import { ITEM_SPAN } from "@/components/SFormDesign/config/Constants";
import { deepClone } from "@/utils";

export const AttachmentToolbar = {
  __config__: {},
  visible: true, // 显示隐藏整个顶部操作区块
  showTitle: false, // 显示标题
  title: '',

  showButtons: true, // 显示隐藏按钮区块：新增、编辑、删除、导入、导出等
  showButtonSize: 3,
  buttonStyle: 'icon',
  buttonItems: [
    {
      icon: 'el-icon-plus',
      code: 'btn_add_default',
      name: '上传附件',
      hidden: false
    },
    {
      icon: 'el-icon-plus',
      code: 'btn_select_archives_default',
      name: '选择附件',
      hidden: false
    }
  ],

  showSearch: true, // 显示隐藏查找框
  searchItems: [], // 筛选字段条目
  searchPlaceholder: '请输入',

  showFilterBtn: true, // 显示快速筛选

  showScenes: true, // 显示隐藏场景功能
  scenesItems: [], // 场景条目

  // 预留属性
  showCustomColumn: false,
  showCustomBarItem: false,
  showLinkBar: false,
  linkItems: []
}

export const AttachmentList = {
  __config__: {
    layout: 'attachmentListLayout',
    tag: 'attachment-list',
    tagKey: 'attachment-list',
    label: '附件列表',
    tagIcon: 'attachment-list.svg',
    tagIconSmall: 'attachment-list',
    flex: true,
    span: ITEM_SPAN,
    children: []
  },
  margin: '0',
  padding: '5px',
  hasUpload: false,
  required: false,
  min: 0,
  max: 100,
  type: 'default',
  // toolbar
  toolbar: {
    ...AttachmentToolbar
  },
  events: {},
  __field__: [],
  __validator__: {}
}

export function getDefaultAttachmentConf() {
  const item = deepClone(AttachmentList);
  item.hasUpload = true
  Object.assign(item.__config__, {
    componentId: 'attachment-list-201',
    formId: '201'
  })
  return item;
}

export default AttachmentList
