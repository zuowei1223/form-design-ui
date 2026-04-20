/**
 * 认证相关工具函数
 */
export function getToken() {
  return localStorage.getItem('token') || '';
}

export default {
  /**
   * 获取Token
   * @returns {string}
   */
  getToken() {
    return localStorage.getItem('token') || '';
  },

  /**
   * 设置Token
   * @param token
   */
  setToken(token) {
    localStorage.setItem('token', token);
  },

  /**
   * 移除Token
   */
  removeToken() {
    localStorage.removeItem('token');
  },

  /**
   * 获取租户ID
   * @returns {string}
   */
  getTenant() {
    return localStorage.getItem('tenantId') || '';
  },

  /**
   * 设置租户ID
   * @param tenantId
   */
  setTenant(tenantId) {
    localStorage.setItem('tenantId', tenantId);
  },

  /**
   * 获取刷新Token
   * @returns {string}
   */
  getRefreshToken() {
    return localStorage.getItem('refreshToken') || '';
  },

  /**
   * 设置刷新Token
   * @param refreshToken
   */
  setRefreshToken(refreshToken) {
    localStorage.setItem('refreshToken', refreshToken);
  },

  /**
   * 获取过期时间
   * @returns {number}
   */
  getExpireTime() {
    const expireTime = localStorage.getItem('expireTime');
    return expireTime ? parseInt(expireTime) : null;
  },

  /**
   * 设置过期时间
   * @param expireTime
   */
  setExpireTime(expireTime) {
    localStorage.setItem('expireTime', expireTime.toString());
  }
};
