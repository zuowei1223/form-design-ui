import { getContentStyle } from "@/components/SFormDesign/config/ContentStyle";
import ToolbarConf from "@/utils/ToolbarConf";
import EmTermCaption from "@/views/components/EmTermCaption";
import EmTermBatch from "@/views/components/EmTermBatch";
import { nanoid } from "@/utils";

export default {
  methods: {
    gridLayout(h, currentItem, index, drawingList) {
      if (this.entity.terminal === 'app') {
        return this.gridMobileLayout.apply(this, arguments)
      }
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const className = 'deep-table-full-wrap vc-table-pc deep-design el-col el-col-24 drawing-row-item ' + (this.activeId === config.formId ? 'active-from-item' : '');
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
      const cacheColumns = this.renderChildren.apply(this, arguments);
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
          preGroupList.push(cacheColumns[index]);
        } else {
          if (preGroupList.length > 0) {
            columns.push(<el-table-column label={preGroupName}>{preGroupList}</el-table-column>);
          }
          // 新的分组
          preGroupList = [];
          columns.push(cacheColumns[index]);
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
        rowNumberer = <el-table-column type='index' width={55} fixed={currentItem.fixedRowSelection}/>
      }
      let selectionColumn = null
      if (currentItem.selection.visible) {
        selectionColumn = (<el-table-column type='selection' width={55} fixed={currentItem.fixedRowSelection}/>);
      }
      const actionColumn = this.renderActionColumn.apply(this, arguments);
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
    },
    gridColumnLayout(h, column, index, drawingList) {
      return <el-table-column
        key={nanoid()}
        column-key={column.dataKey}
        prop={column.dataKey}
        label={column.title}
        resizable={column.resizable === true}
        sortable={column.sortable === true ? 'custom' : false}
        header-align={this.getColumnHeaderAlign(column)}
        align={column.align}
        fixed={this.isColumnFixed(column.lock)}
        width={this.getColumnWidth(column, 100)}/>
    },
    gridDetailLayout(h, currentItem, index, drawingList) {
      console.log("gridDetailLayout...")
      if (this.entity.terminal === 'app') {
        return this.gridMobileLayout.apply(this, arguments)
      }
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const className = 'deep-table-full-wrap vc-table-pc el-col el-col-24 drawing-row-item ' + (this.activeId === config.formId ? 'active-from-item' : '');
      const strStyle = getContentStyle(currentItem.contentStyleProp);
      const size = currentItem.size === undefined ? 'mini' : currentItem.size;
      const showHeader = currentItem.theme.hasHeader === true;
      const border = currentItem.theme.theme === 'border';
      const stripe = currentItem.theme.theme === 'stripe';
      const maxBodyHeight = currentItem.theme.fixedHeader ? currentItem.theme.maxBodyHeight : null;
      const data = [{}]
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
        rowNumberer = <el-table-column type='index' width={55} fixed={currentItem.fixedRowSelection}/>
      }
      let selectionColumn
      if (currentItem.selection.visible) {
        selectionColumn = <el-table-column type='selection' width={55} fixed={currentItem.fixedRowSelection}/>
      }
      const actionColumn = this.renderActionColumn.apply(this, arguments);
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      const conf = currentItem.toolbar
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
              <div style='pointer-events: none;background:red;'>
                <EMTableHeader form-code={currentItem.__associate_form__.form.code}
                  title={currentItem.__associate_form__.form.name}
                  is-edit={this.entity.type === 'Edit'}
                  conf={conf}/>
              </div>
              <el-table size={size}
                border={border}
                stripe={stripe}
                show-summary={currentItem.summary.visible}
                show-header={showHeader}
                max-height={maxBodyHeight}
                id={componentId}
                data={data}
                style='min-height: 200px;'
                size='mini'
                border
              >
                {selectionColumn}
                {rowNumberer}
                {columns}
                {actionColumn}
              </el-table>
              <div class='clear'/>
            </div>
          </div>
        </div>
      );
    },
    treeLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const className = 'el-col el-col-24 drawing-row-item ' + (this.activeId === config.formId ? 'active-from-item' : '');
      const strStyle = getContentStyle(currentItem.contentStyleProp);
      const data = [{ id: 1, label: `{${currentItem.treeProps.treeField}}` }]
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
          <el-tree id={componentId}
            node-key={currentItem.treeProps.idField}
            expand-on-click-node={false}
            check-on-click-node={false}
            default-expand-all={currentItem.treeProps.isExpandAll}
            show-checkbox={currentItem.checkable}
            style='padding:16px 0;pointer-events: none; min-height: 200px;'
            data={data}/>
          <div class='clear'/>
        </div>
      );
    },
    renderToolbarList(h, currentItem, index, drawingList) {
      const config = Object.assign({}, ToolbarConf, currentItem.toolbar)
      return [
        /* <EmTermCaption ref='EmTermCaption' layout={this.entity} formConf={this.formConf} conf={config} formCode={this.entity.form.code} title={this.entity.title} isDesign={true}/>,*/
        <EmTermBatch ref='EmTermBatch' layout={this.entity} formConf={this.formConf} conf={config} formCode={this.entity.form.code} isDesign={true}/>
      ]
    },
    renderEmSearchForm(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const className = 'deep-table-full-wrap vc-table-pc el-col el-col-24 drawing-row-item ' + (this.activeId === config.formId ? 'active-from-item' : '');
      // const strStyle = getContentStyle(currentItem.contentStyleProp);
      const strStyle = "padding: 0 15px;"
      const wrapComponentId = ``
      const componentId = ``
      const tbConfig = Object.assign({}, ToolbarConf, currentItem.toolbar)
      if (tbConfig.visible === true && tbConfig.searchForm && tbConfig.searchForm.visible === true) {
        let children = []
        if (Array.isArray(tbConfig.searchForm.items)) {
          children = tbConfig.searchForm.items.map((el, i) => {
            el.isRootComponent = false;
            // el.__config__.parentId = config.componentId;
            const layout = this[el.__config__.layout];
            if (layout) {
              return layout.call(this, h, el, i, config.children, currentItem);
            }
            throw new Error(`没有与${el.__config__.layout}匹配的layout`)
          })
        }
        return (
          <div
            id={wrapComponentId}
            style={strStyle}
            class={className}
            v-on:click={event => {
              activeItem(currentItem, drawingList);
              event.stopPropagation()
            }}>
            <div
              id={componentId}
              class='drawing-board vc-page'>
              {children}
            </div>
          </div>
        )
      }
      return null
    },
    renderPaginationBar(h, currentItem, index, drawingList) {
      const pagingbar = currentItem.pagingbar;
      const pageSizes = pagingbar.pageSizes;
      const pageSize = pagingbar.pageSize;
      const total = pagingbar.total ? pagingbar.total : 100;
      const pagerCount = pagingbar.pagerCount > 5 && pagingbar.pagerCount < 21 ? pagingbar.pagerCount : null;
      const small = pagingbar.small === true;
      const hideOnlyOnePage = pagingbar.hideOnlyOnePage === true;
      const layout = this.getPaginationLayout(currentItem);
      if (pagingbar.visible) {
        return <el-pagination background small={small} hide-on-single-page={hideOnlyOnePage}
          page-sizes={pageSizes} page-size={pageSize} total={total} pager-count={pagerCount} layout={layout}/>
      }
      return null
    },
    getPaginationLayout(currentItem) {
      const pagingbar = currentItem.pagingbar;
      let layout = [];
      if (pagingbar.position === 'right') {
        layout.push("->");
      }
      if (pagingbar.pageSizeSelector === 'dropdown' && pagingbar.pageSizePosition === 'start') {
        layout.push("sizes");
      }
      layout.push("total");
      layout = layout.concat(["prev", "pager", "next", "jumper"]);
      if (pagingbar.pageSizeSelector === 'dropdown' && pagingbar.pageSizePosition === 'end') {
        layout.push("sizes");
      }
      layout.push("slot");
      return layout.join(", ");
    },
    renderActionColumn(h, currentItem, index, drawingList) {
      if (currentItem.actionColumn.visible === true) {
        /* const actionItems = currentItem.actionColumn.items.map((item, index) => {
          return (
            <el-button
              key={index}
              type={currentItem.actionColumn.actionType || 'text'}
              size='mini'
            >
              {item.name}
            </el-button>
          )
        })
        return (
          <el-table-column
            label={currentItem.actionColumn.actionTitle}
            width={currentItem.actionColumn.actionWidth || 100}
            fixed={currentItem.actionColumn.actionFixed}
            header-align={currentItem.titleAlign}
            align={currentItem.align}
            class-name='action-column'
          >
            {actionItems}
          </el-table-column>
        )*/
        return <BemActionColumn drawingGrid={currentItem} />
      }
      return null
    },
    getColumnHeaderAlign(column) {
      return column.__field__ && column.__field__.type === 'BOOLEAN' || this.isWorkflowStatusColumn(column) || this.isAuditStatusColumn(column) ? 'center' : (column.titleAlign || 'left')
    },
    isWorkflowStatusColumn(column) {
      return column.__field__.type === 'WORKFLOW' || column.__field__.__path_name__ === 'workflow.status' || column.__field__.__path_name__ === 'workflow_id.status'
    },
    isAuditStatusColumn(column) {
      return column.dataKey && column.dataKey.endsWith('auditorId')
    },
    getColumnWidth(column, defaultWidth) {
      return column.flex === true ? null : (column.width ? column.width : defaultWidth);
    },
    isColumnFixed(fixed) {
      switch (fixed) {
        case 'left':
        case 'right':
          return fixed
        default:
          return false
      }
    }
  }
}
