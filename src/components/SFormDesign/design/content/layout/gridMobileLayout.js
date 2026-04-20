import { getContentStyle } from "@/components/SFormDesign/config/ContentStyle";
import MobileGridRow from "../mobile/MobileGridRow"
import MobileGridList from "../mobile/MobileGridList"

export default {
  components: {
    MobileGridRow,
    MobileGridList
  },
  methods: {
    gridMobileLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const className = 'deep-table-full-wrap vc-table-mobile el-col el-col-24 drawing-row-item ' + (this.activeId === config.formId ? 'active-from-item' : '');
      const wrapStyle = getContentStyle(currentItem.contentStyleProp);
      const rowStyle = ''
      const listSectionStyle = "width: 100%; background: #c8c8c8; padding: 0.5rem 1rem;"
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      const header = this.renderGridMobileHeader.apply(this, arguments);
      const children = this.renderGridMobileRow.apply(this, arguments);
      return (
        <div id={wrapComponentId}
          style={wrapStyle}
          class={className}
          v-on:click={event => {
            activeItem(currentItem, drawingList);
            event.stopPropagation()
          }}>
          <div id={componentId} style={rowStyle}>
            {header}
            <div style={listSectionStyle}>第 N 行</div>
            {children}
          </div>
        </div>)
    },
    renderGridMobileRow(h, currentItem, index, drawingList) {
      const config = currentItem.__config__
      return config.children.map(e => {
        if (e.hidden != null) {
          return <MobileGridRow item={e}/>
        }
      })
    },
    renderGridMobileHeader(h, currentItem, index, drawingList) {
      if (currentItem.toolbar.showTitle) {
        return <div style={'width: 100%; height: 40px; line-height: 40px;'}>{currentItem.toolbar.title}</div>
      }
      return null
    },
    gridMobileListLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const className = 'deep-table-full-wrap vc-table-mobile el-col el-col-24 drawing-row-item ' + (this.activeId === config.formId ? 'active-from-item' : '');
      const wrapStyle = `${getContentStyle(currentItem.contentStyleProp)}`;
      const rowStyle = 'min-height: 300px;'
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      const title = this.renderGridMobileTitle.apply(this, arguments);
      const description = this.renderGridMobileDescription.apply(this, arguments);
      const status = this.renderStatusContent.apply(this, arguments);
      return (
        <div id={wrapComponentId}
          style={wrapStyle}
          class={className}
          v-on:click={event => {
            activeItem(currentItem, drawingList);
            event.stopPropagation()
          }}>
          <div id={componentId} style={rowStyle}>
            {title}
            {description}
            {status}
          </div>
        </div>)
    },
    renderGridMobileTitle(h, currentItem, index, drawingList) {
      const wrapClass = "width: 100%; line-height: 24px; padding: 0 5px 5px 5px; display: flex; align-items: center; justify-content: flex-start; flex-wrap: wrap"
      const contentClass = "font-size: 16px; line-height: 24px; padding: 0 5px;" + (currentItem.autoContentWrap === true ? 'text-wrap: wrap;' : 'text-overflow: ellipsis; overflow: hidden;')
      if (currentItem.showTitle) {
        const elements = currentItem.__config__.children.map(column => {
          if (column.isGridTitle) {
            const cellWidth = column.flex === true ? 'auto' : (column.width > 0 && column.width < 100 ? column.width : 100) + '%'
            const style = `${contentClass} width: ${cellWidth};`
            return <div style={style}>#{column.title}#</div>
          }
          return null
        })
        return <div style={wrapClass}>{elements}</div>
      }
      return null
    },
    renderGridMobileDescription(h, currentItem, index, drawingList) {
      const wrapClass = "width: 100%; line-height: 24px; padding: 0 5px 5px 5px; display: flex; align-items: center; justify-content: flex-start; flex-wrap: wrap"
      const contentClass = "font-size: 14px; line-height: 24px; padding: 0 5px;" + (currentItem.autoContentWrap === true ? 'text-wrap: wrap;' : 'text-overflow: ellipsis; overflow: hidden;')
      if (currentItem.showDescription) {
        const elements = currentItem.__config__.children.map(column => {
          if (column.isGridDescription) {
            const cellWidth = column.flex === true ? 'auto' : (column.width > 0 && column.width < 100 ? column.width : 100) + '%'
            const style = `${contentClass} width: ${cellWidth};`
            return <div style={style}>{column.title}: #{column.title}#</div>
          }
          return null
        })
        return <div style={wrapClass}>{elements}</div>
      }
      return null
    },
    renderStatusContent(h, currentItem, index, drawingList) {
      if (currentItem.showAuditStatus || currentItem.showWorkflowStatus) {
        const tags = []
        if (currentItem.showWorkflowStatus) {
          tags.push(<el-tag type='' effect='dark' style='margin-right: 10px;'>审批中</el-tag>)
        }
        if (currentItem.showAuditStatus) {
          tags.push(<el-tag type='success' effect='dark' style='margin-right: 10px;'>已审核</el-tag>)
        }
        return <div style='width: 100%; padding: 0 5px;'>{tags}</div>
      }
      return null
    }
  }
}
