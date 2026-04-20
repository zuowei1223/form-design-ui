const defaultSqlParams = []

export function getSqlParam(dpId) {
  return {
    id: dpId,
    name: 'param_' + dpId,
    type: 'params',
    fieldType: 'TEXT',
    description: '',
    isFilter: false,
    field: null
  }
}

export default defaultSqlParams
