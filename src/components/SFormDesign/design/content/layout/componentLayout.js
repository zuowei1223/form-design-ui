import { getContentStyle } from "@/components/SFormDesign/config/ContentStyle";
import { Styles as BasicStyle } from "@/components/SFormDesign/config/basic";

export default {
  methods: {
    linkLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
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
          class={className}
          v-on:click={event => {
            activeItem(currentItem, drawingList);
            event.stopPropagation()
          }}>
          <a class={tagClass + ' ' + hideClass} id={componentId} href='javascript:;'>
            {currentItem.content}
            {
              currentItem.__config__.tagKey === 'link-block'
                ? <draggable list={config.children} animation={340}
                  class='vc-link-block'
                  style={strStyle}
                  group='SComponentsGroup'
                  id={componentId}>
                  {children}
                  {children && children.length > 0 ? null : <div class='lc-container-placeholder'>拖拽组件或模板到这里</div>}
                  <div class='clear'></div>
                </draggable> : null
            }
          </a>
          <div class='clear'></div>
        </div>
      );
    },
    buttonLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const className = 'drawing-item ' + (this.activeId === config.formId ? 'active-from-item' : '');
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
          class={className}
          v-on:click={event => {
            activeItem(currentItem, drawingList);
            event.stopPropagation()
          }}>
          <el-button type={type} loading={currentItem.loading} circle={currentItem.circle} round={currentItem.round} plain={currentItem.plain}
            disabled={disabled} icon={icon} size={size} id={componentId} class={hideClass}>{config.label}</el-button>
          <div class='clear'></div>
        </div>
      );
    },
    iconLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const className = this.activeId === config.formId ? 'drawing-item active-from-item' : 'drawing-item';
      const strStyle = getContentStyle(currentItem.contentStyleProp);
      const componentId = `@design-item-${config.componentId}`;
      const iconStyle = BasicStyle.getImagePropStyle(currentItem);
      const tagClass = `next-icon next-icon-smile vc-icon`;
      return (
        <div style={strStyle} class={className} v-on:click={event => {
          activeItem(currentItem, drawingList);
          event.stopPropagation()
        }}>
          <i class={tagClass} id={componentId} style={iconStyle}></i>
          <div class='clear'></div>
        </div>
      );
    },
    videoLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const className = this.activeId === config.formId ? 'drawing-item active-from-item' : 'drawing-item';
      const strStyle = getContentStyle(currentItem.contentStyleProp);
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      return (
        <div id={wrapComponentId}
          style={strStyle}
          class={className}
          v-on:click={event => {
            activeItem(currentItem, drawingList);
            event.stopPropagation();
          }}>
          <my-player option={currentItem} id={componentId}></my-player>
          <div class='clear'></div>
        </div>
      );
    },
    descriptionsLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__;
      const required = currentItem.__validator__.required.enabled === true;
      const strStyle = getContentStyle(currentItem.contentStyleProp);
      const className = this.getCommonClass(currentItem, this.activeId, 'drawing-item');
      const hideClass = currentItem.hidden ? `vc-text-hidden` : '';
      let labelWidth = config.labelWidth ? `${config.labelWidth}px` : null;
      if (config.showLabel === false) labelWidth = '0';
      const child = this.renderChildren.apply(this, arguments);
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      return (
        <div id={wrapComponentId}
          style={strStyle}
          class={className + ' deep-table-full-wrap vc-table-pc ' + hideClass}
          v-on:click={event => {
            activeItem(currentItem, drawingList);
            event.stopPropagation()
          }}>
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
    tableFieldLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__;
      const required = currentItem.__validator__.required.enabled === true;
      const className = this.getCommonClass(currentItem, this.activeId, 'drawing-item');
      const hideClass = currentItem.hidden ? `vc-text-hidden` : '';
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      const labelWidth = config.showLabel === false ? '0' : (config.labelWidth ? `${config.labelWidth}px` : null);
      const isMobile = this.formConf.simulatorMode === 'mobile';

      let wrapClass = ``;
      let contentClass = ``;
      let itemClass = ``;
      let isTiled = false;
      if (isMobile === true) {
        wrapClass = `vc-table-field-mobile vc-table-field-mobile-horizontal tiled`;
        contentClass = `vc-table-field-content tiled`;
        itemClass = `mt-list-item mt-form-item deep-form-field deep-text-form-field is-mobile`;
        isTiled = true;
      } else if (currentItem.layout === 'tiled') {
        wrapClass = `vc-table-field-pc vc-table-field-pc-horizontal tiled`;
        contentClass = `vc-table-field-pc vc-table-field-pc-horizontal tiled`;
        itemClass = `next-form-item next-top next-medium deep-form-field deep-text-form-field is-pc`;
        isTiled = true;
      } else {
        wrapClass = `vc-table-field-pc vc-table-field-pc-table-layout vc-table-field-pc-table-layout-split vc-table-field-pc-horizontal`;
        contentClass = `vc-table-field-pc vc-table-field-pc-table-layout vc-table-field-pc-table-layout-split vc-table-field-pc-horizontal`;
        itemClass = `next-form-item next-top next-medium deep-form-field deep-text-form-field is-pc`;
      }
      const children = this.renderChildren.apply(this, arguments);
      if (!isTiled && currentItem.useCustomColumnsWidth === true) {
        currentItem.__config__.children.forEach((item, index) => {
          if (item.width !== undefined) {
            children[index].data.attrs.style = (children[index].data.attrs.style || '') + `;max-width:${item.width}px;min-width:${item.width}px;`;
          }
        });
      }

      return (
        <el-col id={wrapComponentId}
          span={config.span}
          class={className + ' ' + hideClass}
          nativeOnClick={event => {
            activeItem(currentItem, drawingList);
            event.stopPropagation();
          }}>
          <el-form-item label-width={labelWidth} label={config.showLabel ? config.label : ''} required={required} size={currentItem.size}>
            <div class={wrapClass}>
              <div class='vc-table-field-title'>明细</div>
              {
                isTiled ? <div class='vc-table-field-item-title'>项目一<span class='vc-table-delete vc-table-delete-disabled'>删除</span></div> : null
              }
              <div class={contentClass}>
                <draggable list={config.children} animation={340} tag='div'
                  class='vc-table-field-children drag-wrapper'
                  style=''
                  id={componentId}
                  group='SComponentsGroup'>
                  {config.children.length == 0 ? <div class='vc-table-empty' style='width: 100%;'>请将组件拖到此区域(可拖入多个组件)</div> : children}
                </draggable>
                <div class={'vc-table-field-addons' + (isMobile ? ' isMobile' : '')}>
                  <button type='button' class='next-btn next-small next-btn-secondary vc-add-button'>
                    <i class='next-icon next-icon-add next-xs next-btn-icon next-icon-first'></i>
                    <span class='next-btn-helper'>新增一项</span>
                  </button>
                </div>
              </div>
            </div>
          </el-form-item>
        </el-col>
      )
    },
    rowFormItem(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const className = this.activeId === config.formId ? 'deep-page-section drawing-row-item active-from-item' : 'deep-page-section drawing-row-item'
      const child = this.renderChildren.apply(this, arguments)
      const strStyle = `width:100%;padding:20px;`
      const componentId = `@design-item-${config.componentId}`
      return (
        <div span={config.span} class={className} v-on:click={event => {
          activeItem(currentItem, drawingList);
          event.stopPropagation()
        }} style={strStyle}>
          <div class='component-name'>{config.componentId}</div>
          <draggable list={config.children || []} animation={340}
            class='vc-container drag-wrapper'
            group='SComponentsGroup'
            id={componentId}>
            {child}
            <div class='clear'></div>
          </draggable>
        </div>
      )
    },
    divLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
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
          class={className}
          v-on:click={event => {
            activeItem(currentItem, drawingList);
            event.stopPropagation()
          }}>
          <div class={tagClass + ' ' + hideClass} id={componentId}>
            {
              contentArray.map((c, index) => {
                return (<div>{c}</div>);
              })
            }
          </div>
          <div class='clear'></div>
        </div>
      );
    },
    qrcodeLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const className = this.activeId === config.formId ? 'drawing-item active-from-item' : 'drawing-item';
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
    raw(h, currentItem, index, drawingList) {
      const config = currentItem.__config__
      const child = this.renderChildren.apply(this, arguments)
      return <render key={config.renderKey} conf={currentItem} onInput={event => {
        this.$set(config, 'defaultValue', event)
      }}>{child}</render>
    }
  }
}
