export const FG_MATERIAL = {
  name: 'FG_MATERIAL',
  label: '材料扩展字段',

  fields: {
    MATL_STR1: createTextField('MATL_STR1', '材料备用文本1', 255),
    MATL_STR2: createTextField('MATL_STR2', '材料备用文本2', 255),
    MATL_STR3: createTextField('MATL_STR3', '材料备用文本3', 255),
    MATL_STR4: createTextField('MATL_STR4', '材料备用文本4', 255),
    MATL_STR5: createTextField('MATL_STR5', '材料备用文本5', 255),
    MATL_STR6: createTextField('MATL_STR6', '材料备用文本6', 255),
    MATL_STR7: createTextField('MATL_STR7', '材料备用文本7', 255),
    MATL_STR8: createTextField('MATL_STR8', '材料备用文本8', 255),
    MATL_STR9: createTextField('MATL_STR9', '材料备用文本9', 255),
    MATL_STR10: createTextField('MATL_STR10', '材料备用文本10', 255),
    MATL_NUM1: createNumberField('MATL_NUM1', '材料备用数字1', 0, 2),
    MATL_NUM2: createNumberField('MATL_NUM2', '材料备用数字2', 0, 2),
    MATL_NUM3: createNumberField('MATL_NUM3', '材料备用数字3', 0, 2),
    MATL_NUM4: createNumberField('MATL_NUM4', '材料备用数字4', 0, 2),
    MATL_NUM5: createNumberField('MATL_NUM5', '材料备用数字5', 0, 2)
  }
}

function createTextField(resolvedType, label, length) {
  const name = resolvedType.toLowerCase();
  return {
    enabled: true,
    label: label,
    name: name,
    column_name: name,
    column_type: 'String',
    type: 'TEXT',
    resolvedType: resolvedType,
    groupType: "MATERIAL",
    reserved: false,
    length: length,
    decimals: 0,
    comment: label
  }
}

function createNumberField(resolvedType, label, defaultVal, decimals) {
  const name = resolvedType.toLowerCase();
  return {
    enabled: true,
    label: label,
    name: name,
    column_name: name,
    column_type: 'BigDecimal',
    type: 'NUMBER',
    resolvedType: resolvedType,
    groupType: "MATERIAL",
    reserved: false,
    length: 24,
    defaultValue: 0,
    decimals: decimals,
    comment: label
  }
}

export default FG_MATERIAL
