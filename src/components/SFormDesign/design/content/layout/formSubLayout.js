import { getContentStyle } from "@/components/SFormDesign/config/ContentStyle";

export default {
  methods: {
    formSubLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const labelWidth = `${currentItem.labelWidth}px`
      const objStyle = Object.assign({}, getContentStyle(currentItem.contentStyleProp), {
        'border': "#197aff 1px dashed",
        'padding-bottom': '20px'
      })
      const componentId = `@design-item-${config.componentId}`
      const wrapComponentId = `@design-wrap-item-${config.componentId}`
      const children = this.renderChildren.apply(this, arguments)
      return (
        <el-form id={wrapComponentId}
          ref='sDesignForm'
          component='form'
          class='mt-form deep-form vc-form-container form-empty'
          size={currentItem.size}
          label-width={labelWidth}
          label-position={currentItem.labelPosition}
          style={objStyle}
          nativeOnClick={event => {
            activeItem(currentItem, drawingList);
            event.stopPropagation();
          }}>
          <draggable list={config.children}
            class='drawing-board vc-page'
            animation={340}
            group='SComponentsGroup'
            id={componentId}>
            {children}
          </draggable>
        </el-form>
      )
    }
  }
}
