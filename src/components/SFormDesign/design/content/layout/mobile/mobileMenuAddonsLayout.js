export default {
  methods: {
    mobileMenuAddonsLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const className = 'drawing-item ' + (this.activeId === config.formId ? 'active-from-item' : '');
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      return (
        <div class='s-mobile-addons-button'>
          <div id={wrapComponentId}
            class={className}
            v-on:click={event => {
              activeItem(currentItem, drawingList);
              event.stopPropagation();
            }}>
            <el-button id={componentId} size='mini' type='text'>
              <i class='el-icon-circle-plus-outline' />
            </el-button>
          </div>
        </div>
      )
    }
  }
}
