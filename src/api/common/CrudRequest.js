import { MessageBox, Message, Loading } from 'element-ui';
import request from "@/utils/request";
import BaseRequest from "@/api/common/BaseRequest";

export default class CrudRequest extends BaseRequest {
  // eslint-disable-next-line no-useless-constructor
  constructor(baseURL) {
    super(baseURL);
  }

  /**
   * 保存数据
   * @param {Entity} entity 数据对象
   * @param {Object} params 参数
   * @param {Object} options 配置
   * @return {Promise<AxiosResponse<any>>}
   */
  save(entity, params = {}, options = { isShowError: true, isShowSuccess: false }, parentId = null) {
    const { isShowError } = options;
    return new Promise((resolve, reject) => {
      request.post(`${this.getBaseURL(parentId)}`, params, entity).then(res => {
        if (isShowError === true && res.data.success !== true) {
          const errorCode = res.data.errorCode || '9001'
          const errorMessage = res.data.errorMessage || '系统错误'
          Message.error(`${errorCode}: ${errorMessage}`)
        }
        resolve(res);
      }, err => {
        reject(err);
      })
    });
  }

  /**
   * 更新数据
   * @param {Entity} entity 数据
   * @param {Object} params 参数
   * @param {Object} options 配置
   * @return {Promise<AxiosResponse<any>>}
   */
  update(entity, params = {}, options = { isShowError: true, isShowSuccess: false }, parentId = null) {
    const { isShowError } = options;
    return new Promise((resolve, reject) => {
      request.put(`${this.getBaseURL(parentId)}/${entity.id}`, params, entity).then(res => {
        if (isShowError === true && res.data.success !== true) {
          const errorCode = res.data.errorCode || '9001'
          const errorMessage = res.data.errorMessage || '系统错误'
          Message.error(`${errorCode}: ${errorMessage}`)
        }
        resolve(res)
      }, err => {
        reject(err)
      }).catch(e => {
        reject(e)
      })
    })
  }

  /**
   * 删除数据
   * @param {String} id 数据ID
   * @param {Object} opt 数据
   * @param {String} parentId 父对象ID
   * @return {Promise<AxiosResponse<any>>}
   */
  deleteById(id, opt = {}, parentId = null) {
    const options = Object.assign({}, { isConfirm: true, isShowError: true, isShowSuccess: false }, opt)
    const { isConfirm, isShowError } = options;
    return new Promise((resolve, reject) => {
      if (isConfirm) {
        MessageBox.confirm('此操作将永久删除该数据, 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then((confirm) => {
          request.delete(`${this.getBaseURL(parentId)}/${id}`).then(res => {
            if (isShowError === true && res.data.success !== true) {
              const errorCode = res.data.errorCode || '9001'
              const errorMessage = res.data.errorMessage || '系统错误'
              Message.error(`${errorCode}: ${errorMessage}`)
            }
            resolve(res)
          }, err => {
            reject(err)
          }).catch(e => {
            reject(e)
          })
        }).catch(e => {
          reject(e)
        })
      } else {
        request.delete(`${this.getBaseURL(parentId)}/${id}`).then(res => {
          if (isShowError && res.data.errorMessage) {
            const errorCode = res.data.errorCode || '9001'
            const errorMessage = res.data.errorMessage || '系统错误'
            Message.error(`${errorCode}: ${errorMessage}`)
            reject(res);
          } else {
            resolve(res);
          }
        }, err => {
          if (isShowError) {
            Message.error("删除失败");
          }
          reject(err);
        }).catch(e => {
          reject(e)
        })
      }
    })
  }

  /**
   * 查询列表
   * @param {Object} params 参数
   * @param {Object} data 数据
   * @param {Object} options 数据
   * @param {String} parentId 父ID
   * @return {Promise<AxiosResponse<any>>}
   */
  queryList(params = {}, data = {}, options = { loading: false }, parentId = null) {
    const _data = Object.assign({ pagination: false }, data);
    let loading = null
    if (options.loading === true) {
      loading = Loading.service({
        lock: true,
        text: '加载中...',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      });
    }
    return new Promise((resolve, reject) => {
      request.post(`${this.getBaseURL(parentId)}/query`, params, _data).then(res => {
        loading && loading.close();
        resolve(res);
      }, err => {
        reject(err);
        loading && loading.close();
      })
    });
  }

  /**
   * 查询列表
   * @param {Object} page 数据
   * @param {Object} options 数据
   * @return {Promise<AxiosResponse<any>>}
   */
  queryPage(page, params, options = { loading: true }) {
    page.limit = page.pageSize;
    if (page.searchInfo && page.searchInfo.filters && page.searchInfo.filters.length > 0) {
      page.query = page.searchInfo.filters[0].value ? page.searchInfo.filters[0].value[0] : ''
    }
    const _page = Object.assign({ pagination: false }, page)
    let loading = null
    if (options.loading === true) {
      loading = Loading.service({
        lock: true,
        text: '加载中...',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      })
    }
    return new Promise((resolve, reject) => {
      request.post(`${this.getBaseURL('null')}/query`, params, _page).then(res => {
        loading && loading.close()
        resolve(res)
      }, err => {
        reject(err)
        loading && loading.close()
      })
    })
  }

  /**
   * 查询列表
   * @param {Object} data 数据
   * @param {String} parentId 父ID
   * @param {Object} options 数据
   * @return {Promise<AxiosResponse<any>>}
   */
  queryDetailList(data, parentId, options = { loading: true }) {
    const _data = Object.assign({ pagination: false }, data);
    let loading = null
    if (options.loading === true) {
      loading = Loading.service({
        lock: true,
        text: 'Loading',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      });
    }
    return new Promise((resolve, reject) => {
      request.post(`${this.getBaseURL(parentId)}/query`, {}, _data).then(res => {
        loading && loading.close();
        resolve(res);
      }, err => {
        reject(err);
        loading && loading.close();
      })
    });
  }
}
