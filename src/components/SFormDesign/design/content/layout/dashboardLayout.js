import { mapGetters } from "vuex";
import EMCalendar from "@/components/ui/comp/calendar/EMCalendar";
import WorkflowList from "@/views/dashboard/components/WorkflowList";

export default {
  methods: {
    dashboardLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const wrapClass = `drawing-item ` + (this.activeId === config.formId ? 'active-from-item' : '')
      const compStyle = `height: 100%; width: 100%; overflow: auto; display: flex;`
      const contentStyle = 'width: 100%; display: flex; flex-wrap: wrap; justify-content: flex-start; align-items: flex-start; flex-direction: row;'
      const componentId = `@design-item-${config.componentId}`
      const wrapComponentId = `@design-wrap-item-${config.componentId}`

      const header = this.renderDashboardHeader.apply(this, arguments)
      const children = this.renderChildren.apply(this, arguments)
      return (
        <div
          id={wrapComponentId}
          class={wrapClass}
          style=' border: 1px dashed #006cff; width: 100%; height: calc(100vh - 100px);'
          v-on:click={event => {
            activeItem(currentItem, drawingList);
            event.stopPropagation();
          }}>
          <div class='my-default-dashboard'>
            <div class='dashboard'>
              {header}
              <div class='dashboard-body'>
                <div class='content' style='padding: 0; margin: 0; width: 100%; height: 100%;'>
                  <draggable
                    list={config.children}
                    animation={340}
                    class='drag-wrapper design-layout-body content'
                    group='SComponentsGroup'
                    id={componentId}>
                    {children}
                    {children && children.length > 0 ? null : <div class='lc-container-placeholder'>拖拽组件或模板到这里</div>}
                    <div class='clear'></div>
                  </draggable>
                </div>
                {/* <div class='top-board' style='height: 110px;'>
                  <el-card class='top-my-component'>
                    <span class='top-my-title'>我的关注</span>
                    <span class='top-my-content-uni'>我关注的项目
                      <span class='top-my-content-uni-num'>0</span>个
                    </span>
                    <span class='top-my-icon-wrapper' style='background: rgb(64 166 255 / 10%);'>
                      <svg-icon class-name='top-my-icon-content' icon-class='dashboard-top-project' />
                    </span>
                  </el-card>
                </div>
                <div class='component-list' style='width: 66%;'>
                  <WorkflowList />
                </div>
                <div class='component-list' style='width: 34%;'>
                  <el-card ref='CMP_Schedule' class='calendar-component'>
                    <EMCalendar />
                  </el-card>
                </div>*/}
              </div>
            </div>
          </div>
          <div class='clearfix'></div>
        </div>
      )
    },
    renderDashboardHeader(h, currentItem, index, drawingList) {
      const headerConf = currentItem.headerConf
      if (headerConf && headerConf.showHeader) {
        return (
          <div class='dashboard-header'>
            <div class='tip-board'>
              <div class='tip-board-left'>{headerConf.title}</div>
              <div class='tip-board-right'>{headerConf.welcome}{this.user && this.user.realname}</div>
            </div>
          </div>
        )
      }
      return null
    }
  },
  computed: {
    ...mapGetters([
      'user'
    ])
  }
}
