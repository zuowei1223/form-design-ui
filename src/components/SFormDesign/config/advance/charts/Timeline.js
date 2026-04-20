import { ITEM_SPAN } from "@/components/SFormDesign/config/Constants";
import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";

const chartTimelineLayout = 'chartTimelineLayout';

const ChartTimeline = {
  __config__: {
    layout: chartTimelineLayout,
    tag: 'chart-timeline',
    tagKey: 'chart-timeline',
    label: '时间轴',
    tagIcon: 'lc-chart-timeline',
    tagIconSmall: 'lc-chart-timeline',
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

export default ChartTimeline
