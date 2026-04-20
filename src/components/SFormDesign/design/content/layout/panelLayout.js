import { getContentStyle } from "@/components/SFormDesign/config/ContentStyle";

export default {
  methods: {
    panelLayout(h, currentItem, index, drawingList) {
      const {activeItem} = this.$listeners
      const config = currentItem.__config__
      const span = config.flex === true ? this.formConf.span : config.span;
      const flexClass = config.flex ? 'is-flex' : ''
      const className = `el-col el-col-${span} ${flexClass} drawing-item` + (this.activeId === config.formId ? ' active-from-item' : '');
      const strStyle = getContentStyle(currentItem.contentStyleProp);
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;

      return <div></div>
    }
  }
}