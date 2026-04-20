
// 金额
const amountProp = 'amount'
// 取值方式
const valSourceProp = 'valSource'
// 成本科目
const finalAccountProp = 'FINAL_ACCOUNT_ID'

export class CalcCost {
  static calcAccount(accountList, accountMap, parent = null) {
    this._private_calcAccount(accountList, accountMap, parent)
  }

  static _private_calcAccount(accountList, accountMap, parent = null) {
    const that = this
    accountList.forEach(e => {
      if (Array.isArray(e.children) && e.children.length > 0) {
        that.calcAccount(e.children, accountMap, e);
      }
      const account = e[finalAccountProp]
      switch (e[valSourceProp]) {
        case 'Input':
          e[amountProp] = Math.roundCurrencyAcc(e[amountProp]);
          break
        case 'List':
          if (accountMap[account] !== undefined) {
            e[amountProp] = Math.roundCurrencyAcc(accountMap[account]);
          }
          break
        case 'Formula':
          break
        case 'Sum':
          e[amountProp] = that.sumAccount(e.children)
          break
      }
    })
  }

  static sumAccount(children) {
    let sum = 0
    if (Array.isArray(children) && children.length > 0) {
      children.forEach(e => {
        sum += (e[amountProp] || 0)
      })
    }
    return Math.roundCurrencyAcc(sum)
  }

  static calcSumTree(accountList, parent = null) {
    const that = this
    accountList.forEach(e => {
      if (Array.isArray(e.children) && e.children.length > 0) {
        that.calcSumTree(e.children, e);
      }
      switch (e[valSourceProp]) {
        case 'Input':
        case 'List':
          e[amountProp] = Math.roundCurrencyAcc(e[amountProp]);
          break
        case 'Formula':
          break
        case 'Sum':
          e[amountProp] = that.sumAccount(e.children)
          break
      }
    })
  }

  static getRecordByCode(code, accountList) {
    if (Array.isArray(accountList) && accountList.length > 0) {
      let match
      for (let i = 0; i < accountList.length; i++) {
        const e = accountList[i];
        if (e['FINAL_ACCOUNT_ID.fullCode'] === code) {
          match = e
          return match
        }
        if (Array.isArray(e.children) && e.children.length > 0) {
          match = this.getRecordByCode(code, e.children)
          if (match) {
            return match
          }
        }
      }
      return match
    }
    return undefined
  }
}

export default CalcCost;
