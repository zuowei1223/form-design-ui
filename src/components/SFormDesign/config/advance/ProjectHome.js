import { ITEM_SPAN } from "@/components/SFormDesign/config/Constants";
import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";

const projectHomeLayout = 'projectHomeLayout';

const ProjectHome = {
  __config__: {
    layout: projectHomeLayout,
    tag: 'project-home',
    tagKey: 'project-home',
    label: '项目首页',
    tagIcon: 'cascader',
    tagIconSmall: 'cascader',
    flex: false,
    span: ITEM_SPAN,
    children: []
  },
  aside: {
    visible: true,
    showSearch: true,
    width: '',
    items: []
  },
  style: {},
  contentStyleProp: ContentStyle,
  events: {}
}

export function createProjectMenuGroup(menu) {
  return {
    leaf: false,
    path: '',
    name: `ProjectMenuGroup_${menu.code}`,
    title: menu.name,
    icon: (menu.icon || 'el-icon-folder'),
    meta: {
      code: menu.code,
      title: menu.name,
      icon: menu.icon
    },
    children: []
  }
}

export function createProjectMenu(group, menu, projectId) {
  const formType = menu.formType || 'Form'
  const type = menu.type || 'List'
  const menuData = {
    leaf: true,
    title: menu.name,
    icon: (menu.icon || 'el-icon-folder'),
    meta: {
      isProjectHome: true,
      projectId: projectId,
      code: menu.code,
      title: menu.name,
      icon: menu.icon
    },
    children: null
  }
  switch (formType) {
    case "Form":
      switch (type) {
        case "View":
          if (menu.code === 'Project') {
            menuData.path = `/project/Home/${projectId || 'null'}/object/View/${menu.code}/${projectId}`
            menuData.name = `ProjectMenu_VIEWSELF_${menu.code}`
          } else {
            menuData.path = `/project/Home/${projectId || 'null'}/object/RouterView/${menu.code}`
            menuData.name = `ProjectMenu_VIEW_${menu.code}`
            menuData.meta.layoutType = 'RouterView'
          }
          break
        case "List":
        default:
          menuData.path = `/project/Home/${projectId || 'null'}/object/List/${menu.code}`
          menuData.name = `ProjectMenu_LIST_${menu.code}`
          break
      }
      break;
    case "Report":
      menuData.path = `/project/Home/${projectId || 'null'}/report/List/${menu.code}`
      break;
  }
  return menuData
}

export function createProjectMenuGroupLayout(group, formConf) {
  const formId = ++formConf.sequenceId
  const componentId = `mobile-menu-${formId}`
  group.columns = group.columns || 4
  if (!group.style || !group.__config__) {
    Object.assign(group, {
      style: {},
      contentStyleProp: ContentStyle,
      events: {},
      __config__: {
        formId,
        componentId,
        layout: 'mobileMenuLayout',
        tag: 'mobile-menu',
        tagKey: 'mobile-menu',
        label: '菜单分组',
        tagIcon: 'lt-components.svg',
        tagIconSmall: 'lt-components',
        flex: false,
        span: ITEM_SPAN,
        children: []
      }
    })
  }
  return group
}

export function createProjectMenuLayout(menu, formConf) {
  const formId = ++formConf.sequenceId
  const componentId = `mobile-menu-${formId}`
  Object.assign(menu, {
    style: {},
    contentStyleProp: ContentStyle,
    events: {},
    __associate_form__: {},
    __config__: {
      formId,
      componentId,
      layout: 'mobileMenuItemLayout',
      tag: 'mobile-menu-item',
      tagKey: 'mobile-menu-item',
      label: '菜单',
      tagIcon: 'associate.svg',
      tagIconSmall: 'associate',
      flex: false,
      span: ITEM_SPAN,
      children: []
    }
  })
  return menu
}

export default ProjectHome
