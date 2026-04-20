import { nanoid } from "@/utils";

const Button = {
  __config__: {
    layout: 'buttonLayout',
    tag: 'el-button',
    tagKey: 'button',
    label: '按钮',
    tagIcon: 'button.svg',
    tagIconSmall: 'button',
    isRender: true
  },
  type: '',
  size: 'mini',
  behavior: 'NORMAL',
  readonly: false,
  disabled: false,
  hidden: false,
  plain: false,
  round: false,
  circle: false,
  loading: false,
  triggerEventsWhenLoading: false,
  baseIcon: null,
  otherIcon: null,
  contentMarginMobile: '',
  style: { width: '100%' },
  events: {}
}

export const ButtonTypeList = [
  "default", "primary", "success", "info", "warning", "danger"
]

export function createFormButton(form, button) {
  const { code, name, icon } = button
  return Object.assign({}, {
    name: name,
    code: code,
    icon: icon,
    type: 'UI',
    apl_rtn: 'Void',
    code_lang: 'Javascript',
    isCustom: false,
    form: {
      id: form.id,
      code: form.code,
      name: form.name
    },
    events: {
      before: {},
      after: {},
      execute: {},
      jump: {}
    }
  }, button)
}

export function createCustomButton(form) {
  return {
    name: '',
    code: `btn_${nanoid(8).toUpperCase()}`,
    icon: 'el-icon-edit-outline',
    type: 'UI',
    apl_rtn: 'Void',
    code_lang: 'Javascript',
    isCustom: true,
    form: {
      id: form.id,
      code: form.code,
      name: form.name
    },
    events: {
      before: {},
      after: {},
      execute: {},
      jump: {}
    }
  }
}

export default Button;
