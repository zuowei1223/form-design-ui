export class DateUtils {
  /**
   * 今天
   * @return {Date[]}
   */
  static today() {
    return this.range('day')
  }

  /**
   * 本周
   * @return {Date[]}
   */
  static toweek() {
    return this.range('week')
  }

  /**
   * 本月
   * @return {Date[]}
   */
  static tomonth() {
    return this.range('month')
  }

  /**
   * 本季度
   * @return {Date[]}
   */
  static toquarter() {
    return this.range('quarter')
  }

  /**
   * 本年
   * @return {Date[]}
   */
  static toyear() {
    return this.range('year')
  }

  /**
   * 半年
   * @return {Date[]}
   */
  static tohalfyear() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth()
    if (month < 7) {
      // 1-6月
      return [new Date(year, 0, 1), window.moment(new Date(year, 5, 30)).endOf('day').toDate()]
    } else {
      // 7-12月
      return [new Date(year, 6, 1), window.moment(new Date(year, 12, 31)).endOf('day').toDate()]
    }
  }

  /**
   * 上周
   * @return {[Date, Date]}
   */
  static preweek() {
    return this.subtract_range(1, 'week')
  }

  /**
   * 上月
   * @return {[Date, Date]}
   */
  static premonth() {
    return this.subtract_range(1, 'month')
  }

  /**
   * 上季度
   * @return {[Date, Date]}
   */
  static prequarter() {
    return this.subtract_range(1, 'quarter')
  }

  /**
   * 去年
   * @return {[Date, Date]}
   */
  static preyear() {
    return this.subtract_range(1, 'year')
  }

  /**
   * 前年
   * @return {[Date, Date]}
   */
  static preyear2() {
    return this.subtract_range(2, 'year')
  }

  static range(unitOfTime) {
    return [window.moment().startOf(unitOfTime).toDate(), window.moment().endOf(unitOfTime).toDate()]
  }

  static subtract_range(number, unitOfTime) {
    return [window.moment().subtract(number, unitOfTime).startOf(unitOfTime).toDate(), window.moment().subtract(number, unitOfTime).endOf(unitOfTime).toDate()]
  }

  static getRangeOptions() {
    return [
      {
        key: 'today',
        title: '今天',
        value: this.today(),
        group: 1
      },
      {
        key: 'to_week',
        title: '本周',
        value: this.toweek(),
        group: 1
      },
      {
        key: 'to_month',
        title: '本月',
        value: this.tomonth(),
        group: 1
      },
      {
        key: 'to_quarter',
        title: '本季度',
        value: this.toquarter(),
        group: 2
      },
      {
        key: 'to_year',
        title: '本年',
        value: this.toyear(),
        group: 2
      },
      {
        key: 'to_halfyear',
        title: '半年',
        value: this.tohalfyear(),
        group: 2
      },
      {
        key: 'pre_week',
        title: '上周',
        value: this.preweek(),
        group: 3
      },
      {
        key: 'pre_month',
        title: '上月',
        value: this.premonth(),
        group: 3
      },
      {
        key: 'pre_quarter',
        title: '上季度',
        value: this.prequarter(),
        group: 3
      },
      {
        key: 'pre_year',
        title: '去年',
        value: this.preyear(),
        group: 4
      },
      {
        key: 'pre_year2',
        title: '前年',
        value: this.preyear2(),
        group: 4
      }
    ]
  }

  static getDateRange(key) {
    return this.getRangeOptions().find(e => e.key === key)
  }

  static getDateRangeValue(key) {
    const op = this.getDateRange(key)
    return op && op.value || []
  }
}

export default class extends DateUtils {
}
