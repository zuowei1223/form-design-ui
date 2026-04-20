import { getContentStyle } from "@/components/SFormDesign/config/ContentStyle";
import { Styles as BasicStyle } from "@/components/SFormDesign/config/basic";

export default {
  methods: {
    imageLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const className = this.activeId === config.formId ? 'drawing-item active-from-item' : 'drawing-item';
      const strStyle = getContentStyle(currentItem.contentStyleProp);
      const imageStyle = BasicStyle.getImagePropStyle(currentItem);
      const tagClass = config.tagClass ? `${config.tagClass}` : 'vc-image';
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
          <img src={currentItem.src} class={tagClass} id={componentId} alt={currentItem.alt} title={currentItem.title} style={imageStyle}/>
          <div class='clear'></div>
        </div>
      );
    },
    imageGroupLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const className = this.activeId === config.formId ? 'drawing-item active-from-item' : 'drawing-item';
      const strStyle = getContentStyle(currentItem.contentStyleProp);
      const imageStyle = BasicStyle.getImagePropStyle(currentItem);
      const tagClass = config.tagClass ? `${config.tagClass}` : 'vc-image';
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
          <img src={currentItem.src} class={tagClass} id={componentId} alt={currentItem.alt} title={currentItem.title} style={imageStyle}/>
          <div class='clear'></div>
        </div>
      );
    }
  }
}
