import { getContentStyle } from "@/components/SFormDesign/config/ContentStyle";

export default {
  methods: {
    gridReportLayout(h, currentItem, index, drawingList) {
      if (this.entity.terminal === 'app') {
        return this.gridMobileLayout.call(this, h, this.currentItem, this.index, this.drawingList);
      }
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const className = 'deep-table-full-wrap vc-table-pc el-col el-col-24 drawing-row-item ' + (this.activeId === config.formId ? 'active-from-item' : '');
      const strStyle = getContentStyle(currentItem.contentStyleProp);
      const size = currentItem.size === undefined ? 'mini' : currentItem.size;
      const pagingbar = this.renderPaginationBar.apply(this, arguments);
      const showHeader = currentItem.theme.hasHeader === true;
      const border = currentItem.theme.theme === 'border';
      const stripe = currentItem.theme.theme === 'stripe';
      const maxBodyHeight = currentItem.theme.fixedHeader ? currentItem.theme.maxBodyHeight : null;
      // 操作栏目
      let tbCaption
      let tbBatch
      let tbSearchForm
      if (currentItem.toolbar.visible === true) {
        const toolbars = this.renderToolbarList.apply(this, arguments)
        tbCaption = toolbars[0]
        tbBatch = toolbars[1]
        tbSearchForm = this.renderEmSearchForm.apply(this, arguments)
      }
      let treeFilter
      let flexLayoutCls = ''
      let navStyle = ''
      if (currentItem.treeFilter && currentItem.treeFilter.visible) {
        treeFilter = <EMTreeFilter conf={currentItem.treeFilter} formConf={this.formConf} formCode={this.entity.form.code}/>
        flexLayoutCls = 'flex'
        const width = currentItem.treeFilter.width ? currentItem.treeFilter.width : 200
        navStyle = `width: ${width}px; height: 310px;`
      }
      // 列设置
      const children = this.renderChildren.apply(this, arguments);
      const columns = [];
      let preGroupName = null;
      let preGroupList = [];
      config.children.forEach((e, index) => {
        if (e.hidden === true) {
          return true
        }
        if (e.groupName) {
          if (preGroupName !== e.groupName) {
            if (preGroupList.length > 0) {
              columns.push(<el-table-column label={preGroupName}>{preGroupList}</el-table-column>);
            }
            // 新的分组
            preGroupList = [];
          }
          preGroupList.push(children[index]);
        } else {
          if (preGroupList.length > 0) {
            columns.push(<el-table-column label={preGroupName}>{preGroupList}</el-table-column>);
          }
          // 新的分组
          preGroupList = [];
          columns.push(children[index]);
        }
        if (index === config.children.length - 1) {
          if (preGroupList.length > 0) {
            columns.push(<el-table-column label={preGroupName}>{preGroupList}</el-table-column>);
          }
        }
        preGroupName = e.groupName;
      });

      let rowNumberer
      if (currentItem.hasRowNumber) {
        rowNumberer = <el-table-column type='index' width={55}/>
      }
      let selectionColumn = null
      if (currentItem.selection.visible) {
        selectionColumn = (<el-table-column type='selection' width={55}/>);
      }
      let actionColumn = null;
      if (currentItem.actionColumn.visible === true) {
        actionColumn = (<action-column option={currentItem.actionColumn}/>);
      }
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      return (
        <div id={wrapComponentId}
          style={strStyle}
          class={className}
          v-on:click={event => {
            activeItem(currentItem, drawingList);
            event.stopPropagation()
          }}>
          <div class='my-tb-frame'>
            <div class='my-tb-frame-body'>
              <div style='position: relative;'>{tbCaption}</div>
              <div class={["my-tb-layout", flexLayoutCls]}>
                <div class='my-tb-nav' style={navStyle}>{treeFilter}</div>
                <div class={['my-tb-body', flexLayoutCls]}>
                  <div style='width: 100%;'>
                    {tbSearchForm}
                    <div style='position: relative;'>
                      {tbBatch}
                    </div>
                    <el-table size={size}
                      border={border}
                      stripe={stripe}
                      show-header={showHeader}
                      max-height={maxBodyHeight}
                      height={230}
                      show-summary={currentItem.summary.visible}
                      id={componentId}
                      data={[{}]}>
                      {selectionColumn}
                      {rowNumberer}
                      {columns}
                      {actionColumn}
                    </el-table>
                    {pagingbar}
                  </div>
                </div>
              </div>
              <div class='clear'/>
            </div>
          </div>
        </div>
      );
    }
  }
}
