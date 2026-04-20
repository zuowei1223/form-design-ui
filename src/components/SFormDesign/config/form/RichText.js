import { ITEM_LABEL_WIDTH, ITEM_SPAN } from '../Constants'
import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";

export const RichText = {
  __config__: {
    layout: 'formItemLayout',
    tag: 'tinymce',
    tagKey: 'rich-text',
    label: '富文本框',
    tagIcon: 'rich-text.png',
    tagIconSmall: 'rich-text',
    isRender: true,
    showLabel: false,
    span: ITEM_SPAN,
    labelWidth: ITEM_LABEL_WIDTH,
    valueProvide: null,
    valueType: 'static',
    defaultValue: undefined,
    valueFormula: null,
    valueFormulaShow: null,
    refComponentModel: null,
    refComponentField: null,
    refInitMode: 'init'
  },
  isFormField: false,
  name: '',
  type: 'rich-text',
  size: 'mini',
  behavior: 'NORMAL',
  readonly: false,
  disabled: false,
  hidden: false,
  placeholder: '请输入',
  labelTips: 'none',
  validateType: '',
  config: {
    data: ''
  },
  uploadImage: {
    inputName: 'file',
    actionUrl: '',
    events: {
      onRichUploadSuccess: null,
      onRichUploadError: null,
      onRichProgressCallback: null,
      getRichUploadHeaders: null
    }
  },
  contentStyleProp: ContentStyle,
  style: { width: '100%' },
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
    custom: {
      enabled: false,
      code: '',
      errorMessage: ''
    }
  }
}

export default RichText;
