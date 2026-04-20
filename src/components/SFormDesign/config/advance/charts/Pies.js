import { ITEM_SPAN } from "@/components/SFormDesign/config/Constants";
import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";

const chartPiesLayout = 'chartPiesLayout';

const ChartPies = {
  __config__: {
    layout: chartPiesLayout,
    tag: 'chart-pie',
    tagKey: 'chart-pie',
    label: '仪表盘',
    tagIcon: 'lc-chart-pie',
    tagIconSmall: 'lc-chart-pie',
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

export default ChartPies
