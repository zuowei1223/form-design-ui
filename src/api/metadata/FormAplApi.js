import request from '@/utils/request'

// 代码库 表单代码Api

export default {
  // 保存
  save: function (model) {
    return request({
      url: '/admin/formApl/save',
      method: 'post',
      data: model
    })
  },
  // 详情
  detail: function (id) {
    return request({
      url: '/admin/formApl/' + id,
      method: 'get'
    })
  },
  // 列表
  list: function (params) {
    return request({
      url: '/admin/formApl/list',
      method: 'get',
      params: params
    })
  },
  // 分页
  queryPage: function (page, params) {
    return request({
      url: '/admin/formApl/queryPage',
      method: 'get',
      params: {
        pageNo: page.pageNo,
        pageSize: page.pageSize,
        ...params
      }
    })
  },
  // 删除
  remove: function (id) {
    return request({
      url: '/admin/formApl/delete/' + id,
      method: 'delete'
    })
  },
  // 编译
  compile: function (id) {
    return request({
      url: '/admin/formApl/compile/' + id,
      method: 'get'
    })
  },
  // 启用/禁用
  enable: function (id, enabled) {
    return request({
      url: '/admin/formApl/enable/' + id + '/' + enabled,
      method: 'get'
    })
  },
  // 函数列表
  funcList: function (params) {
    return request({
      url: '/admin/formApl/funcList',
      method: 'get',
      params: params
    })
  }
}
