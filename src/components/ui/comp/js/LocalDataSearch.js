/**
 * 本地查询
 * @param tableData 数据
 * @param searchFilterData 查询条件对象
 * @return [*]
 */
export function localDataSearch(tableData, searchFilterData) {
  const { field, op } = (searchFilterData || {})
  if (field && op && searchFilterData.value) {
    const value = searchFilterData.value && searchFilterData.value[0] || null

    // 全字段模糊查询
    if (field === '*' && op === 'like') {
      if (value) {
        return tableData.filter(x => {
          let isFind = false
          const keys = x ? Object.keys(x) : []
          if (Array.isArray(keys)) {
            for (let i = 0; i < keys.length; i++) {
              const key = keys[i]
              if (x[key] && typeof x[key] === 'string') {
                if (x[key].indexOf(value) > -1) {
                  isFind = true
                  break
                }
              }
            }
          }
          return isFind
        })
      } else {
        return tableData
      }
    }

    switch (op) {
      case 'eq':
        return value ? tableData.filter(x => x[field] === value) : tableData
      case 'ne':
        return value ? tableData.filter(x => x[field] !== value) : tableData
      case 'gt':
        return value ? tableData.filter(x => x[field] > value) : tableData
      case 'ge':
        return value ? tableData.filter(x => x[field] >= value) : tableData
      case 'lt':
        return value ? tableData.filter(x => x[field] < value) : tableData
      case 'le':
        return value ? tableData.filter(x => x[field] <= value) : tableData
      case 'like':
        return value ? tableData.filter(x => x[field] && typeof x[field] === 'string' && x[field].indexOf(value) !== -1) : tableData
      case 'notlike':
        return value ? tableData.filter(x => x[field] && typeof x[field] === 'string' && x[field].indexOf(value) === -1) : tableData
      case 'start':
        return value ? tableData.filter(x => x[field] && typeof x[field] === 'string' && x[field].startsWith(value) !== -1) : tableData
      case 'end':
        return value ? tableData.filter(x => x[field] && typeof x[field] === 'string' && x[field].endsWith(value) !== -1) : tableData
      case 'before':
        return value ? tableData.filter(x => x[field] && new Date(x[field]) < value) : tableData
      case 'after':
        return value ? tableData.filter(x => x[field] && new Date(x[field]) > value) : tableData
      case 'isnull':
        return tableData.filter(x => !x[field])
      case 'notnull':
        return tableData.filter(x => x[field])
      case 'zero':
        return tableData.filter(x => x[field] === 0)
      case 'notzero':
        return tableData.filter(x => x[field] !== 0)
      case 'in':
        if (searchFilterData.value && searchFilterData.value.length > 0) {
          return tableData.filter(x => searchFilterData.value.indexOf(x[field]) >= 0)
        } else {
          return tableData
        }
      case 'notin':
        if (searchFilterData.value && searchFilterData.value.length > 0) {
          return tableData.filter(x => searchFilterData.value.indexOf(x[field]) < 0)
        } else {
          return tableData
        }
      case 'between':
        if (searchFilterData.value && searchFilterData.value.length === 2) {
          const start = searchFilterData.value[0]
          const end = searchFilterData.value[1]
          return tableData.filter(x => x[field] && (new Date(x[field]) > start && new Date(x[field]) < end))
        } else {
          return tableData
        }
      default:
        break;
    }
  }
  return tableData
}
