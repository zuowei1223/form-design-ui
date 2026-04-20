import request from "@/utils/request";
import ObjectBase from "@/api/object/ObjectBase";
import { deepClone } from "@/utils";

export class QueryObjectApi extends ObjectBase {
  /**
   * 查询列表
   * @param {String} formCode 表单唯一识别码
   * @param {Object} _page 数据
   * @param {Object} params 参数
   * @param {Object} options 数据
   * @return {Promise<AxiosResponse<any>>}
   */
  queryList(formCode, _page = {}) {
    const page = deepClone(_page)
    const data = Object.assign({
      pagination: false
    },
    page,
    {
      formCode: formCode
    })
    if ((!page.searchInfo.orders || page.searchInfo.orders.length === 0) && Array.isArray(page.searchInfo.defaultOrders)) {
      data.searchInfo.orders = [...page.searchInfo.defaultOrders]
    }
    data.searchInfo.filters = data.searchInfo.filters || []
    if (Array.isArray(page.searchInfo.defaultFilters)) {
      data.searchInfo.filters = data.searchInfo.filters.concat(page.searchInfo.defaultFilters)
    }
    return new Promise((resolve, reject) => {
      request.post(`${this.getBaseURL()}/queryList`, {}, data).then(res => {
        resolve(res)
      }, err => {
        reject(err)
      })
    })
  }

  queryByFieldValueList(page) {
    return new Promise((resolve, reject) => {
      request.post(`${this.getBaseURL()}/queryByFieldValueList`, {}, page).then(res => {
        resolve(res)
      }, err => {
        reject(err)
      })
    })
  }

  exportExcel(page) {
    return request.download(`${this.getBaseURL()}/exportExcel`, page)
  }
}

export default new QueryObjectApi();
