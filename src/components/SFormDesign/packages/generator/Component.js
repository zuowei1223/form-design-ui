import { getComponentByType } from './config'
import { getInputType, getJavaType } from './ServerType'

function getComponentField(item) {
  const type = getInputType(item.fieldType)
  let component = null
  let config = {}
  let format = null
  let isInputField = true
  let span = 12
  switch (type) {
    case 'CODE':
      component = getComponentByType('text')
      break
    case 'TEXT':
      component = getComponentByType('text')
      break
    case 'EMAIL':
      component = getComponentByType('text')
      break
    case 'URL':
      component = getComponentByType('text')
      break
    case 'TEXTAREA':
      component = getComponentByType('textarea')
      span = 24
      break
    case 'BOOLEAN':
      component = getComponentByType('radiogroup')
      format = {
        yes: '是',
        no: '否',
        all: ''
      }
      break
    case 'INTEGER':
      component = getComponentByType('number')
      format = '#,##0'
      break
    case 'DECIMAL':
      component = getComponentByType('number')
      format = '#,##0.00'
      break
    case 'NUMBER':
      component = getComponentByType('number')
      format = '#,##0.00'
      break
    case 'PRICE':
      component = getComponentByType('number')
      format = '#,##0.00'
      break
    case 'CURRENCY':
      component = getComponentByType('number')
      format = '#,##0.00'
      break
    case 'CURRENCYW':
      component = getComponentByType('number')
      format = '#,##0.00'
      break
    case 'PERCENTAGE':
      component = getComponentByType('number')
      format = '##0.00%'
      break
    case 'DATE':
    case 'DATETIME':
      format = 'YYYY-MM-DD'
      component = getComponentByType('date')
      break
    case 'YEARMONTH':
      format = 'yyyy-MM'
      component = getComponentByType('date')
      break
    case 'TIME':
      format = 'HH:mm'
      component = getComponentByType('date')
      break
    case 'SELECT':
      component = getComponentByType('select')
      config = {
        dataType: 'api',
        dataSource: {
          name: null,
          enumName: null,
          dictName: null
        },
        request: {
          url: null,
          params: null,
          data: null
        },
        response: {
          dataPath: 'rows',
          dataConsumer: 'data'
        }
      }
      break
    case 'ENUMS':
      component = getComponentByType('select')
      config = {
        dataType: 'naming',
        dataSource: {
          name: 'Enum',
          enumName: item.enumClass,
          dictName: null
        },
        request: {
          url: null,
          params: null,
          data: null
        },
        response: {
          dataPath: 'rows',
          dataConsumer: 'data'
        }
      }
      break
    case 'DICT':
      component = getComponentByType('select')
      config = {
        dataType: 'naming',
        dataSource: {
          name: 'Dict',
          enumName: null,
          dictName: item.dict.value || item.column && item.column.dict.value || null
        },
        request: {
          url: null,
          params: null,
          data: null
        },
        response: {
          dataPath: 'rows',
          dataConsumer: 'data'
        }
      }
      break
    case 'USER':
      component = getComponentByType('select')
      if (item.dataFullIndex === item.dataIndex) {
        item.dataFullIndex = item.dataIndex.concat('.realname')
        item.dataPath = item.dataFullIndex.split('.')
      }
      config = {
        dataType: 'naming',
        dataSource: {
          name: 'User',
          enumName: null,
          dictName: null
        },
        request: {
          url: null,
          params: null,
          data: null
        },
        response: {
          dataPath: 'rows',
          dataConsumer: 'data'
        }
      }
      break
    case 'ROLE':
      component = getComponentByType('select')
      if (item.dataFullIndex === item.dataIndex) {
        item.dataFullIndex = item.dataIndex.concat('.name_cn')
        item.dataPath = item.dataFullIndex.split('.')
      }
      config = {
        dataType: 'naming',
        dataSource: {
          name: 'Role',
          enumName: null,
          dictName: null
        },
        request: {
          url: null,
          params: null,
          data: null
        },
        response: {
          dataPath: 'rows',
          dataConsumer: 'data'
        }
      }
      break
    case 'ORGAN':
      component = getComponentByType('select')
      if (item.dataFullIndex === item.dataIndex) {
        item.dataFullIndex = item.dataIndex.concat('.name')
        item.dataPath = item.dataFullIndex.split('.')
      }
      config = {
        dataType: 'naming',
        dataSource: {
          name: 'Organ',
          enumName: null,
          dictName: null
        },
        request: {
          url: null,
          params: null,
          data: null
        },
        response: {
          dataPath: 'rows',
          dataConsumer: 'data'
        }
      }
      break
    case 'CUSTOMER':
      component = getComponentByType('select')
      if (item.dataFullIndex === item.dataIndex) {
        item.dataFullIndex = item.dataIndex.concat('.name')
        item.dataPath = item.dataFullIndex.split('.')
      }
      config = {
        dataType: 'naming',
        dataSource: {
          name: 'Customer',
          enumName: null,
          dictName: null
        },
        request: {
          url: null,
          params: null,
          data: null
        },
        response: {
          dataPath: 'rows',
          dataConsumer: 'data'
        }
      }
      break
    case 'COMPANY':
      component = getComponentByType('select')
      if (item.dataFullIndex === item.dataIndex) {
        item.dataFullIndex = item.dataIndex.concat('.name')
        item.dataPath = item.dataFullIndex.split('.')
      }
      config = {
        dataType: 'naming',
        dataSource: {
          name: 'Company',
          enumName: null,
          dictName: null
        },
        request: {
          url: null,
          params: null,
          data: null
        },
        response: {
          dataPath: 'rows',
          dataConsumer: 'data'
        }
      }
      break
    case 'PROJECT':
      component = getComponentByType('select')
      if (item.dataFullIndex === item.dataIndex) {
        item.dataFullIndex = item.dataIndex.concat('.name')
        item.dataPath = item.dataFullIndex.split('.')
      }
      config = {
        dataType: 'naming',
        dataSource: {
          name: 'Project',
          enumName: null,
          dictName: null
        },
        request: {
          url: null,
          params: null,
          data: null
        },
        response: {
          dataPath: 'rows',
          dataConsumer: 'data'
        }
      }
      break
    case 'CONTRACT':
      component = getComponentByType('select')
      if (item.dataFullIndex === item.dataIndex) {
        item.dataFullIndex = item.dataIndex.concat('.name')
        item.dataPath = item.dataFullIndex.split('.')
      }
      config = {
        dataType: 'naming',
        dataSource: {
          name: 'Contract',
          enumName: null,
          dictName: null
        },
        request: {
          url: null,
          params: null,
          data: null
        },
        response: {
          dataPath: 'rows',
          dataConsumer: 'data'
        }
      }
      break
    case 'CONTRACTSUB':
      component = getComponentByType('select')
      if (item.dataFullIndex === item.dataIndex) {
        item.dataFullIndex = item.dataIndex.concat('.name')
        item.dataPath = item.dataFullIndex.split('.')
      }
      config = {
        dataType: 'naming',
        dataSource: {
          name: 'ContractSub',
          enumName: null,
          dictName: null
        },
        request: {
          url: null,
          params: null,
          data: null
        },
        response: {
          dataPath: 'rows',
          dataConsumer: 'data'
        }
      }
      break
    case 'POSITION':
      component = getComponentByType('select')
      if (item.dataFullIndex === item.dataIndex) {
        item.dataFullIndex = item.dataIndex.concat('.label')
        item.dataPath = item.dataFullIndex.split('.')
      }
      config = {
        dataType: 'naming',
        dataSource: {
          name: 'Position',
          enumName: null,
          dictName: null
        },
        request: {
          url: null,
          params: null,
          data: null
        },
        response: {
          dataPath: 'rows',
          dataConsumer: 'data'
        }
      }
      break
    case 'ACCOUNT':
      component = getComponentByType('select')
      if (item.dataFullIndex === item.dataIndex) {
        item.dataFullIndex = item.dataIndex.concat('.name')
        item.dataPath = item.dataFullIndex.split('.')
      }
      config = {
        dataType: 'naming',
        dataSource: {
          name: 'Account',
          enumName: null,
          dictName: null
        },
        request: {
          url: null,
          params: null,
          data: null
        },
        response: {
          dataPath: 'rows',
          dataConsumer: 'data'
        }
      }
      break
    case 'ASSOCIATION':
      component = getComponentByType('select')
      config = {
        dataType: 'api',
        dataSource: {
          name: null,
          enumName: null,
          dictName: null
        },
        request: {
          url: null,
          params: null,
          data: null
        },
        response: {
          dataPath: 'rows',
          dataConsumer: 'data'
        }
      }
      break
    case 'FINALACCOUNTIN':
      component = getComponentByType('select')
      break
    case 'FINALACCOUNTOUT':
      component = getComponentByType('select')
      break
    case 'REPORTRANGEDATE':
      component = getComponentByType('select')
      break
    case 'PICTURE':
      isInputField = false
      component = getComponentByType('file')
      break
    case 'FORMULA':
      isInputField = false
      component = getComponentByType('function')
      break
    case 'GETDATA':
      isInputField = false
      component = getComponentByType('function')
      break
    case 'WORKFLOW':
      isInputField = false
      component = getComponentByType('function')
      break
    case 'AUDITOR':
      isInputField = false
      component = getComponentByType('function')
      break
    case 'SET':
      isInputField = false
      component = getComponentByType('function')
      break
    case 'ONETOMANY':
      isInputField = false
      component = getComponentByType('function')
      break
    default:
      break
  }
  if (component && isInputField) {
    bindData(component, item, span)
    Object.assign(component.__config__, { format: format }, config)
  }
  return component
}

