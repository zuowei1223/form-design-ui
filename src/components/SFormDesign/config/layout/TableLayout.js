import { deepClone } from "@/utils";

const tableLayout = 'tableLayout';

const TableLayout = {
  __config__: {
    layout: tableLayout,
    tag: tableLayout,
    tagKey: tableLayout,
    label: '自由布局',
    tagIcon: 'layout-table.png',
    tagIconSmall: 'layout-table',
    flex: false,
    children: []
  },
  tableLayout: 'fixed',
  hasBorder: true,
  colCount: 4,
  style: {
    width: '100%',
    height: 'auto',
    padding: '',
    margin: ''
  },
  events: {}
}

export function createTableLayout(formConf) {
  const element = deepClone(TableLayout)
  const config = element.__config__
  const formId = ++formConf.sequenceId
  Object.assign(config, {
    formId: formId,
    componentId: `${element.__config__.tagKey}-${formId}`,
    renderKey: `${element.__config__.tagKey}-${formId}`
  })
  return element
}

export default TableLayout
