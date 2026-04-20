export class ObjectBase {
  baseURL = '/xpm/object'

  /**
   * 取得 BaseURL
   * @return {string} 解码后的URL
   */
  getBaseURL() {
    return this.baseURL;
  }

  /**
   * 设置 BaseURL
   * @param baseURL url
   */
  setBaseURL(baseURL) {
    this.baseURL = baseURL
  }
}

export default ObjectBase;
