import Grid from "./Grid";
import { deepClone } from "@/components/SFormDesign/packages/utils";

const GridMobile = deepClone(Grid)

Object.assign(GridMobile.__config__, {
  layout: 'gridMobileLayout',
  tag: 'el-table',
  tagKey: 'grid-mobile',
  label: '子表',
  tagIcon: 'associate.svg',
  tagIconSmall: 'associate'
})

export default GridMobile
