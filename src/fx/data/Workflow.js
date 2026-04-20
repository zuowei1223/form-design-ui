export const WorkflowLevelDefined = [
  {
    label: '普通',
    value: 5
  },
  {
    label: '紧急',
    value: 3
  },
  {
    label: '特急',
    value: 1
  }
]

export const WorkflowStatus = [
  {
    value: 'DRAFT',
    label: '草稿'
  },
  {
    value: 'WAITSIGN',
    label: '待审批'
  },
  {
    value: 'PENDING',
    label: '审批中'
  },
  {
    value: 'BACK',
    label: '已驳回'
  },
  {
    value: 'CALLBACK',
    label: '已撤销'
  },
  {
    value: 'COMPLETED',
    label: '已完成'
  },
  {
    value: 'TERMINATED',
    label: '已终止'
  }
]

export const WorkflowAction = [
  {
    value: 'Applay',
    label: '发起'
  },
  {
    value: 'Approve',
    label: '审批'
  },
  {
    value: 'Check',
    label: '审核'
  },
  {
    value: 'Inform',
    label: '知会'
  },
  {
    value: 'VirtualEnd',
    label: '结束'
  },
  {
    value: 'Empty',
    label: '空节点'
  }
]

export const OutTaskType = [
  {
    value: 'ALL',
    label: 'ALL'
  },
  {
    value: 'DRAFT',
    label: '草稿箱'
  },
  {
    value: 'PENDING',
    label: '审批中'
  },
  {
    value: 'APPROVED',
    label: '已审批'
  },
  {
    value: 'RETURNED',
    label: '被退回'
  }
]

export const TodoType = [
  {
    value: 'START',
    label: '发起'
  },
  {
    value: 'READ',
    label: '已阅'
  },
  {
    value: 'CLAIM',
    label: '签收'
  },
  {
    value: 'AGREE',
    label: '同意'
  },
  {
    value: 'DISAGREE',
    label: '拒绝'
  },
  {
    value: 'BACK',
    label: '退回'
  },
  {
    value: 'CALLBACK',
    label: '撤销审批'
  },
  {
    value: 'DELEGATE',
    label: '代理'
  },
  {
    value: 'ADDSIGN',
    label: '加签'
  },
  {
    value: 'ADDSUBMIT',
    label: '加签同意'
  },
  {
    value: 'JUMP',
    label: '强制跳转'
  },
  {
    value: 'EMPTY',
    label: '空节点'
  }
]

export const AuditStatus = [
  {
    value: true,
    label: '已审核'
  },
  {
    value: false,
    label: '未审核'
  }
]

export const WorkflowCompleteStatus = [
  {
    value: true,
    label: '已审批'
  },
  {
    value: false,
    label: '未审批'
  }
]
