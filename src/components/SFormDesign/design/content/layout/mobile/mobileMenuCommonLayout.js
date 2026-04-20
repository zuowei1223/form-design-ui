import { getContentStyle } from "@/components/SFormDesign/config/ContentStyle";

export default {
  methods: {
    mobileMenuCommonLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const className = 'drawing-item ' + (this.activeId === config.formId ? 'active-from-item' : '')
      const menuClass = `drawing-board vc-page menu-content-list col-${this.formConf.columns === 4 ? 4 : 3}`
      const strStyle = getContentStyle(currentItem.contentStyleProp)
      const componentId = `@design-item-${config.componentId}`
      const wrapComponentId = `@design-wrap-item-${config.componentId}`
      const children = this.renderChildren.apply(this, arguments)
      let header = null
      if (currentItem.showHeader === true && currentItem.header) {
        header = <div class='menu-header'>{currentItem.header}</div>
      }
      return (
        <div class='s-mobile-menu-layout-wrap common'>
          <div
            id={wrapComponentId}
            class={className}
            style={strStyle}
            v-on:click={event => {
              activeItem(currentItem, drawingList);
              event.stopPropagation();
            }}>
            <draggable
              class='mobile-menu-container'
              list={config.children}
              animation={340}
              group='SComponentsGroup'
              id={componentId}>
              {header}
              <div class={menuClass}>
                {children}
              </div>
            </draggable>
          </div>
        </div>
      )
    }
  }
}
