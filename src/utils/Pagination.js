// 分页工具函数

// 获取默认分页对象
export function getDefaultPage() {
  return {
    pageNo: 1,
    pageSize: 10,
    totalRows: 0
  }
}

// 处理分页参数
export function handlePageParams(page, params) {
  return {
    pageNo: page.pageNo,
    pageSize: page.pageSize,
    ...params
  }
}
