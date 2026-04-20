export const FG_ACCOUNT = {
  name: 'ACCOUNT',
  label: '账户',

  fields: {
    ACCOUNT_BANK: createField('ACCOUNT_BANK', '开户行', 100),
    ACCOUNT_NAME: createField('ACCOUNT_NAME', '账户名称', 100),
    ACCOUNT_NO: createField('ACCOUNT_NO', '账号', 40)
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
    groupType: "ACCOUNT",
    reserved: false,
    length: length,
    decimals: 0,
    comment: label
  }
}

export default FG_ACCOUNT

