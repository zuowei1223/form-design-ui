export const FG_INVOICE = {
  name: 'FG_INVOICE',
  label: '开票信息',

  fields: {
    INV_TAX_NO: createField('INV_TAX_NO', '税号', 40),
    INV_NAME: createField('INV_NAME', '账户名称', 100),
    INV_BANK: createField('INV_BANK', '开户银行', 100),
    INV_ACCOUNT: createField('INV_ACCOUNT', '账号', 40),
    INV_ADDRESS: createField('INV_ADDRESS', '详细地址', 200),
    INV_TEL: createField('INV_TEL', '联系电话', 20)
  }
}

function createField(resolveType, label, length) {
  const name = resolveType.toLowerCase()
  return {
    enabled: true,
    label: label,
    name: name,
    column_name: name,
    column_type: 'String',
    type: 'TEXT',
    resolveType: resolveType,
    groupType: "INVOICE",
    reserved: false,
    length: length,
    decimals: 0,
    comment: label
  }
}

export default FG_INVOICE

