export const FG_ADDRESS = {
  name: 'ADDRESS',
  label: '地址',

  fields: {
    ADDR_PROVINCE: createField('ADDR_PROVINCE', '省', 40),
    ADDR_CITY: createField('ADDR_CITY', '市', 40),
    ADDR_DISTRICT: createField('ADDR_DISTRICT', '区/县', 40),
    ADDR_DETAIL: createField('ADDR_DETAIL', '详细地址', 200)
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
    groupType: "ADDRESS",
    reserved: false,
    length: length,
    decimals: 0,
    comment: label
  }
}

export default FG_ADDRESS

