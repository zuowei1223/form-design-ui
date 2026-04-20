import { Styles as LayoutStyles } from "@/components/SFormDesign/config/layout";

export default {
  methods: {
    columnsLayout(h, currentItem, index, drawingList) {
      const config = currentItem.__config__
      const children = this.renderChildren.apply(this, arguments)
      const strStyle = LayoutStyles.getColumnsLayoutBaseStyle(currentItem);
      const className = ''
      const spanClass = ' el-col el-col-' + (config.span > 0 && config.span < 24 ? config.span : 24);
      return (
        <div span={config.span}
          class={className + ' ' + spanClass}
          style={strStyle}>
          {children}
        </div>
      );
    },
    columnsLayoutItem(h, currentItem, index, drawingList) {
      const config = currentItem.__config__;
      const children = this.renderChildren.apply(this, arguments);
      const strStyle = LayoutStyles.getColumnsLayoutItemBaseStyle(currentItem);
      const className = 'drawing-item vc-container ' + (this.activeId === config.formId ? 'active-from-item' : '');
      return (
        <div span={config.span}
          class={className}
          style={strStyle}>
          {children}
        </div>
      );
    }
  }
}
