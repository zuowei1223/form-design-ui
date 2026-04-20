
export class CalcVAT {
  static calc(row, props, modifiedProp, columns) {
    const decimals = CalcVAT.getPropsDecimal(props, columns);

    const num = Math.roundNumber(row[props.numProp], decimals[props.numProp]); // 数量
    let price = Math.roundNumber(row[props.priceProp], decimals[props.priceProp]); // 含税单价
    let amount = Math.roundNumber(row[props.amountProp], decimals[props.amountProp]); // 含税金额
    let nonTaxPrice = Math.roundNumber(row[props.nonTaxPriceProp], decimals[props.nonTaxPriceProp]); // 不含税单价
    let nonTaxAmount = Math.roundNumber(row[props.nonTaxAmountProp], decimals[props.nonTaxAmountProp]); // 不含税金额
    const taxRate = Math.roundNumber(row[props.taxRateProp] / 100, decimals[props.taxRateProp] + 2); // 税率
    let tax = Math.roundNumber(row[props.taxProp || ''], decimals[props.taxProp]); // 税额

    switch (modifiedProp) {
      case props.priceProp:
      case props.taxRateProp:
        nonTaxPrice = Math.roundNumber(price / (1 + taxRate), decimals[props.nonTaxPriceProp]);
        break;
      case props.nonTaxPriceProp:
        price = Math.roundNumber(nonTaxPrice * (1 + taxRate), decimals[props.priceProp]);
        break;
      case props.numProp:
      case props.amountProp:
      case props.nonTaxAmountProp:
        break;
    }
    amount = Math.roundNumber(price * num, decimals[props.amountProp]);
    nonTaxAmount = Math.roundNumber(nonTaxPrice * num, decimals[props.nonTaxAmountProp]);
    tax = Math.roundNumber(amount - nonTaxAmount, decimals[props.taxProp]);

    // 保存
    row[props.numProp] = num; // 数量
    row[props.priceProp] = price; // 含税单价
    row[props.amountProp] = amount; // 含税金额
    row[props.nonTaxPriceProp] = nonTaxPrice; // 不含税单价
    row[props.nonTaxAmountProp] = nonTaxAmount; // 不含税金额
    row[props.taxRateProp] = taxRate * 100; // 税率
    row[props.taxProp || ''] = tax; // 税额

    return row
  }

  static getDataKeyType(dataKey, columns) {
    const col = columns.find(e => e.dataKey === dataKey);
    return col ? col.dataType : 'NUMBER';
  }

  static getPropsDecimal(props, columns) {
    const decimals = {};
    for (const key in props) {
      const dataType = CalcVAT.getDataKeyType(props[key], columns);
      decimals[props[key]] = Math.getGlobalAccuracy(dataType + '_ACCURACY')
    }
    return decimals;
  }
}

export default CalcVAT
