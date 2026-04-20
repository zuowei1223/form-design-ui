export default {
  methods: {
    dataLogLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      currentItem.margin === undefined ? currentItem.margin = '0' : null
      currentItem.padding === undefined ? currentItem.padding = '5px' : null
      const compStyle = `padding: ${currentItem.padding}; margin: ${currentItem.margin}`
      const className = this.activeId === config.formId ? 'deep-page-section drawing-row-item active-from-item' : 'deep-page-section drawing-row-item'
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      const componentId = `@design-item-${config.componentId}`
      const date = window.moment(new Date()).format('YYYY-MM-DD HH:mm:ss')
      return <div id={wrapComponentId}
        span={config.span}
        class={className}
        v-on:click={event => {
          activeItem(currentItem, drawingList);
          event.stopPropagation()
        }}>
        <div id={componentId} style={compStyle}>
          <el-timeline reverse={true} style='padding: 10px;'>
            <el-timeline-item timestamp={date}>
              新建 （张三）
            </el-timeline-item>
            <el-timeline-item timestamp={date}>
              更新 （张三）
              <br/>
              修改内容：名称 由 XXX 修改为 YYY
            </el-timeline-item>
          </el-timeline>
          <div class='clear'></div>
        </div>
      </div>
    }
  }
}
