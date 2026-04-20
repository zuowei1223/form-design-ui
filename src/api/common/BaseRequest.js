import request from "@/utils/request";

export default class BaseRequest {
  baseURL;

  constructor(baseURL) {
    this.baseURL = baseURL;
  }

  /**
   * 根据ID查找对象
   * @param {String} id
   * @param {String} parentId
   * @return {Promise<AxiosResponse<any>>}
   */
  getById(id, parentId = null) {
    return request.get(`${this.getBaseURL(parentId)}/${id}`);
  }

  /**
   * 取得baseURL
   * @param {String} parentId
   * @return {String}
   */
  getBaseURL(parentId = null) {
    return this.baseURL.replace('{PARENT_ID}', parentId || 'null');
  }
}
