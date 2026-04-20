// 共享常量定义
export const defaultTreeProps = {
  idField: 'id',
  treeField: ['name'],
  parentField: 'parent_id',
  sortFields: ['code'],
  conFields: ['fullCode'],
  childrenField: 'children',
  isExpandAll: true,
  isServerTree: true,
  loadAllData: false
}

export const defaultQueryParams = {
  enabled: false,
  conFilter: null,
  conList: []
}
