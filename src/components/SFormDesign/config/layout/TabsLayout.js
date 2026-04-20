import { ITEM_SPAN } from '@/components/SFormDesign/config/Constants';
import { renderChildren } from "@/components/SFormDesign/config/Utils";

const tabsLayoutKey = "tabsLayout";
const tabsLayoutItemKey = "tabsLayoutItem"

const TabsLayout = {
  __config__: {
    layout: tabsLayoutKey,
    tag: tabsLayoutKey,
    tagKey: tabsLayoutKey,
    tagIcon: 'tabsLayout.png',
    tagIconSmall: 'layout-tabs',
    label: '选项卡容器',
    span: ITEM_SPAN,
    activeItem: null,
    isRender: true,
    children: []
  },
  behavior: 'NORMAL',
  border: true,
  size: 'mini',
  shape: '', // --/card/border-card
  closable: false,
  stretch: false, // 标签的宽度是否自撑开
  beforeLeave: null,
  tabPosition: 'top', // top/right/bottom/left
  justify: 'start',
  align: 'top',
  excessMode: 'slide', // slide:滑动,dropdown:下拉
  unmountInactiveTabs: false,
  needBadge: false,
  style: {
    margin: '0',
    padding: '0',
    contentPadding: '5px'
  },
  events: {}
}

export const TabsShapeStyles = [
  {
    label: '普通型',
    value: ''
  },
  {
    label: '卡片型',
    value: 'card'
  },
  {
    label: '胶囊型',
    value: 'border-card'
  }
];

export function createTabsLayout(layout, formConf, entity) {
  const config = layout.__config__;
  const formId = ++formConf.sequenceId;
  Object.assign(config, {
    formId: formId,
    componentId: `${tabsLayoutKey}-${formId}`,
    renderKey: `${tabsLayoutKey}-${formId}`
  });

  if (config.children && config.children.length > 0) {
    renderChildren(config.children, formConf);
  } else {
    // 创建默认的Tab Item
    config.children = [];
    config.children.push(createTabsLayoutItem(formConf));
    config.children.push(createTabsLayoutItem(formConf));
  }

  config.activeItem = config.children[0].__config__.componentId;

  return layout;
}

export function createTabsLayoutItem(formConf) {
  const itemId = ++formConf.sequenceId;
  return {
    __config__: {
      layout: tabsLayoutItemKey,
      tag: tabsLayoutItemKey,
      tagKey: tabsLayoutItemKey,
      tagIcon: 'tabsLayout.png',
      tagIconSmall: 'layout-tabs',
      label: '选项卡',
      flex: false,
      span: ITEM_SPAN,
      children: [],
      formId: itemId,
      componentId: `${tabsLayoutItemKey}-${itemId}`,
      renderKey: `${tabsLayoutItemKey}-${itemId}`
    },
    style: {
      margin: '0',
      padding: '0'
    },
    events: {}
  }
}

export default TabsLayout;
