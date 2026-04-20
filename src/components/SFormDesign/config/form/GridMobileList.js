import Grid from "./Grid";
import { deepClone } from "@/components/SFormDesign/packages/utils";

const GridMobileList = deepClone(Grid)

Object.assign(GridMobileList.__config__, {
  layout: 'gridMobileListLayout',
  tag: 'el-table',
  tagKey: 'grid-mobile-list',
  label: '子表',
  tagIcon: 'associate.svg',
  tagIconSmall: 'associate'
})

export default GridMobileList
