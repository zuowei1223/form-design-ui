const op_eq = {
  value: 'eq',
  label: '等于'
}
const op_ne = {
  value: 'ne',
  label: '不等于'
}
const op_like = {
  value: 'like',
  label: '包含'
}
const op_notlike = {
  value: 'notlike',
  label: '不包含'
}
const op_in = {
  value: 'in',
  label: '属于'
}
const op_notin = {
  value: 'notin',
  label: '不属于'
}
const op_mix = {
  value: 'mix',
  label: '属于'
}
const op_notmix = {
  value: 'notmix',
  label: '不属于'
}
const op_gt = {
  value: 'gt',
  label: '大于'
}
const op_ge = {
  value: 'ge',
  label: '大于等于'
}
const op_lt = {
  value: 'lt',
  label: '小于'
}
const op_le = {
  value: 'le',
  label: '小于等于'
}
const op_start = {
  value: 'start',
  label: '开始于'
}
const op_end = {
  value: 'end',
  label: '结束于'
}
const op_before = {
  value: 'before',
  label: '早于'
}
const op_after = {
  value: 'after',
  label: '晚于'
}
const op_isnull = {
  value: 'isnull',
  label: '为空'
}
const op_notnull = {
  value: 'notnull',
  label: '不为空'
}
const op_zero = {
  value: 'zero',
  label: '为0'
}
const op_notzero = {
  value: 'notzero',
  label: '不为0'
}
const op_between = {
  value: 'between',
  label: '范围'
}

export function getFinalOperators() {
  return [op_in, op_notin]
}

export function getOperators(type, multiple = false) {
  const opList = []
  switch (type) {
    case 'ALL':
      opList.push(op_like, op_notlike, op_start, op_end)
      break
    case 'ID':
    case 'TEXT':
    case 'TEXTAREA':
    case 'CODE':
      opList.push(op_like, op_notlike, op_start, op_end, op_eq, op_ne, op_isnull, op_notnull)
      // String
      break
    case 'INTEGER':
    case 'DECIMAL':
    case 'NUMBER':
    case 'CURRENCY':
    case 'CURRENCYW':
    case 'PERCENTAGE':
      // 数字
      opList.push(op_gt, op_ge, op_lt, op_le, op_zero, op_notzero, /* op_between, */op_eq, op_ne)
      break
    case 'BOOLEAN':
      // 状态
      opList.push(op_eq)
      break
    case 'WORKFLOW':
      // 审批状态
      opList.push(op_eq)
      break
    case 'AUDITOR':
      // 审核状态
      opList.push(op_eq)
      break
    case 'DATETIME':
      // 日期
      opList.push(op_between, op_before, op_after, op_eq, op_ne, op_isnull, op_notnull)
      break
    case 'RADIO':
    case 'CHECKBOX':
    case 'SELECT':
    case 'ENUMS':
    case 'DICT':
      // 选择
      opList.push(op_eq, op_ne, op_in, op_notin, op_isnull, op_notnull)
      break
    case 'USER':
    case 'ROLE':
    case 'ORGAN':
    case 'CUSTOMER':
    case 'COMPANY':
    case 'PROJECT':
    case 'CONTRACT':
    case 'CONTRACTSUB':
    case 'POSITION':
    case 'ACCOUNT':
    case 'ASSOCIATION':
      // 数据源
      if (multiple) {
        opList.push(op_in, op_notin, op_isnull, op_notnull)
      } else {
        opList.push(op_eq, op_ne, op_in, op_notin, op_isnull, op_notnull)
      }
      break
    default:
      break
  }
  return opList
}

export function getWFSOperators(type) {
  const opList = []
  switch (type) {
    case 'ALL':
      opList.push(op_like, op_notlike, op_start, op_end)
      break
    case 'ID':
    case 'TEXT':
    case 'TEXTAREA':
    case 'CODE':
      opList.push(op_like, op_notlike, op_start, op_end, op_eq, op_ne)
      // String
      break
    case 'INTEGER':
    case 'DECIMAL':
    case 'NUMBER':
    case 'CURRENCY':
    case 'CURRENCYW':
    case 'PERCENTAGE':
      // 数字
      opList.push(op_gt, op_ge, op_lt, op_le, op_eq, op_ne)
      break
    case 'WORKFLOW':
    case 'AUDITOR':
    case 'BOOLEAN':
      // 状态
      opList.push(op_eq, op_ne, op_in, op_notin)
      break
    case 'DATETIME':
      // 日期
      opList.push(op_before, op_after, op_eq, op_ne)
      break
    case 'RADIO':
    case 'CHECKBOX':
    case 'SELECT':
    case 'ENUMS':
    case 'DICT':
      // 选择
      opList.push(op_eq, op_ne, op_in, op_notin)
      break
    case 'ROLE':
    case 'ORGAN':
    case 'PROJECTROLE':
      opList.push(op_eq, op_ne, op_mix, op_notmix)
      break;
    case 'USER':
    case 'CUSTOMER':
    case 'COMPANY':
    case 'PROJECT':
    case 'CONTRACT':
    case 'CONTRACTSUB':
    case 'POSITION':
    case 'ACCOUNT':
    case 'ASSOCIATION':
      opList.push(op_eq, op_ne, op_in, op_notin, op_isnull, op_notnull)
      // 数据源
      break
    default:
      break
  }
  return opList
}

export function getSearchInputType(inputType) {
  let type = 'text'
  switch (inputType) {
    case 'ID':
    case 'TEXT':
    case 'TEXTAREA':
    case 'CODE':
      // String
      type = 'text'
      break
    case 'INTEGER':
    case 'DECIMAL':
    case 'NUMBER':
    case 'CURRENCY':
    case 'CURRENCYW':
    case 'PERCENTAGE':
      // 数字
      type = 'number'
      break
    case 'WORKFLOW':
    case 'AUDITOR':
    case 'BOOLEAN':
      // 状态
      type = 'status'
      break
    case 'DATETIME':
      // 日期
      type = 'date'
      break
    case 'RADIO':
    case 'CHECKBOX':
    case 'SELECT':
    case 'ENUMS':
    case 'DICT':
      // 选择
      type = 'select'
      break
    case 'USER':
    case 'ROLE':
    case 'ORGAN':
    case 'CUSTOMER':
    case 'COMPANY':
    case 'PROJECT':
    case 'CONTRACT':
    case 'CONTRACTSUB':
    case 'POSITION':
    case 'ACCOUNT':
    case 'ASSOCIATION':
      type = 'select'
      // 数据源
      break
    default:
      break
  }
  return type
}

