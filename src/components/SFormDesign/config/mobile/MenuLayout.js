import { deepClone } from "@/utils";

export const MobileMenuLayout = {
  __config__: {
    layout: 'mobileMenuLayout',
    tag: 'mobile-menu',
    tagKey: 'mobile-menu',
    tagIcon: 'lt-components.svg',
    tagIconSmall: 'lt-components',
    label: '菜单',
    isRender: true,
    children: []
  },
  isApps: false,
  columns: 4
}

export const MobileMenuItemLayout = {
  __config__: {
    layout: 'mobileMenuItemLayout',
    tag: 'mobile-menu-item',
    tagKey: 'mobile-menu-item',
    tagIcon: 'associate.svg',
    tagIconSmall: 'associate',
    label: '菜单项',
    isRender: true,
    children: []
  },
  icon: '',
  title: '',
  description: '',
  target: 'list',
  __associate_form__: {},
  events: {}
}

export function createMobileMenuItem(form, formConf) {
  const itemId = ++formConf.sequenceId
  const item = deepClone(MobileMenuItemLayout)
  Object.assign(item.__config__, {
    formId: itemId,
    componentId: `menuItem-${itemId}`,
    renderKey: `menuItem-${itemId}`,
    isRender: true
  })
  Object.assign(item.__associate_form__, {
    id: form.id,
    code: form.code,
    name: form.name
  })
  item.id = form.id
  item.code = form.code
  item.title = form.name
  item.icon = form.icon
  item.description = form.comment
  item.formType = form.type
  item.isMobileReport = form.type === 'REPORT'
  return item
}

export default MobileMenuLayout
