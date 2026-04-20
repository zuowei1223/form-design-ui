export default {
  methods: {
    tabsLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners;
      const config = currentItem.__config__;
      const span = config.flex === true ? this.formConf.span : config.span;
      const flexClass = config.flex ? 'is-flex' : ''
      const className = `el-col el-col-${span} ${flexClass} drawing-item ` + (this.activeId === config.formId ? 'active-from-item' : '');
      const tabsClass = 'drag-wrapper design-tab-layout design-layout-body';
      const children = this.renderChildren.apply(this, arguments);
      const wrapStyle = 'width: 100%; min-height: 10px; border: 1px dashed #006cff; margin: 8px 0;'
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      return (
        <div id={wrapComponentId}
          span={config.span}
          class={className}
          style={wrapStyle}
          v-on:click={event => {
            activeItem(currentItem, drawingList);
            event.stopPropagation()
          }}>
          <el-tabs type={currentItem.shape} size={currentItem.size} closable={currentItem.closable}
            tab-position={currentItem.tabPosition}
            value={currentItem.__config__.activeItem}
            class={tabsClass}
            id={componentId}>
            {children}
          </el-tabs>
          <div class='clear'></div>
        </div>
      );
    },
    tabsLayoutItem(h, currentItem, index, drawingList) {
      const config = currentItem.__config__;
      const children = this.renderChildren.apply(this, arguments);
      const strStyle = `width: 100%; margin: 0; padding: 0; position: relative;`;
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      return (
        <el-tab-pane id={wrapComponentId} label={config.label} name={config.componentId} key={config.componentId}>
          <draggable list={config.children} animation={340}
            class='vc-container drag-wrapper'
            style={strStyle}
            group='SComponentsGroup'
            id={componentId}>
            {children}
            {children && children.length > 0 ? null : <div class='lc-container-placeholder'>拖拽组件或模板到这里</div>}
            <div class='clear'></div>
          </draggable>
        </el-tab-pane>
      );
    }
  }
}
