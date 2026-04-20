import { getContentStyle } from "@/components/SFormDesign/config/ContentStyle";

export default {
  methods: {
    containerLayout(h, currentItem, index, drawingList) {
      const config = currentItem.__config__
      const span = config.flex === true ? this.formConf.span : config.span
      const className = `el-col el-col-${span}`
      const strStyle = getContentStyle(currentItem.contentStyleProp)
      const children = this.renderChildren.apply(this, arguments)
      return (
        <EMLayoutContainer
          span={config.span}
          customClass={className}
          customStyle={strStyle}
          item={currentItem}
          config={config}
          form-conf={this.formConf}
          entity={this.entity}>
          {children}
        </EMLayoutContainer>
      )
    }
  }
}
