// import { getContentStyle } from "@/components/SFormDesign/config/ContentStyle";

export default {
  methods: {
    tableLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const children = this.renderChildren.apply(this, arguments)
      const strStyle = "";
      const className = 'drawing-item ' + (this.activeId === config.formId ? 'active-from-item' : '');
      // const spanClass = ' el-col el-col-' + (config.span > 0 && config.span < 24 ? config.span : 24);
      const spanClass = ' el-col el-col-24';
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      const ckdId = 'CKD-' + config.componentId
      return (
        <div id={wrapComponentId}
          span={config.span}
          class={className + ' ' + spanClass}
          v-on:click={event => {
            activeItem(currentItem, drawingList);
            event.stopPropagation()
          }}>
          <draggable list={config.children} animation={340}
            class='vc-table-layout drag-wrapper design-layout-body'
            style={strStyle}
            group='SComponentsGroup'
            id={componentId}>
            <div contentEditable={true} style='width: 100%;height: 100%;'>
              <div style='height: 20px;'></div>
              <table border={1} cellPadding={0} cellSpacing={0} style='table-layout: fixed; margin-left: 20px; border-color: rgb(51 133 238 / 10%)'>
                <tbody>
                  <tr style='height: 40px'>
                    <td style='width: 100px; text-align: right;'>编号</td>
                    <td style='width: 300px;'><div style='padding: 5px;'><el-input size='mini' style='margin: 0'></el-input></div></td>
                    <td style='width: 100px; text-align: right;'>名称</td>
                    <td style='width: 300px;'><div style='padding: 5px;'><el-input size='mini' style='margin: 0'></el-input></div></td>
                  </tr>
                  <tr style='height: 40px'>
                    <td style='width: 100px; text-align: right;'>编号</td>
                    <td style='width: 300px;'><div style='padding: 5px;'><el-input size='mini' style='margin: 0'></el-input></div></td>
                    <td style='width: 100px; text-align: right;'>名称</td>
                    <td style='width: 300px;'><div style='padding: 5px;'><el-input size='mini' style='margin: 0'></el-input></div></td>
                  </tr>
                  <tr style='height: 40px'>
                    <td style='width: 100px; text-align: right;'>编号</td>
                    <td style='width: 300px;'><div style='padding: 5px;'><el-input size='mini' style='margin: 0'></el-input></div></td>
                    <td style='width: 100px; text-align: right;'>名称</td>
                    <td style='width: 300px;'><div style='padding: 5px;'><el-input size='mini' style='margin: 0'></el-input></div></td>
                  </tr>
                  <tr style='height: 40px'>
                    <td style='width: 100px;'></td>
                    <td style='width: 300px;'></td>
                    <td style='width: 100px;'></td>
                    <td style='width: 300px;'></td>
                  </tr>
                  <tr style='height: 40px'>
                    <td style='width: 100px;'></td>
                    <td style='width: 300px;'></td>
                    <td style='width: 100px;'></td>
                    <td style='width: 300px;'></td>
                  </tr>
                </tbody>
              </table>
              <div style='height: 20px;'></div>
            </div>
            <div class='clear'></div>
          </draggable>
        </div>
      );
    }
  }
}
