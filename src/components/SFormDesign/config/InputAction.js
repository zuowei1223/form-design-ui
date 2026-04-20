import { deepClone } from "@/utils";

const _EventList = [
  {
    name: "onChange",
    description: "onChange 值发生变化",
    order: 1,
    enabled: true,
    type: ['input']
  },
  {
    name: "onFocus",
    description: "onFocus 获取焦点",
    order: 2,
    enabled: true,
    type: ['input']
  },
  {
    name: "onBlur",
    description: "onBlur 失去焦点",
    order: 3,
    enabled: true,
    type: ['input']
  },
  {
    name: "onKeyDown",
    description: "onKeyDown 键盘按下(仅PC端)",
    order: 4,
    enabled: true,
    type: ['input']
  },
  {
    name: "onPressEnter",
    description: "onPressEnter 按下回车(仅PC端)",
    order: 5,
    enabled: true,
    type: ['input']
  },
  {
    name: "onScanCodeSuccess",
    description: "onScanCodeSuccess 扫码成功后",
    order: 6,
    enabled: false,
    type: ['input']
  },
  {
    name: "onScanCodeError",
    description: "onScanCodeError 扫码失败后",
    order: 7,
    enabled: false,
    type: ['input']
  },
  {
    name: "onClick",
    description: "onClick 点击按钮",
    order: 8,
    enabled: true,
    type: ['button', 'div', 'display']
  },
  {
    name: "onMouseEnter",
    description: "onMouseEnter 鼠标进入",
    order: 8,
    enabled: true,
    type: ['button', 'div']
  },
  {
    name: "onMouseLeave",
    description: "onMouseLeave 鼠标离开",
    order: 8,
    enabled: true,
    type: ['button', 'div']
  },
  {
    name: "onClick",
    description: "onClick 点击确定",
    order: 8,
    enabled: true,
    type: ['dialog']
  },
  {
    name: "onCancel",
    description: "onCancel 点击取消",
    order: 8,
    enabled: true,
    type: ['dialog']
  },
  {
    name: "onOpen",
    description: "onOpen 对话框打开时",
    order: 8,
    enabled: true,
    type: ['dialog']
  },
  {
    name: "afterOpen",
    description: "afterOpen 对话框打开后",
    order: 8,
    enabled: true,
    type: ['dialog']
  },
  {
    name: "onClose",
    description: "onClose 对话框关闭时",
    order: 8,
    enabled: true,
    type: ['dialog']
  },
  {
    name: "afterClose",
    description: "afterClose 对话框关闭后",
    order: 8,
    enabled: true,
    type: ['dialog']
  },
  {
    name: "onRowClick",
    description: "onRowClick 点击表格每一行触发的事件",
    order: 1,
    enabled: true,
    type: ['grid']
  },
  {
    name: "onSummaryData",
    description: "onSummaryData 合计表格触发的事件",
    order: 2,
    enabled: true,
    type: ['grid']
  },
  {
    name: "onFetchData",
    description: "onFetchData 分页、搜索、排序时触发",
    order: 3,
    enabled: true,
    type: ['grid']
  },
  {
    name: "onBeforeEdit",
    description: "onBeforeEdit 编辑前触发",
    order: 2,
    enabled: true,
    type: ['grid']
  },
  {
    name: "onEdit",
    description: "onEdit 编辑后触发",
    order: 2,
    enabled: true,
    type: ['grid']
  },
  {
    name: "onPageInit",
    description: "onPageInit 页面初始化触发",
    order: 6,
    enabled: true,
    type: ['grid']
  },
  /* {
    name: "onCellDataChange",
    description: "onCellDataChange 编态数据发生变化时触发",
    order: 2,
    enabled: true,
    type: ['grid']
  },
  {
    name: "onRowMouseEnter",
    description: "onRowMouseEnter 悬浮在表格每一行的时候触发的事件",
    order: 4,
    enabled: true,
    type: ['grid']
  },
  {
    name: "onRowMouseLeave",
    description: "onRowMouseLeave 离开表格每一行的时候触发的事件",
    order: 5,
    enabled: true,
    type: ['grid']
  },
  {
    name: "onResizeChange",
    description: "onResizeChange 重设列尺寸的时候触发的事件",
    order: 6,
    enabled: true,
    type: ['grid']
  },*/
  {
    name: "onSelect",
    description: "onSelect 选中或取消选中节点时",
    order: 1,
    enabled: true,
    type: ['tree']
  },
  {
    name: "onCheck",
    description: "onCheck 勾选或取消勾选复选框时",
    order: 2,
    enabled: true,
    type: ['tree']
  },
  {
    name: "onExpand",
    description: "onExpand 展开收起节点时",
    order: 3,
    enabled: true,
    type: ['tree']
  },
  {
    name: "onEditFinish",
    description: "onEditFinish 编辑节点内容完成时",
    order: 4,
    enabled: true,
    type: ['tree']
  }
];

export const InputEventList = _EventList;

export const InputEvents = (function() {
  const _Events = {};
  _EventList.forEach(e => {
    _Events[e.name] = e;
  });
  return _Events;
}());

export function getInputActionGroup(name) {
  const evt = {};
  Object.assign(evt, deepClone(InputEvents[name]), {
    items: []
  });
  return evt;
}

export function createNewInputAction(name, description) {
  return {
    name: name,
    actionType: name,
    actionName: name,
    actionScope: 'page',
    code: (description ? `/*${description}*/` : ''),
    params: null
  }
}
