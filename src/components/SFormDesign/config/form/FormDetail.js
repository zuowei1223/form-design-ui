const FormDetail = {
  __config__: {
    layout: 'formDetailLayout',
    tag: 'form-detail',
    tagKey: 'form-detail',
    label: '详情',
    tagIcon: 'form.svg',
    tagIconSmall: 'form',
    children: []
  },
  isFormField: false,
  margin: '0',
  padding: '16px',
  events: {},
  fields: [],
  __field__: {},
  __validator__: {
    required: {
      enabled: false,
      errorMessage: ''
    },
    custom: {
      enabled: false,
      code: '',
      errorMessage: ''
    }
  }
}

export default FormDetail;
