import { Message } from "element-ui";
import request from "@/utils/request";
import CrudRequest from "@/api/common/CrudRequest";

const baseURL = `/report/def`

export class ReportDefinitionApi extends CrudRequest {
  constructor() {
    super(baseURL);
  }

  queryReport(page) {
    page.limit = page.pageSize;
    if (page.searchInfo && page.searchInfo.filters && page.searchInfo.filters.length > 0) {
      page.query = page.searchInfo.filters[0].value ? page.searchInfo.filters[0].value[0] : ''
    }
    const _page = Object.assign({
      pagination: false
    }, page)
    return new Promise((resolve, reject) => {
      request.post(`${this.baseURL}/queryList`, {}, _page).then(res => {
        resolve(res)
      }, err => {
        reject(err)
      })
    })
  }

  /**
   * 根据Layout查询对象
   *
   * @param {String} layoutId
   * @return {Promise<unknown>}
   */
  loadDesignById(layoutId) {
    const url = `${baseURL}/loadDesignById/${layoutId}`;
    return new Promise((resolve, reject) => {
      request.post(url).then(res => {
        if (res.data.success === true) {
          if (res.data.model) {
            const layout = {}
            layout.layoutModel = res.data.model || {}
            try {
              layout.formConf = JSON.parse(layout.layoutModel.formConf)
              layout.sqlData = JSON.parse(layout.layoutModel.sql)
              layout.drawingList = JSON.parse(layout.layoutModel.fields) || []
              layout.authorities = layout.layoutModel.authorities || [];
              layout.confColumns = JSON.parse(layout.layoutModel.colConf || null) || [];
              resolve(layout)
            } catch (err) {
              this.disabled = true
              reject(res)
            }
          } else {
            Message.error(`表单=${layoutId}，未找到页面布局设计`)
            reject(res)
          }
        }
      }).catch(e => {
        reject(e)
      })
    })
  }

  updateReport(entity) {
    return request.put(`${baseURL}/updateReport`, {}, entity)
  }

  loadDashboard() {
    const url = `${baseURL}/loadDashboard`;
    return new Promise((resolve, reject) => {
      request.post(url).then(res => {
        if (res.data.success === true && res.data.model) {
          resolve(res)
        } else {
          reject(res)
        }
      }).catch(e => {
        reject(e)
      })
    })
  }

  getBILink(id) {
    return request.get(`${baseURL}/getBILink/${id}`)
  }

  exportAsJson(idList) {
    return request.post(`${baseURL}/exportAsJson`, {}, { idList })
  }

  importJSON(dataList) {
    return request.post(`${baseURL}/importJSON`, {}, dataList)
  }
}

export default new ReportDefinitionApi()
