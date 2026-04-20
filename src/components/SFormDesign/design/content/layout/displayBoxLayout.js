export default {
  methods: {
    displayBoxLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const wrapClass = `drawing-item ` + (this.activeId === config.formId ? 'active-from-item' : '')
      const compStyle = `height: 100%; width: 100%; overflow: auto; display: flex;`
      const contentStyle = 'width: 100%; display: flex; flex-wrap: wrap; justify-content: flex-start; align-items: flex-start; flex-direction: row;'
      const componentId = `@design-item-${config.componentId}`
      const wrapComponentId = `@design-wrap-item-${config.componentId}`
      return (
        <div
          id={wrapComponentId}
          class={wrapClass}
          v-on:click={event => {
            activeItem(currentItem, drawingList);
            event.stopPropagation();
          }}>
          <el-card id={componentId} class='top-my-component'>
            <span class='top-my-title'>
              {currentItem.titleConf.title}
            </span>
            <span class='top-my-content-uni'>
              {currentItem.contentConf.content}
              <span class='top-my-content-uni-num'>0</span>
              {currentItem.contentConf.contentSuffix}
            </span>
            <span class='top-my-icon-wrapper' style='background: rgb(64 166 255 / 10%);'>
              <svg-icon class-name='top-my-icon-content' icon-class='dashboard-top-project'/>
            </span>
          </el-card>
        </div>
      )
    }
  }
}
