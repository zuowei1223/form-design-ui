import { AttachmentToolbar } from "@/components/SFormDesign/config/form/AttachmentList";
import { deepClone } from "@/utils";

export default {
  methods: {
    attachmentListLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      currentItem.margin === undefined ? currentItem.margin = '0' : null
      currentItem.padding === undefined ? currentItem.padding = '5px' : null
      const span = config.flex === true ? this.formConf.span : config.span
      const className = `el-col el-col-${span} deep-page-section drawing-row-item` + (this.activeId === config.formId ? ' active-from-item' : '')
      const compStyle = `padding: ${currentItem.padding}; margin: ${currentItem.margin}`
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      const componentId = `@design-item-${config.componentId}`

      const headerConfig = deepClone(currentItem.toolbar)
      if (currentItem.hasUpload) {
        if (!currentItem.toolbar) {
          this.$set(currentItem, 'toolbar', { ...AttachmentToolbar })
        }
        if (headerConfig.buttonItems.findIndex(e => e.code === 'btn_add_default') === -1) {
          headerConfig.buttonItems.push({
            icon: 'el-icon-plus',
            code: 'btn_add_default',
            name: '上传附件'
          })
        }
      }
      if (currentItem.hasSelect) {
        if (!currentItem.toolbar) {
          this.$set(currentItem, 'toolbar', { ...AttachmentToolbar })
        }
        if (headerConfig.buttonItems.findIndex(e => e.code === 'btn_select_archives_default') === -1) {
          headerConfig.buttonItems.push({
            icon: 'el-icon-plus',
            code: 'btn_select_archives_default',
            name: '选择附件'
          })
        }
      }
      return <div id={wrapComponentId}
        class={className}
        v-on:click={event => {
          activeItem(currentItem, drawingList);
          event.stopPropagation()
        }}>
        <div id={componentId} style={compStyle}>
          <EMTableHeader form-code='Document' title='附件' conf={headerConfig}/>
          <el-table data={[]} border={true} size='mini'>
            <el-table-column label='序号' width='50' type='index'/>
            {/* <el-table-column label='附件类型' width='100'/> */}
            <el-table-column label='附件名称'/>
            <el-table-column label='文件大小' width='100'/>
            <el-table-column label='上传人' width='100'/>
            <el-table-column label='上传时间' width='100'/>
            <el-table-column label='操作' width='160'/>
          </el-table>
        </div>
        <div class='clear'></div>
      </div>
    }
  }
}
