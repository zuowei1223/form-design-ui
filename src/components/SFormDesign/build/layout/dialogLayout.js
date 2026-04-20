import { getContentStyle } from "@/components/SFormDesign/config/ContentStyle";

export default {
  methods: {
    dialogLayout(h, currentItem, index, drawingList) {
      const config = currentItem.__config__
      const className = ''
      const strStyle = getContentStyle(currentItem.contentStyleProp);
      const size = `width: ${currentItem.width}px; height: ${currentItem.height}px;`;
      const children = this.renderChildren.apply(this, arguments);
      const footer = this.renderDialogFooter.apply(this, arguments);
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      return (
        <div class='vc-dialog-wrap'>
          <div class={className}>
            <div class='vc-fusion-dialog vc-dialog'>
              <div class='vc-dialog-title'>{config.label}<span class='vc-dialog-close'>x</span></div>
              {children}
              {footer}
            </div>
          </div>
        </div>
      );
    },
    drawerLayout(h, currentItem, index, drawingList) {
      const config = currentItem.__config__;
      const className = this.activeId === config.formId ? 'drawing-item active-from-item' : 'drawing-item';
      const strStyle = getContentStyle(currentItem.contentStyleProp);
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      const drawerSize = () => {
        switch (currentItem.direction) {
          case 'ttb':
            return `left: 0px; top: 0px; height: ${currentItem.height}px; right: 0px;`;
          case 'rtl':
            return `width: ${currentItem.width}px; top: 0px; bottom: 0px; right: 0px;`;
          case 'btt':
            return `height: ${currentItem.height}px; right: 0px; left: 0px; bottom: 0px;`;
          case 'ltr':
            return `left: 0px; bottom: 0px; width: ${currentItem.width}px; top: 0px;`;
        }
      }
      const size = currentItem.hasFooter ? `height: calc(100% - 100px);` : `height: calc(100% - 50px);`;
      const children = this.renderChildren.apply(this, arguments);
      const footer = this.renderDialogFooter.apply(this, arguments);
      return (
        <div class='vc-drawer-wrap'>
          <div class='vc-drawer' style={drawerSize()} id={wrapComponentId}>
            <div class={className} style='height: 100%;'>
              <div class='vc-drawer-title'>{config.label}<span class='vc-drawer-close'>x</span></div>
              {children}
              {footer}
            </div>
          </div>
        </div>
      );
    },
    renderDialogFooter(h, currentItem, index, drawingList) {
      if (currentItem.hasFooter !== true) {
        return null;
      }
      const align = currentItem.footerAlign !== undefined ? currentItem.footerAlign : 'right';
      const disabled = currentItem.confirmState === 'DISABLED';
      const loading = currentItem.confirmState === 'LOADING';
      const confirmButton = <el-button disabled={disabled} loading={loading} type={currentItem.confirmStyle}>{currentItem.confirmText}</el-button>
      const cancelButton = <el-button type='default'>{currentItem.cancelText}</el-button>
      const buttons = [];
      switch (currentItem.footerActions) {
        case "confirm,cancel":
          buttons.push(confirmButton);
          buttons.push(cancelButton);
          break;
        case "cancel,confirm":
          buttons.push(cancelButton);
          buttons.push(confirmButton);
          break;
        case 'confirm':
          buttons.push(confirmButton);
          break;
        case 'cancel':
          buttons.push(cancelButton);
          break;
      }
      return (
        <div class={"vc-dialog-footer " + align}>
          {buttons}
        </div>
      );
    }
  }
}
