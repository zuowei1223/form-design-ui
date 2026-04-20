export default {
  methods: {
    workflowListLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      currentItem.margin === undefined ? currentItem.margin = '0' : null
      currentItem.padding === undefined ? currentItem.padding = '5px' : null
      const compStyle = `padding: ${currentItem.padding}; margin: ${currentItem.margin}`
      const className = this.activeId === config.formId ? 'deep-page-section drawing-row-item active-from-item' : 'deep-page-section drawing-row-item'
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      const componentId = `@design-item-${config.componentId}`
      const headerConfig = {
        visible: true,
        showTitle: true,
        showScenes: true,
        showButtons: true,
        buttonItems: []
      }
      return <div id={wrapComponentId}
        span={config.span}
        class={className}
        v-on:click={event => {
          activeItem(currentItem, drawingList);
          event.stopPropagation()
        }}>
        <div id={componentId} style={compStyle}>
          <EMTableHeader form-code='Workflow' title='审批记录' conf={headerConfig}></EMTableHeader>
          <el-table data={[]} border={true} size='mini'>
            <el-table-column label='序号' width='50' type='index'></el-table-column>
            <el-table-column label='任务名称' width='100'></el-table-column>
            <el-table-column label='类型'></el-table-column>
            <el-table-column label='审批人'></el-table-column>
            <el-table-column label='办理人'></el-table-column>
            <el-table-column label='接收时间'></el-table-column>
            <el-table-column label='办理时间'></el-table-column>
            <el-table-column label='办理意见'></el-table-column>
            <el-table-column label='附件'></el-table-column>
          </el-table>
          <div class='clear'></div>
        </div>
      </div>
    }
  }
}
