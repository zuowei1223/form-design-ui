
const _GanttColumnList = [
  {
    key: 'seq',
    type: 'sequence',
    text: '行号',
    width: 40,
    sortable: false,

    isShow: false,
    isSequences: true
  },
  {
    key: 'wbs',
    type: 'wbs',
    text: 'WBS',
    width: 40,
    sortable: false,

    isShow: true,
    isWBS: true
  },
  {
    key: 'name',
    type: 'name',
    field: 'name',
    text: '任务名称',
    fieldType: 'string',

    width: 220,
    sortable: false,
    editable: true,

    isShow: true,
    isTree: true
  },
  {
    key: 'startdate',
    type: 'startdate',
    field: 'startDate',
    text: '开始日期',
    fieldType: 'date',
    width: 100,

    isShow: true,
    sortable: false,
    editable: true,
    format: 'YYYY-MM-DD',
    editor: {
      type: 'startdatefield'
    }
  },
  {
    key: 'enddate',
    type: 'enddate',
    field: 'endDate',
    text: '完成日期',
    fieldType: 'date',
    width: 100,

    isShow: true,
    sortable: false,
    editable: true,
    format: 'YYYY-MM-DD',
    editor: {
      type: 'enddatefield'
    }
  },
  {
    key: 'duration',
    type: 'duration',
    field: 'fullDuration',
    text: '工期',
    fieldType: 'number',
    width: 100,

    isShow: true,
    sortable: false,
    editable: true,
    editor: {
      type: 'durationfield'
    }
  },
  {
    key: 'realStartDate',
    type: 'date',
    field: 'realStartDate',
    text: '实际开始日期',
    fieldType: 'date',
    format: 'YYYY-MM-DD',
    width: 100,

    isShow: true,
    sortable: false,
    editable: false,
    editor: {
      type: 'datefield'
    }
  },
  {
    key: 'realEndDate',
    type: 'date',
    field: 'realEndDate',
    text: '实际完成日期',
    fieldType: 'date',
    format: 'YYYY-MM-DD',
    width: 100,

    isShow: true,
    sortable: false,
    editable: false,
    editor: {
      type: 'datefield'
    }
  },
  {
    key: 'percentDone',
    type: 'percentdone',
    field: 'percentDone',
    text: '% 完成率',
    fieldType: 'number',
    width: 70,

    isShow: true,
    showCircle: true,
    sortable: false,
    editable: true,
    editor: {
      type: 'numberfield'
    }
  },
  {
    key: 'resourceassignment',
    type: 'resourceassignment',
    fieldType: 'list',
    text: '分配资源',
    width: 120,

    isShow: true,
    sortable: false,
    editable: true,

    showAvatars: true
  },
  {
    key: 'predecessor',
    type: 'predecessor',
    text: '前置任务',
    fieldType: 'list',
    width: 100,

    isShow: true,
    sortable: false,
    editable: true,

    editor: {
      type: 'dependencyfield',
      sorters: ['wbsValue']
    }
  },
  {
    key: 'successor',
    type: 'successor',
    text: '后续任务',
    fieldType: 'list',
    width: 110,

    isShow: false,
    sortable: false,
    editable: true,

    editor: {
      type: 'dependencyfield',
      sorters: ['wbsValue']
    }
  },
  {
    key: 'phase',
    type: 'phasecolumn',
    text: '项目阶段',
    field: 'phase',
    fieldType: 'list',
    width: 110,

    isShow: true,
    sortable: false
  },
  {
    key: 'mil',
    type: 'milcolumn',
    text: '里程碑',
    field: 'mil',
    fieldType: 'list',
    width: 110,

    isShow: true,
    sortable: false
  },
  {
    key: 'status',
    type: 'statuscolumn',
    text: '状态',
    field: 'status',
    fieldType: 'select',
    width: 110,

    isShow: true,
    sortable: false
  }
]

function buildGanttColumnList() {
  const resultList = []
  _GanttColumnList.forEach(col => {
    resultList.push(Object.assign({}, col, {
      __field__: {},
      link: {
        isLink: false,
        type: 'none', // none, view, edit, func,
        mode: 'dialog',
        eventFunc: null,
        targetForm: null,
        targetField: null
        // target: field.form.code
      },
      events: {
        onChange: undefined
      },
      style: {}
    }))
  })

  return resultList
}

export const GanttColumnList = buildGanttColumnList()
