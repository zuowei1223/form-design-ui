import Grid from "./Grid";
import { deepClone } from "@/utils";

const GridReport = deepClone(Grid)

Object.assign(GridReport.__config__, {
  layout: 'gridReportLayout',
  tag: 'el-table',
  tagKey: 'grid-report',
  label: '子表',
  tagIcon: 'associate.svg',
  tagIconSmall: 'associate'
})

export default GridReport
