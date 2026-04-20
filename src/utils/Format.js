/**
 * 格式化工具函数
 */
export function round(num, decimal) {
  if (isNaN(num)) {
    return 0;
  }
  num = Number(Number(num).toFixed(10));
  if (typeof decimal === 'string') {
    decimal = 2;
  }
  decimal = decimal === 0 ? 0 : decimal || 2;
  const p1 = Math.pow(10, decimal + 1);
  const p2 = Math.pow(10, decimal);
  return Math.round(num * p1 / 10) / p2;
}

export default {
  /**
   * 格式化日期
   * @param date
   * @param format
   * @returns {string}
   */
  formatDate(date, format = 'YYYY-MM-DD HH:mm:ss') {
    if (!date) return '';
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    const seconds = String(d.getSeconds()).padStart(2, '0');

    return format
      .replace('YYYY', year)
      .replace('MM', month)
      .replace('DD', day)
      .replace('HH', hours)
      .replace('mm', minutes)
      .replace('ss', seconds);
  },

  /**
   * 格式化数字
   * @param num
   * @param decimals
   * @returns {string}
   */
  formatNumber(num, decimals = 2) {
    if (num === null || num === undefined) return '';
    return Number(num).toFixed(decimals);
  },

  /**
   * 四舍五入
   * @param num
   * @param decimal
   * @returns {number}
   */
  round(num, decimal) {
    return round(num, decimal);
  }
};
