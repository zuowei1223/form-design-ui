import { createProjectMenuGroup, createProjectMenu } from '@/components/SFormDesign/config/advance/ProjectHome'
import Sidebar from '@/layout/top/Sidebar';
import ProjectMobileNav from "@/components/SFormDesign/mobile/ui/ProjectMobileNav";

export default {
  methods: {
    projectHomeLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const children = this.renderChildren.apply(this, arguments)
      const wrapClass = `drawing-item ` + (this.activeId === config.formId ? 'active-from-item' : '')
      let compStyle = `height: 100%; width: 100%; overflow: auto; display: flex;`
      const contentStyle = 'width: 100%; display: flex; flex-wrap: wrap; justify-content: flex-start; align-items: flex-start; flex-direction: row;'
      const componentId = `@design-item-${config.componentId}`
      const wrapComponentId = `@design-wrap-item-${config.componentId}`
      if (this.entity.terminal === 'app') {
        const activeNav = this.entity.activeNav || 'project-detail'
        this.$set(this.entity, 'activeNav', activeNav)
        const content = this.renderProjectContentApp.apply(this, arguments)
        compStyle += 'padding-bottom: 51px;'
        return (
          <div id={wrapComponentId}
            class={wrapClass}
            style=' border: 1px dashed #006cff; width: 100%; height: calc(100vh - 100px);'
            v-on:click={event => {
              activeItem(currentItem, drawingList);
              event.stopPropagation();
            }}>
            <div id={componentId} class='lc-workbench-body' style={compStyle}>
              {content}
            </div>
            <ProjectMobileNav formConf={this.formConf} entity={this.entity} />
            <div class='clearfix'></div>
          </div>
        )
      } else {
        // 底座
        const aside = this.asideProjectLayout.apply(this, arguments)
        return (
          <div
            id={wrapComponentId}
            class={wrapClass}
            style=' border: 1px dashed #006cff; width: 100%; height: calc(100vh - 100px);'
            v-on:click={event => {
              activeItem(currentItem, drawingList);
              event.stopPropagation();
            }}>
            <el-main class='lc-workbench-body' height='100%' id={componentId} style={compStyle}>
              {aside}
              <div class='lc-workbench-center'>
                <div style={contentStyle}>
                  {children}
                </div>
              </div>
            </el-main>
            <div class='clearfix'></div>
          </div>
        )
      }
    },
    asideProjectLayout(h, currentItem, index, drawingList) {
      const aside = currentItem.aside;
      if (aside && aside.visible) {
        const data = {
          name: 'ProjectHome',
          title: '项目首页',
          path: '',
          icon: '',
          children: []
        }
        currentItem.aside.items.forEach(group => {
          const subMenu = createProjectMenuGroup(group)
          data.children.push(subMenu)
          group.formList.forEach(menu => {
            const menuItem = createProjectMenu(subMenu, menu)
            subMenu.children.push(menuItem)
          })
        })
        const currentMenu = {
          disableRoute: true,
          data: data
        }
        // console.log(currentMenu)
        return <Sidebar current-menu={currentMenu}></Sidebar>;
      }
      return <el-skeleton style='height: 100%; width: 100%; padding: 40px 20px; background: #fff;' />
    },
    renderProjectContentApp(h, currentItem, index, drawingList) {
      const activeNav = this.entity.activeNav || 'project-detail'
      if (activeNav === 'project-image') {
        return <el-skeleton style='height: 100%; width: 100%; padding: 40px 20px; background: #fff;' />
      } else if (activeNav === 'project-app') {
        if (currentItem.aside.items.length > 0) {
          const elGroup = currentItem.aside.items.map((el, i) => {
            const layout = this.mobileMenuLayout
            return layout.call(this, h, el, index, drawingList)
          })
          return <div class='project-mobile-menu-layout' style='width: 100%;'>{elGroup}</div>
        }
        return <el-skeleton style='height: 100%; width: 100%; padding: 40px 20px; background: #fff;' />
      } else {
        return <el-skeleton style='height: 100%; width: 100%; padding: 40px 20px; background: #fff;' />
      }
    }
  }
}
