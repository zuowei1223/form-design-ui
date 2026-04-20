export const FG_VAT = {
  name: 'VAT',
  label: '价税合计',

  fields: {
    VAT_NUM: createVATField('VAT_NUM', '数量', 4),
    VAT_PRICE: createVATField('VAT_PRICE', '单价', 2),
    VAT_AMOUNT: createVATField('VAT_AMOUNT', '金额', 2),
    VAT_RATE: createVATField('VAT_RATE', '税率', 2),
    VAT_TAX: createVATField('VAT_TAX', '税额', 2),
    VAT_NONE_TAX_PRICE: createVATField('VAT_NONE_TAX_PRICE', '不含税单价', 4),
    VAT_NONE_TAX_AMOUNT: createVATField('VAT_NONE_TAX_AMOUNT', '不含税金额', 2)
  }
}

export const VAT_FIELDS = Object.keys(FG_VAT.fields)

function createVATField(resolvedType, label, decimals) {
  const format = '#,##0.' + '0'.repeat(decimals)
  const name = resolvedType.toLowerCase()
  return {
    enabled: true,
    label: label,
    name: name,
    column_name: name,
    column_type: 'BigDecimal',
    type: 'NUMBER',
    resolvedType: resolvedType,
    groupType: "VAT",
    reserved: false,
    length: 20,
    decimals: decimals,
    format: format,
    comment: `价税-${label}，自动计算`
  }
}

export default FG_VAT

