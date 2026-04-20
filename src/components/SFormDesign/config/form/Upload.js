import { ITEM_LABEL_WIDTH, ITEM_SPAN } from '@/components/SFormDesign/config/Constants';

const Upload = {
  __config__: {
    layout: 'formItemLayout',
    tag: 'el-upload',
    tagKey: 'upload',
    label: '上传附件',
    tagIcon: 'upload.png',
    tagIconSmall: 'upload',
    isRender: true,
    showLabel: true,
    flex: true,
    span: ITEM_SPAN,
    labelWidth: ITEM_LABEL_WIDTH,
    defaultValue: [],
    bind: {}
  },
  isFormField: true,
  renderTo: 'FormItem',
  name: '',
  type: 'upload',
  size: 'mini',
  action: '',
  behavior: 'NORMAL',
  readonly: false,
  disabled: false,
  hidden: false,
  uploadType: 'default',
  normalListType: 'image',
  uploadSource: ['album', 'camera'],
  uploadWatermark: false,
  watermarkContent: ['date'],
  buttonText: '添加附件',
  buttonType: 'primary',
  file: {
    enabled: true,
    autoUpload: true,
    multiple: true,
    timeout: 0,
    name: 'files',
    limit: 10,
    headers: {
      'Content-Type': 'multipart/form-data; boundary=----WebKitFormBoundaryVCFSAonTuDbVCoAN'
    },
    accept: ''
  },
  __field__: {},
  __slot__: {
    prepend: '',
    append: ''
  },
  events: {},
  __validator__: {
    required: {
      enabled: false,
      errorMessage: ''
    },
    minLength: {
      enabled: false,
      value: '',
      errorMessage: ''
    },
    maxLength: {
      enabled: false,
      value: '',
      errorMessage: ''
    },
    custom: {
      enabled: false,
      code: '',
      errorMessage: ''
    }
  }
}

export default Upload;
