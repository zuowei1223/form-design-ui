import { ITEM_SPAN } from "@/components/SFormDesign/config/Constants";
import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";

const chartProgressBarsLayout = 'chartProgressBarsLayout';

const ChartProgressBars = {
  __config__: {
    layout: chartProgressBarsLayout,
    tag: 'chart-progress-bar',
    tagKey: 'chart-progress-bar',
    label: '进度图',
    tagIcon: 'lc-chart-timeline',
    tagIconSmall: 'lc-chart-timeline',
    flex: false,
    span: ITEM_SPAN,
    children: []
  },
  items: [],
  url: '',
  dataSource: {},
  style: {},
  contentStyleProp: ContentStyle,
  events: {}
}

export default ChartProgressBars
