/**
 * 构建树结构
 * @param treeProps 树结构化数据配置项
 * @param dataList 列表数据
 */
export function buildClientTree(treeProps, dataList) {
  const { idField, parentField, childrenField } = treeProps
  const resultList = []
  dataList.forEach(data => {
    data[childrenField] = data[childrenField] || []
    const pValue = data[parentField]
    const parent = pValue ? dataList.find(e => e[idField] === pValue) : null;
    if (pValue && parent) {
      data.level = parent.level + 1
      parent[childrenField] = parent[childrenField] || []
      parent[childrenField].push(data)
    } else {
      data.level = 0
      resultList.push(data)
    }
  })
  return resultList
}

export function getFirstLevelData(treeProps, dataList) {
  const { parentField } = treeProps
  const resultList = []
  dataList.forEach(data => {
    const pValue = data[parentField]
    if (!pValue) {
      data.level = 0
      resultList.push(data)
    }
  })
  return resultList
}

export function getTreeChildrenData(treeProps, parent, dataList) {
  const { idField, parentField } = treeProps
  const resultList = dataList.filter(e => e[parentField] === parent[idField])
  resultList.forEach((data) => {
    data.level = parent.depth + 1
  })
  return resultList
}

export function findRecordById(dataList, id) {
  if (dataList && dataList.length > 0) {
    // 查找
    const pNode = dataList.find(node => node.id === id)
    if (pNode) {
      return pNode
    }
    for (const node of dataList) {
      const pNode = findRecordById(node.children, id)
      if (pNode) {
        return pNode
      }
    }
  }
  return null
}

export function renewWBSCode(parent, children) {
  if (children && children.length > 0) {
    children.forEach((row, index) => {
      const pcode = parent ? parent.code + '.' : ''
      row.code = pcode + (index + 1)
      renewWBSCode(row, row.children)
    })
  }
}
