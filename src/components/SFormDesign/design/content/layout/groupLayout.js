import { getContentStyle } from "@/components/SFormDesign/config/ContentStyle";

export default {
  methods: {
    groupLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const span = config.flex === true ? this.formConf.span : config.span;
      const flexClass = config.flex ? 'is-flex' : ''
      const className = `el-col el-col-${span} ${flexClass} drawing-item` + (this.activeId === config.formId ? ' active-from-item' : '');
      const strStyle = getContentStyle(currentItem.contentStyleProp);
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;

      const header = this.renderGroupLayoutHeader.apply(this, arguments)
      const children = this.renderChildren.apply(this, arguments)

      return <div id={wrapComponentId}
        style={strStyle}
        class={className}
        v-on:click={event => {
          activeItem(currentItem, drawingList);
          event.stopPropagation()
        }}>
        <el-card class='em-group'>
          {header}
          <div class='content' style='padding: 0; margin: 0;'>
            <draggable list={config.children} animation={340}
              class='deep-page-section-content drag-wrapper design-layout-body content'
              group='SComponentsGroup'
              style={strStyle}
              id={componentId}>
              {children}
              {children && children.length > 0 ? null : <div class='lc-container-placeholder'>拖拽组件或模板到这里</div>}
              <div className='clear'></div>
            </draggable>
          </div>
        </el-card>
      </div>
    },
    renderGroupLayoutHeader(h, currentItem, index, drawingList) {
      if (currentItem.showHeader) {
        return (
          <div slot='header' class='header'>
            <span class='title'>{currentItem.__config__.label}</span>
            <el-button type='text' circle icon='el-icon-refresh' title='刷新'></el-button>
          </div>
        )
      }
      return null
    },
    containerLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const span = config.flex === true ? this.formConf.span : config.span
      const className = `el-col el-col-${span} container-layout drawing-item ` + (this.activeId === config.formId ? ' active-from-item' : '')
      const strStyle = getContentStyle(currentItem.contentStyleProp)
      const componentId = `@design-item-${config.componentId}`
      const wrapComponentId = `@design-wrap-item-${config.componentId}`

      const header = this.renderContainerLayoutHeader.apply(this, arguments)
      const children = this.renderChildren.apply(this, arguments)

      return (
        <div id={wrapComponentId}
          class={className}
          v-on:click={event => {
            activeItem(currentItem, drawingList);
            event.stopPropagation()
          }}>
          {header}
          <div class='container-layout-content'>
            <draggable list={config.children}
              animation={340}
              class='vc-container drag-wrapper'
              style={strStyle}
              group='SComponentsGroup'
              id={componentId}>
              {children}
              {children && children.length > 0 ? null : <div class='lc-container-placeholder'>拖拽组件或模板到这里</div>}
              <div class='clear'></div>
            </draggable>
          </div>
        </div>
      );
    },
    renderContainerLayoutHeader(h, currentItem, index, drawingList) {
      if (currentItem.showHeader) {
        return (
          <div class='container-layout-header'>
            <span class='title'>
              <span class='left-border'/>
              {currentItem.__config__.label}
            </span>
            <el-button type='text' circle icon='el-icon-refresh' title='刷新' style='display: none;'/>
          </div>
        )
      }
      return null
    }
  }
}

