import { Styles as LayoutStyles } from "@/components/SFormDesign/config/layout";

export default {
  methods: {
    columnsLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const children = this.renderChildren.apply(this, arguments)
      const strStyle = LayoutStyles.getColumnsLayoutBaseStyle(currentItem);
      const className = 'drawing-item ' + (this.activeId === config.formId ? 'active-from-item' : '');
      const spanClass = ' el-col el-col-' + (config.span > 0 && config.span < 24 ? config.span : 24);
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      return (
        <div id={wrapComponentId}
          span={config.span}
          class={className + ' ' + spanClass}
          v-on:click={event => {
            activeItem(currentItem, drawingList);
            event.stopPropagation()
          }}>
          <draggable list={config.children} animation={340}
            class='vc-columns-layout drag-wrapper design-layout-body'
            style={strStyle}
            group='SComponentsGroup'
            id={componentId}>
            {children}
            {children && children.length > 0 ? null : <div class='lc-container-placeholder'>拖拽组件或模板到这里</div>}
            <div class='clear'></div>
          </draggable>
        </div>
      );
    },
    columnsLayoutItem(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__;
      const children = this.renderChildren.apply(this, arguments);
      const strStyle = LayoutStyles.getColumnsLayoutItemBaseStyle(currentItem);
      const className = 'drawing-item vc-container ' + (this.activeId === config.formId ? 'active-from-item' : '');
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      return (
        <div id={wrapComponentId}
          span={config.span}
          class={className}
          style={strStyle}
          v-on:click={event => {
            activeItem(currentItem, drawingList);
            event.stopPropagation()
          }}>
          <draggable list={config.children} animation={340}
            class='vc-container vc-columns-layout-column drag-wrapper design-layout-body'
            group='SComponentsGroup'
            id={componentId}>
            {children}
            {children && children.length > 0 ? null : <div class='lc-container-placeholder'>拖拽组件或模板到这里</div>}
            <div class='clear'></div>
          </draggable>
        </div>
      );
    }
  }
}
