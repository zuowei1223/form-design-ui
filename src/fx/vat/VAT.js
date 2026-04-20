import Format from "@/utils/Format";

export class VAT {
  static calc(dataKey, dataValue, rowObject, vatOptions) {
    let { vat_num, vat_price, vat_amount, vat_rate, vat_tax, vat_none_tax_price, vat_none_tax_amount } = this.getVatObject(dataKey, dataValue, rowObject)

    vat_num = Format.round(vat_num, VAT.getDecimals("vat_num", vatOptions))
    vat_price = Format.round(vat_price, VAT.getDecimals("vat_price", vatOptions))
    vat_amount = Format.round(vat_amount, VAT.getDecimals("vat_amount", vatOptions))
    vat_rate = Format.round(vat_rate / 100, 4)
    vat_tax = Format.round(vat_tax, VAT.getDecimals("vat_tax", vatOptions))
    vat_none_tax_price = Format.round(vat_none_tax_price, VAT.getDecimals("vat_none_tax_price", vatOptions))
    vat_none_tax_amount = Format.round(vat_none_tax_amount, VAT.getDecimals("vat_none_tax_amount", vatOptions))

    switch (dataKey) {
      case "vat_price":
      case "vat_rate":
        vat_none_tax_price = Format.round(vat_price / (1 + vat_rate), VAT.getDecimals('vat_none_tax_price', vatOptions));
        break
      case "vat_none_tax_price":
        vat_price = Math.roundNumber(vat_none_tax_price * (1 + vat_rate), VAT.getDecimals('vat_price', vatOptions));
        break
      case "vat_num":
      case "vat_amount":
      case "vat_none_tax_amount":
        break
      default:
        return new Error("字段名称不合法")
    }
    vat_amount = Format.round(vat_price * vat_num, VAT.getDecimals('vat_amount', vatOptions));
    vat_none_tax_amount = Format.round(vat_none_tax_price * vat_num, VAT.getDecimals('vat_none_tax_amount', vatOptions));
    vat_tax = Format.round(vat_amount - vat_none_tax_amount, VAT.getDecimals('vat_tax', vatOptions));
    // 税率
    vat_rate *= 100
    // 计算结果
    return { vat_num, vat_price, vat_amount, vat_rate, vat_tax, vat_none_tax_price, vat_none_tax_amount }
  }

  static getVatObject(dataKey, dataValue, rowObject) {
    const { vat_num, vat_price, vat_amount, vat_rate, vat_tax, vat_none_tax_price, vat_none_tax_amount } = rowObject
    const vatObject = { vat_num, vat_price, vat_amount, vat_rate, vat_tax, vat_none_tax_price, vat_none_tax_amount }
    vatObject[dataKey] = dataValue
    return vatObject
  }

  static getDecimals(dataKey, vatOptions) {
    const option = vatOptions[dataKey]
    const dataType = (option && option.dataType) || 'NUMBER'
    return Format.getGlobalAccuracy(dataType + '_ACCURACY')
  }
}

export default VAT
