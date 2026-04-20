import { getContentStyle } from "@/components/SFormDesign/config/ContentStyle";
import EMLayoutGroup from "@/components/ui/comp/EMLayoutGroup";

export default {
  methods: {
    groupLayout(h, currentItem, index, drawingList) {
      const config = currentItem.__config__
      const span = config.flex === true ? this.formConf.span : config.span
      const className = `el-col el-col-${span} group-wrap`
      const strStyle = getContentStyle(currentItem.contentStyleProp)
      const children = this.renderChildren.apply(this, arguments)
      return (
        <div
          class={className}
          style={strStyle}>
          <EMLayoutGroup
            item={currentItem}
            config={config}
            form-conf={this.formConf}
            entity={this.entity}>{children}
          </EMLayoutGroup>
        </div>
      )
    }
  }
}
