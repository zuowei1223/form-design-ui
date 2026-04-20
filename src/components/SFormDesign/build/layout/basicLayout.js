import { getContentStyle } from "@/components/SFormDesign/config/ContentStyle";
import { Styles as BasicStyle } from "@/components/SFormDesign/config/basic";

export default {
  methods: {
    divLayout(h, currentItem, index, drawingList) {
      const config = currentItem.__config__
      const className = this.getCommonClass(currentItem, this.activeId, 'drawing-item');
      const hideClass = currentItem.hidden ? `vc-text-hidden ` : '';
      const strStyle = getContentStyle(currentItem.contentStyleProp);
      const tagClass = config.tagClass ? `${config.tagClass}` : 'vc-div';
      const contentArray = currentItem.content ? currentItem.content.split('\n') : [];
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      return (
        <div id={wrapComponentId}
          span={config.span}
          style={strStyle}
          class={className}>
          <div class={tagClass + ' ' + hideClass} id={componentId}>
            {
              contentArray.map((c, index) => {
                return (<div>{c}</div>);
              })
            }
          </div>
          <div class='clear'/>
        </div>
      );
    },
    linkLayout(h, currentItem, index, drawingList) {
      const config = currentItem.__config__
      const className = this.getCommonClass(currentItem, this.activeId, 'drawing-item');
      const hideClass = currentItem.hidden ? `vc-text-hidden ` : '';
      const strStyle = getContentStyle(currentItem.contentStyleProp);
      const tagClass = config.tagClass ? `${config.tagClass}` : 'vc-link';
      const children = this.renderChildren.apply(this, arguments);
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      return (
        <div id={wrapComponentId}
          span={config.span}
          style={strStyle}
          class={className}>
          <a class={tagClass + ' ' + hideClass} id={componentId} href='javascript:;'>
            {currentItem.content}
            {
              currentItem.__config__.tagKey === 'link-block' ? { children } : null
            }
          </a>
          <div class='clear'/>
        </div>
      );
    },
    buttonLayout(h, currentItem, index, drawingList) {
      const config = currentItem.__config__
      const className = (this.activeId === config.formId ? 'active-from-item' : '');
      const hideClass = currentItem.hidden ? `vc-text-hidden ` : '';
      const strStyle = getContentStyle(currentItem.contentStyleProp);
      const size = currentItem.size === undefined ? 'mini' : currentItem.size;
      const disabled = currentItem.disabled !== undefined ? currentItem.disabled : false;
      const icon = currentItem.baseIcon ? 'next-icon next-icon-smile vc-icon ' + currentItem.baseIcon : '';
      const type = currentItem.type ? currentItem.type : 'primary';
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      return (
        <div id={wrapComponentId}
          style={strStyle}
          class={className}>
          <el-button type={type} loading={currentItem.loading} circle={currentItem.circle} round={currentItem.round} plain={currentItem.plain}
            disabled={disabled} icon={icon} size={size} id={componentId} class={hideClass}>{config.label}</el-button>
          <div class='clear'/>
        </div>
      );
    },
    imageLayout(h, currentItem, index, drawingList) {
      const config = currentItem.__config__
      const className = ''
      const strStyle = getContentStyle(currentItem.contentStyleProp);
      const imageStyle = BasicStyle.getImagePropStyle(currentItem);
      const tagClass = config.tagClass ? `${config.tagClass}` : 'vc-image';
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      return (
        <div id={wrapComponentId}
          style={strStyle}
          class={className}>
          <img src={currentItem.src} class={tagClass} id={componentId} alt={currentItem.alt} title={currentItem.title} style={imageStyle}/>
          <div class='clear'/>
        </div>
      );
    },
    iconLayout(h, currentItem, index, drawingList) {
      const config = currentItem.__config__
      const className = this.activeId === config.formId ? 'drawing-item active-from-item' : 'drawing-item';
      const strStyle = getContentStyle(currentItem.contentStyleProp);
      const componentId = `@design-item-${config.componentId}`;
      const iconStyle = BasicStyle.getImagePropStyle(currentItem);
      const tagClass = `next-icon next-icon-smile vc-icon`;
      return (
        <div style={strStyle} class={className}>
          <i class={tagClass} id={componentId} style={iconStyle}/>
          <div class='clear'/>
        </div>
      );
    },
    videoLayout(h, currentItem, index, drawingList) {
      const config = currentItem.__config__
      const className = this.activeId === config.formId ? 'drawing-item active-from-item' : 'drawing-item';
      const strStyle = getContentStyle(currentItem.contentStyleProp);
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      return (
        <div id={wrapComponentId}
          style={strStyle}
          class={className}>
          <my-player option={currentItem} id={componentId}/>
          <div class='clear'/>
        </div>
      );
    },
    qrcodeLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const className = this.activeId === config.formId ? 'active-from-item' : '';
      const hideClass = currentItem.hidden ? `vc-text-hidden ` : '';
      const strStyle = getContentStyle(currentItem.contentStyleProp);
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      return (
        <div id={wrapComponentId}
          style={strStyle}
          class={className + ' ' + hideClass}
          v-on:click={event => {
            activeItem(currentItem, drawingList);
            event.stopPropagation()
          }
          }>
          <qr-code value={currentItem.content} size={currentItem.size} id={componentId} isShowBtn={currentItem.isShowBtn}></qr-code>
          <div class='clear'></div>
        </div>
      );
    },
    descriptionsLayout(h, currentItem, index, drawingList) {
      const config = currentItem.__config__;
      const strStyle = getContentStyle(currentItem.contentStyleProp);
      const className = this.getCommonClass(currentItem, this.activeId, 'drawing-item');
      const hideClass = currentItem.hidden ? `vc-text-hidden` : '';
      const labelWidth = config.labelWidth ? `${config.labelWidth}px` : null;
      if (config.showLabel === false) labelWidth === 0;
      // const child = this.renderChildren.apply(this, arguments);
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      return (
        <div id={wrapComponentId}
          style={strStyle}
          class={className + ' deep-table-full-wrap vc-table-pc ' + hideClass}>
          <el-descriptions title={currentItem.__config__.label} column={currentItem.columns} size={currentItem.size} border={currentItem.border} id={componentId}>
            <el-descriptions-item label='用户名' span={3}>kooriookami</el-descriptions-item>
            <el-descriptions-item label='手机号' span={1}>18100000000</el-descriptions-item>
            <el-descriptions-item label='居住地' span={1}>苏州市</el-descriptions-item>
            <el-descriptions-item label='备注' span={1}>
              <el-tag size='small'>学校</el-tag>
            </el-descriptions-item>
            <el-descriptions-item label='联系地址' span={3}>江苏省苏州市吴中区吴中大道 1188 号</el-descriptions-item>
          </el-descriptions>
        </div>
      );
    },
    rowFormItem(h, currentItem, index, drawingList) {
      const config = currentItem.__config__
      const className = this.activeId === config.formId ? 'deep-page-section drawing-row-item active-from-item' : 'deep-page-section drawing-row-item'
      const child = this.renderChildren.apply(this, arguments)
      const strStyle = `width:100%;padding:20px;`
      return (
        <div span={config.span} class={className} style={strStyle}>
          <div class='component-name'>{config.componentId}</div>
          {child}
        </div>
      )
    },
    raw(h, currentItem, index, drawingList) {
      const config = currentItem.__config__
      const child = this.renderChildren.apply(this, arguments)
      return <render key={config.renderKey} conf={currentItem} onInput={event => {
        this.$set(config, 'defaultValue', event)
      }}>{child}</render>
    }
  }
}
