import { ITEM_SPAN } from "@/components/SFormDesign/config/Constants";
import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";

const chartBarLayout = 'chartBarLayout';

const ChartBar = {
  __config__: {
    layout: chartBarLayout,
    tag: 'chart-bar',
    tagKey: 'chart-bar',
    label: '柱状图',
    tagIcon: 'lc-chart-bar',
    tagIconSmall: 'lc-chart-bar',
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

export default ChartBar
