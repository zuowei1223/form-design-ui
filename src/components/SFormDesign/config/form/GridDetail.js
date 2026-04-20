import Grid from "./Grid.js";
import { deepClone } from "@/components/SFormDesign/packages/utils";

function buildDetail() {
  const GridDetail = deepClone(Grid)

  Object.assign(GridDetail.__config__, {
    layout: 'gridDetailLayout',
    tag: 'el-table',
    tagKey: 'grid-detail',
    label: '子表',
    tagIcon: 'associate.svg',
    tagIconSmall: 'associate'
  })
  Object.assign({
    tableLayout: 'fixed',
    tableHeight: 300
  })
  return GridDetail
}

export const GridDetail = buildDetail()

export default GridDetail
