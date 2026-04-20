const basicSourceList = [
  {
    label: '是/否',
    name: 'Bool',
    enumerable: true,
    options: [
      {
        label: '是',
        value: 'true'
      },
      {
        label: '否',
        value: 'false'
      }
    ]
  },
  {
    label: '审核状态',
    name: 'AuditStatus',
    enumerable: true,
    options: [
      {
        label: '未审核',
        value: 'true'
      },
      {
        label: '已审核',
        value: 'false'
      }
    ]
  },
  {
    label: '审批状态',
    name: 'FlowStatus',
    enumerable: true,
    options: [
      {
        label: '草稿',
        value: 'DRAFT'
      },
      {
        label: '待审批',
        value: 'WAITSIGN'
      },
      {
        label: '审批中',
        value: 'PENDING'
      },
      {
        label: '审批通过',
        value: 'COMPLETED'
      },
      {
        label: '已驳回',
        value: 'BACK'
      },
      {
        label: '已撤回',
        value: 'CALLBACK'
      },
      {
        label: '已终止',
        value: 'TERMINATED'
      }
    ]
  },
  {
    label: '枚举值',
    name: 'Enum',
    enumerable: true
  },
  {
    label: '数据字典',
    name: 'Dict',
    enumerable: true
  },
  {
    label: '人员',
    name: 'User',
    enumerable: false,
    group: '基础数据'
  },
  {
    label: '组织',
    name: 'Organ',
    enumerable: false,
    group: '基础数据'
  },
  {
    label: '角色',
    name: 'Role',
    enumerable: false,
    group: '基础数据'
  },
  {
    label: '材料',
    name: 'Material',
    enumerable: false,
    group: '基础数据'
  },
  {
    label: '科目',
    name: 'Subject',
    enumerable: false,
    group: '基础数据'
  }
]

const csSourceList = [
  {
    label: '客户',
    name: 'Customer',
    enumerable: false
  },
  {
    label: '供应商',
    name: 'Supplier',
    enumerable: false
  },
  {
    label: '其他单位',
    name: 'Cooper',
    enumerable: false
  },
  {
    label: '客商',
    name: 'Company',
    enumerable: false
  }
]

const projectSourceList = [
  {
    label: '项目',
    name: 'Project',
    enumerable: false
  },
  {
    label: '收入合同',
    name: 'Contract',
    enumerable: false
  },
  {
    label: '采购支出合同',
    name: 'Purchase',
    enumerable: false
  },
  {
    label: '分包支出合同',
    name: 'SubContract',
    enumerable: false
  }
]

const restSourceList = [
  {
    label: '远程接口',
    name: 'API',
    enumerable: false
  }
]

function getNameSpace() {
  return dsList.map(item => item.name)
}

export const dsList = [].concat(basicSourceList, csSourceList, projectSourceList, restSourceList)

export const dsSelectList = [
  {
    group: '基础数据',
    options: basicSourceList
  },
  {
    group: '客商',
    options: csSourceList
  },
  {
    group: '项目',
    options: projectSourceList
  },
  {
    group: '远程接口',
    options: restSourceList
  }
]

export const dsItemList = [
  {
    group: '基础数据',
    options: basicSourceList.filter(item => item.enumerable === true)
  }
]

export const dsNamespace = getNameSpace()

export function getByName(name) {
  return dsList.find(item => item.name === name)
}

export function getNgSelectAttrs(config) {
  const html = {
    tag: 's-select'
  }

  if (config.dataType === 'naming') {
    const dsName = config.dataSource.name
    if (dsNamespace.indexOf(dsName) > -1) {
      switch (dsName) {
        case 'Bool':
          html.tag = 's-select'
          break
        case 'AuditStatus':
          html.tag = 's-select'
          break
        case 'FlowStatus':
          html.tag = 's-select'
          break
        case 'Enum':
          html.tag = 's-select-enum'
          break
        case 'Dict':
          html.tag = 's-select-dict'
          break
        case 'User':
          html.tag = 's-user-picker'
          break
        case 'Organ':
          html.tag = 's-select-organ'
          break
        case 'Role':
          html.tag = 's-role-picker'
          break
        case 'Material':
          html.tag = 's-material-picker'
          break
        case 'Subject':
          html.tag = 's-subject-picker'
          break
        case 'Customer':
          html.tag = 's-customer-picker'
          break
        case 'Supplier':
          html.tag = 's-supplier-picker'
          break
        case 'Cooper':
          html.tag = 's-company-picker'
          break
        case 'Company':
          html.tag = 's-company-picker'
          break
        case 'Project':
          html.tag = 's-project-picker'
          break
        case 'Contract':
          html.tag = 's-contract-picker'
          break
        case 'Purchase':
          html.tag = 's-contract-purchase-picker'
          break
        case 'SubContract':
          html.tag = 's-contract-sub-picker'
          break
        default:
          return {}
      }
    }
  } else if (config.dataType === 'api') {
    html.tag = 's-select-api'
  } else {
    // Empty
  }

  return html
}
