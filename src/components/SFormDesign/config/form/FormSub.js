import { FORM_GUTTER, FORM_LABEL_WIDTH } from "@/components/SFormDesign/config/Constants";
import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";

const FormSub = {
  __config__: {
    layout: 'formSubLayout',
    tag: 'form-sub',
    tagKey: 'form-sub',
    label: '表单',
    tagIcon: 'lt-components.svg',
    tagIconSmall: 'lt-components',
    children: []
  },
  type: 'add', // add edit view
  isAdd: false,
  isEdit: false,
  isView: false,
  formRef: 'subForm',
  formModel: 'formData',
  formRules: 'rules',
  size: 'mini',
  labelPosition: 'top',
  labelWidth: FORM_LABEL_WIDTH,
  gutter: FORM_GUTTER,
  columns: 1,
  span: 24,
  __associate_form__: {},
  style: {},
  contentStyleProp: ContentStyle
}

export default FormSub
