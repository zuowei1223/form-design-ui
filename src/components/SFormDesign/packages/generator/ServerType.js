
export const InputType = [
  'TEXT',
  'EMAIL',
  'URL',
  'TEXTAREA',
  'BOOLEAN',
  'INTEGER',
  'DECIMAL',
  'NUMBER',
  'PRICE',
  'CURRENCY',
  'CURRENCYW',
  'PERCENTAGE',
  'SELECT',
  'DATE',
  'DATETIME',
  'YEARMONTH',
  'TIME',
  'CODE',
  'ENUMS',
  'DICT',
  'USER',
  'ROLE',
  'ORGAN',
  'CUSTOMER',
  'COMPANY',
  'PROJECT',
  'CONTRACT',
  'CONTRACTSUB',
  'POSITION',
  'PICTURE',
  'WORKFLOW',
  'AUDITOR',
  'FORMULA',
  'GETDATA',
  'ACCOUNT',
  'ASSOCIATION',

  'FINALACCOUNTIN',
  'FINALACCOUNTOUT',
  'REPORTRANGEDATE',

  // One to Many
  'SET',
  'ONETOMANY'
]

export const JavaType = [
  'String',
  'Clob',

  'Boolean',

  'Integer',
  'Long',
  'Double',
  'BigDecimal',

  'Timestamp',
  'Date',

  // Enum String
  'EnumType',

  // Many to One
  'Association',

  // One to Many
  'Composite'
]

export function getInputType(type) {
  if (!type && typeof type !== 'string') {
    return ''
  }
  return InputType.find(e => e.toUpperCase() === type.toUpperCase())
}

export function getJavaType(type) {
  if (!type && typeof type !== 'string') {
    return ''
  }
  return JavaType.find(e => e.toUpperCase() === type.toUpperCase())
}

export function convertToJavaType(inputType) {
  const type = getInputType(inputType)
  let javaType = null
  if (type) {
    switch (type) {
      case 'TEXT':
      case 'EMAIL':
      case 'URL':
      case 'TEXTAREA':
      case 'CODE':
        javaType = 'String'
        break
      case 'BOOLEAN':
        javaType = 'Boolean'
        break
      case 'INTEGER':
        javaType = 'Integer'
        break;
      case 'DECIMAL':
      case 'NUMBER':
      case 'PRICE':
      case 'CURRENCY':
      case 'CURRENCYW':
      case 'PERCENTAGE':
        javaType = 'Double'
        break
      case 'DATE':
      case 'DATETIME':
      case 'YEARMONTH':
      case 'TIME':
        javaType = 'Date'
        break
      case 'ENUMS':
        javaType = 'EnumType'
        break
      case 'DICT':
      case 'SELECT':
      case 'USER':
      case 'ROLE':
      case 'ORGAN':
      case 'CUSTOMER':
      case 'COMPANY':
      case 'PROJECT':
      case 'CONTRACT':
      case 'CONTRACTSUB':
      case 'POSITION':
      case 'PICTURE':
      case 'WORKFLOW':
      case 'AUDITOR':
      case 'FORMULA':
      case 'GETDATA':
      case 'ACCOUNT':
      case 'ASSOCIATION':
      case 'FINALACCOUNTIN':
      case 'FINALACCOUNTOUT':
        javaType = 'Association'
        break
      case 'REPORTRANGEDATE':
        javaType = 'String'
        break

      // One to Many
      case 'SET':
      case 'ONETOMANY':
      default:
    }
  }
  return javaType
}
