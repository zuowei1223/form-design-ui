export const NumberFormat = [
  {
    label: '小数',
    type: 'number',
    format: '#,##0.00',
    prefix: '',
    suffix: '',
    isNumeric: true
  },
  {
    label: '整数',
    type: 'int',
    format: '#,##0',
    prefix: '',
    suffix: '',
    isNumeric: true
  }
]

export const ExtDateFormat = [
  {
    label: '日期',
    type: 'date',
    format: 'Y-m-d',
    isDate: true
  },
  {
    label: '日期时间',
    type: 'datetime',
    format: 'Y-m-d H:i',
    isDate: true
  },
  {
    label: '年月',
    type: 'yearmonth',
    format: 'Y-m',
    isDate: true
  },
  {
    label: '月日',
    type: 'monthday',
    format: 'm-d',
    isDate: true
  },
  {
    label: '时',
    type: 'hour',
    format: 'H',
    isDate: true
  },
  {
    label: '分',
    type: 'min',
    format: 'i',
    isDate: true
  },
  {
    label: '时分',
    type: 'hourmin',
    format: 'H:i',
    isDate: true
  },
  {
    label: '时分秒',
    type: 'hourminsec',
    format: 'H:i:s',
    isDate: true
  }
]

export const DateFormat = [
  {
    label: '日期',
    type: 'date',
    format: 'YYYY-MM-DD',
    isDate: true
  },
  {
    label: '日期时间',
    type: 'datetime',
    format: 'YYYY-MM-DD HH:mm',
    isDate: true
  },
  {
    label: '年月',
    type: 'yearmonth',
    format: 'yyyy-MM',
    isDate: true
  },
  {
    label: '月日',
    type: 'monthday',
    format: 'MM-dd',
    isDate: true
  },
  {
    label: '时',
    type: 'hour',
    format: 'HH',
    isDate: true
  },
  {
    label: '分',
    type: 'min',
    format: 'mm',
    isDate: true
  },
  {
    label: '时分',
    type: 'hourmin',
    format: 'HH:mm',
    isDate: true
  },
  {
    label: '时分秒',
    type: 'hourminsec',
    format: 'HH:mm:ss',
    isDate: true
  }
]

export const Transforms = [
  {
    label: '状态',
    type: 'boolean',
    format: 'boolean',
    isBoolean: true
  },
  {
    label: '枚举',
    type: 'enum',
    format: 'enum'
  }
]

export const FormatGroup = [
  {
    key: 'NumberFormat',
    label: '数字金额',
    list: NumberFormat
  },
  {
    key: 'DateFormat',
    label: '日期时间',
    list: DateFormat
  },
  {
    key: 'Transforms',
    label: '转换',
    list: Transforms
  }
]

export const FormatItems = [].concat(NumberFormat, DateFormat, Transforms)

export const ExtFormatGroup = [
  {
    key: 'NumberFormat',
    label: '数字金额',
    list: NumberFormat
  },
  {
    key: 'ExtDateFormat',
    label: '日期时间',
    list: ExtDateFormat
  }
]

export const ExtFormatItems = [].concat(NumberFormat, ExtDateFormat)