function getComponentColumn(item) {
  const type = getJavaType(item.javaType)
  let component = null
  let isInputField = true
  const span = 12
  switch (type) {
    case 'String':
      isInputField = false
      component = getComponentByType('text')
      break
    case 'Clob':
      isInputField = false
      component = getComponentByType('text')
      break
    case 'Boolean':
      break
    case 'Integer':
    case 'Long':
      isInputField = false
      component = getComponentByType('text')
      break
    case 'Double':
    case 'BigDecimal':
      isInputField = false
      component = getComponentByType('text')
      break
    case 'Timestamp':
    case 'Date':
      isInputField = false
      component = getComponentByType('text')
      break
    // Enum String
    case 'EnumType':
      isInputField = false
      component = getComponentByType('text')
      break
    // Many to One
    case 'Association':
      isInputField = false
      component = getComponentByType('text')
      break
    // One to Many
    case 'Composite':
      isInputField = false
      component = getComponentByType('text')
      break
  }
  if (component && isInputField) {
    bindData(component, item, span, true)
  }
  return component
}

function bindData(component, item, span, isColumn) {
  const config = component.__config__
  if (config) {
    config.span = span
    config._compnent_span_ = span
    config.label = item.label || config.label || null
    config.__vModel__ = item.dataIndex
    component.__vModel__ = item.dataIndex

    let isPersist = false
    let columnId = ''
    let columnName = ''
    let javaType = ''
    let dataType = ''
    let dataFullIndex = ''
    let dataPath = []
    if (isColumn === true) {
      isPersist = item.dynamicColumn !== true
      columnId = item.id
      columnName = item.name
      javaType = item.javaType
      dataType = item.dataType
      dataFullIndex = item.name
      dataPath = dataFullIndex.split('.')
    } else {
      isPersist = item.column && item.column.id && true
      columnId = item.column && item.column.id || ''
      columnName = item.column && item.column.name || ''
      javaType = item.javaType
      dataType = item.dataType
      dataFullIndex = item.fullName || item.name
      dataPath = dataFullIndex.split('.')
    }
    Object.assign(config.bind, {
      type: isPersist === true ? 'Persist' : 'Transient', // Persist | Transient
      id: columnId, // column id (Persist Only)
      name: columnName, // column name  (Persist Only)
      javaType: javaType, // String | Integer | Double | Boolean | Timestamp | Date | Object | List*不支持，按String数组处理 (Persist or Transient)
      dataType: dataType, // Basic | Object | List (Persist or Transient)
      dataFullIndex: dataFullIndex,
      dataPath: dataPath
    })
  }
}

export function getComponent(item) {
  if (item.fieldType) {
    return getComponentField(item)
  }

  if (item.javaType) {
    return getComponentColumn(item)
  }

  return null
}
