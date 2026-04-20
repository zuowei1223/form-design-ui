import { createMobileMenuItem } from "./MenuLayout"

export const MobileMenuCommonLayout = {
  __config__: {
    layout: 'mobileMenuCommonLayout',
    tag: 'mobile-menu-comm',
    tagKey: 'mobile-menu-comm',
    tagIcon: 'drawing-section.svg',
    tagIconSmall: 'drawing-section',
    label: '常用功能',
    isRender: true,
    children: []
  },
  showHeader: true,
  header: '常用功能',
  columns: 2
}

export const CommonForms = {
  project: {
    id: 'project',
    code: 'project',
    name: '项目'
  },
  customer: {
    id: 'customer',
    code: 'customer',
    name: '客户'
  },
  supplier: {
    id: 'supplier',
    code: 'supplier',
    name: '供应商'
  },
  workflow: {
    id: 'workflow',
    code: 'workflow',
    name: '流程'
  }
}

export const CommonFormList = [CommonForms.project, CommonForms.customer, CommonForms.supplier, CommonForms.workflow]

export function createCommonMenu(code) {
  if (code) {
    code = code.toLowerCase();
    switch (code) {
      case 'project':
      case 'customer':
      case 'supplier':
      case 'workflow':
        return createMobileMenuItem(CommonForms[code])
    }
  }
  return null
}

export default MobileMenuCommonLayout
