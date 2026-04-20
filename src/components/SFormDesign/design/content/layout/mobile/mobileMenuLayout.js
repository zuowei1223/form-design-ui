import { getContentStyle } from "@/components/SFormDesign/config/ContentStyle";

export default {
  methods: {
    mobileMenuLayout(h, currentItem, index, drawingList) {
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
        header = <div class='menu-header'>{currentItem.header || currentItem.title}</div>
      }
      return (
        <div class='s-mobile-menu-layout-wrap'>
          <div id={wrapComponentId}
            class={className}
            style={strStyle}
            v-on:click={event => {
              activeItem(currentItem, drawingList);
              event.stopPropagation();
            }}>
            <draggable class='mobile-menu-container'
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
    },
    mobileMenuItemLayout(h, currentItem, index, drawingList, parent) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const className = 'drawing-item ' + (this.activeId === config.formId ? 'active-from-item' : '')
      const iconStyle = { 'color': `${currentItem.iconColor}`, 'font-size': '28px', 'width': '48px', 'height': '48px' }
      const nameStyle = { 'color': `${currentItem.iconColor || null}` }
      const strStyle = getContentStyle(currentItem.contentStyleProp)
      const componentId = `@design-item-${config.componentId}`
      const wrapComponentId = `@design-wrap-item-${config.componentId}`
      const imgUrl = `/static/app/img/3x/${currentItem.icon}@3x.png`
      if (parent.columns > 1) {
        return (
          <div id={wrapComponentId}
            class={className}
            style={strStyle}
            v-on:click={event => {
              activeItem(currentItem, drawingList);
              event.stopPropagation();
            }}>
            <div class='mobile-menu-item' id={componentId}>
              <el-image src={imgUrl} style={iconStyle} fit='contain'/>
              <span class='name' style={nameStyle}>{currentItem.title}</span>
            </div>
          </div>
        )
      } else {
        return (
          <div id={wrapComponentId}
            class={className}
            style={strStyle}
            v-on:click={event => {
              activeItem(currentItem, drawingList);
              event.stopPropagation();
            }}>
            <div class='mobile-menu-item' id={componentId}>
              <el-image src={imgUrl} style={iconStyle} fit='contain'/>
              <span class='name'>{currentItem.title}</span>
            </div>
          </div>
        )
      }
    }
  }
}
