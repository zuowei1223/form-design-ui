import DesignFormViewHeader from "@/components/SFormDesign/design/content/DesignFormViewHeader";
import DesignFlowFormViewHeader from "@/components/SFormDesign/design/content/DesignFlowFormViewHeader";
import { getContentStyle } from "@/components/SFormDesign/config/ContentStyle";

export default {
  methods: {
    flowLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const children = this.renderChildren.apply(this, arguments)
      const wrapClass = `drawing-item ` + (this.activeId === config.formId ? 'active-from-item' : '')
      const compStyle = `min-height:100px; min-width: 660px; overflow: auto; width: 100%;`
      const componentId = `@design-item-${config.componentId}`
      const wrapComponentId = `@design-wrap-item-${config.componentId}`
      return (
        <div id={wrapComponentId}
          class={wrapClass}
          style='width: 100%;'
          v-on:click={event => {
            activeItem(currentItem, drawingList);
            event.stopPropagation();
          }}>
          <div id={componentId} style={compStyle}>
            {children}
          </div>
        </div>
      )
    },
    flowNewLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const children = this.renderChildren.apply(this, arguments)
      const wrapClass = `drawing-item ` + (this.activeId === config.formId ? 'active-from-item' : '')
      const compStyle = `min-height:100px; min-width: 660px; overflow: auto; width: 100%;`
      const componentId = `@design-item-${config.componentId}`
      const wrapComponentId = `@design-wrap-item-${config.componentId}`
      return (
        <div id={wrapComponentId}
          class={wrapClass}
          style='width: 100%;'
          v-on:click={event => {
            activeItem(currentItem, drawingList);
            event.stopPropagation();
          }}>
          <div id={componentId} style={compStyle}>
            {children}
          </div>
        </div>
      )
    },
    borderLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const children = this.renderChildren.apply(this, arguments)
      // const span = config.flex === true ? this.formConf.span : config.span
      const span = 24
      const wrapClass = `el-col el-col-${span} drawing-item ` + (this.activeId === config.formId ? 'active-from-item' : '')
      const compStyle = `min-height:100px; min-width: 660px; overflow: auto; width: 100%;`
      const componentId = `@design-item-${config.componentId}`
      const wrapComponentId = `@design-wrap-item-${config.componentId}`
      return (
        <div id={wrapComponentId}
          class={wrapClass}
          style='width: 100%;'
          v-on:click={event => {
            activeItem(currentItem, drawingList);
            event.stopPropagation();
          }}>
          <div id={componentId} style={compStyle}>
            {children}
          </div>
        </div>
      )
    },
    borderLayoutItem(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const compStyle = this.__getLayoutItemDockStyle(currentItem);
      const wrapClass = `drawing-item ` + (this.activeId === config.formId ? 'active-from-item' : '')
      const componentId = `@design-item-${config.componentId}`
      const wrapComponentId = `@design-wrap-item-${config.componentId}`
      const wrapStyle = 'width: 100%; min-height: 10px; border: 1px dashed #006cff; padding: 10px;'
      // View-Header， 没有子元素
      const children = this.entity.type === 'View' && currentItem.dock === 'top' ? null : this.renderChildren.apply(this, arguments)
      if (currentItem.dock === 'top') {
        return (
          <div id={wrapComponentId}
            class={wrapClass}
            style={wrapStyle}
            v-on:click={event => {
              activeItem(currentItem, drawingList);
              event.stopPropagation();
            }}>
            <div id={componentId} style={compStyle}>
              <DesignFormViewHeader formConf={this.formConf} entity={this.entity} item={currentItem}></DesignFormViewHeader>
            </div>
            <div class='clear'></div>
          </div>
        )
      } else {
        const dragStyle = 'min-height: 300px'
        return (
          <div id={wrapComponentId}
            class={wrapClass}
            style={wrapStyle}
            v-on:click={event => {
              activeItem(currentItem, drawingList);
              event.stopPropagation();
            }}>
            <draggable list={config.children}
              animation={340}
              class='drag-wrapper design-layout-body'
              style={dragStyle}
              group='SComponentsGroup'
              id={componentId}>
              {children}
              {children && children.length > 0 ? null : <div class='lc-container-placeholder'>拖拽组件或模板到这里</div>}
              <div class='clear'></div>
            </draggable>
            <div class='clear'></div>
          </div>
        )
      }
    },
    flowNewLayoutItem(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const compStyle = this.__getLayoutItemDockStyle(currentItem);
      const wrapClass = `drawing-item ` + (this.activeId === config.formId ? 'active-from-item' : '')
      const componentId = `@design-item-${config.componentId}`
      const wrapComponentId = `@design-wrap-item-${config.componentId}`
      const wrapStyle = 'width: 100%; min-height: 10px; border: 1px dashed #006cff; padding: 10px;'
      // View-Header， 没有子元素
      const children = this.entity.type === 'View' && currentItem.dock === 'top' ? null : this.renderChildren.apply(this, arguments)
      if (currentItem.dock === 'top') {
        return (
          <div id={wrapComponentId}
            class={wrapClass}
            style={wrapStyle}
            v-on:click={event => {
              activeItem(currentItem, drawingList);
              event.stopPropagation();
            }}>
            <div id={componentId} style={compStyle}>
              <DesignFlowFormViewHeader formConf={this.formConf} entity={this.entity} item={currentItem}></DesignFlowFormViewHeader>
            </div>
            <div class='clear'></div>
          </div>
        )
      } else {
        const dragStyle = 'min-height: 300px'
        return (
          <div id={wrapComponentId}
            class={wrapClass}
            style={wrapStyle}
            v-on:click={event => {
              activeItem(currentItem, drawingList);
              event.stopPropagation();
            }}>
            <draggable list={config.children}
              animation={340}
              class='drag-wrapper design-layout-body'
              style={dragStyle}
              group='SComponentsGroup'
              id={componentId}>
              {children}
              {children && children.length > 0 ? null : <div class='lc-container-placeholder'>拖拽组件或模板到这里</div>}
              <div class='clear'></div>
            </draggable>
            <div class='clear'></div>
          </div>
        )
      }
    },
    formContainerLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const span = config.flex === true ? this.formConf.span : config.span
      const className = `el-col el-col-${span} drawing-item ` + (this.activeId === config.formId ? ' active-from-item' : '')
      const strStyle = getContentStyle(currentItem.contentStyleProp);
      const children = this.renderChildren.apply(this, arguments)
      const componentId = `@design-item-${config.componentId}`
      const wrapComponentId = `@design-wrap-item-${config.componentId}`
      return (
        <div id={wrapComponentId}
          span={config.span}
          class={className}
          v-on:click={event => {
            activeItem(currentItem, drawingList);
            event.stopPropagation()
          }}>
          <draggable list={config.children} animation={340}
            class='drawing-board vc-page'
            group='SComponentsGroup'
            id={componentId}
            style={strStyle}>
            {children}
            {children && children.length > 0 ? null : <div class='lc-container-placeholder'>拖拽组件或模板到这里</div>}
            <div class='clear'></div>
          </draggable>
        </div>
      )
    },
    __getLayoutItemDockStyle(currentItem) {
      let style = ''
      // dock = top,left,right,bottom,center
      const dock = currentItem.dock
      switch (dock) {
        case "top":
          style = ``
          break
        case "left":
        case "right":
          style = `width: ${currentItem.width};`
          break
        case "center":
          style = `min-height: 300px;`
          break
        case "bottom":
          return new Error("未实现")
      }
      return style
    }
  }
}
