import { ITEM_SPAN } from '@/components/SFormDesign/config/Constants';
import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";
import { renderChildren } from "@/components/SFormDesign/config/Utils";

const groupLayout = 'groupLayout';

const GroupLayout = {
  __config__: {
    layout: groupLayout,
    tag: groupLayout,
    tagKey: groupLayout,
    tagIcon: 'groupLayout.png',
    tagIconSmall: 'layout-page-section',
    label: '卡片',
    span: ITEM_SPAN,
    children: []
  },
  isContainer: true,
  behavior: 'NORMAL',
  showHeader: false,
  iconName: null,
  tooltip: '',
  title: '',
  subTitle: '',
  extra: null,
  showHeadDivider: true,
  showBorder: false,
  withMargin: false,
  withPadding: false,
  showBorderMobile: false,
  withMarginMobile: false,
  withPaddingMobile: false,
  style: {},
  contentStyleProp: ContentStyle,
  events: {}
};

export function createGroupLayout(layout, formConf, entity) {
  const config = layout.__config__;
  const formId = ++formConf.sequenceId;
  Object.assign(config, {
    formId: formId,
    componentId: `${groupLayout}-${formId}`,
    renderKey: `${groupLayout}-${formId}`
  });

  if (config.children && config.children.length > 0) {
    renderChildren(config.children, formConf);
  }

  return layout;
}

export default GroupLayout;
