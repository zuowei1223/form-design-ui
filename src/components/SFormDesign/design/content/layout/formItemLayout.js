import tinymce from "@/components/tinymce";

export default {
  components: {
    tinymce
  },
  methods: {
    formItemLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__;
      const required = currentItem.__validator__.required.enabled === true;
      const className = 'choose-item next-form-item next-top next-medium deep-form-field deep-text-form-field ' + this.getCommonClass(currentItem, this.activeId, 'drawing-item');
      const hideClass = currentItem.hidden ? `vc-text-hidden` : '';
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      const span = config.flex === true ? this.formConf.span : config.span;
      let labelWidth = config.labelWidth ? `${config.labelWidth}px` : null;
      if (config.showLabel === false) {
        labelWidth = '0';
      }
      const child = this.renderChildren.apply(this, arguments);
      let renderEl = null;
      switch (config.tag) {
        case 'el-upload':
          renderEl = this.renderFormUploadItem.apply(this, arguments);
          break;
        case 'tinymce':
          renderEl = <tinymce width='100%' height='360px' readonly={currentItem.readonly} disabled={currentItem.disabled}></tinymce>
          break;
        default:
          if (config.tag === 'el-radio-group' && currentItem.isSearchForm && currentItem.__field__.multiple === true) {
            const entity = {
            }
            entity[currentItem.__vModel__] = []
            renderEl =
              <EMCheckboxGroup
                item={currentItem}
                config={config}
                formCode={this.formConf.formCode}
                form-conf={this.formConf}
                entity={entity}
                border={currentItem.showBorder}
                is-search-form={true}
                mode='button'
              />
          } else if (config.tag === 'el-select' && currentItem.optionMode === 'tag') {
            const entity = {
            }
            if (currentItem.__field__.multiple === true) {
              entity[currentItem.__vModel__] = []
              renderEl =
                <EMCheckboxGroup
                  item={currentItem}
                  config={config}
                  formCode={this.formConf.formCode}
                  form-conf={this.formConf}
                  entity={entity}
                  border={currentItem.showBorder}
                  is-search-form={true}
                  mode='button'
                />
            } else {
              renderEl =
                <EMRadioGroup
                  item={currentItem}
                  config={config}
                  formCode={this.formConf.formCode}
                  form-conf={this.formConf}
                  entity={entity}
                  border={currentItem.showBorder}
                  is-search-form={true}
                  mode='button'
                />
            }
          } else if (currentItem.__config__.tag === 'el-date-picker') {
            const entity = {
            }
            if (currentItem.type === 'daterange' || currentItem.type === 'datefilter') {
              entity[currentItem.__vModel__] = []
            }
            renderEl =
              <EMDatePicker
                item={currentItem}
                config={config}
                formCode={this.formConf.formCode}
                form-conf={this.formConf}
                entity={entity}
                is-search-form={false}
              />
          } else {
            renderEl =
              <render key={config.renderKey} conf={currentItem} onInput={event => {
                this.$set(config, 'defaultValue', event)
              }}>
                {child}
              </render>
          }
          break;
      }
      let chooseButton = null
      let createButton = null
      if (config.tag === 'el-select') {
        if (currentItem.showDialog === true && currentItem.chooseDialogId) {
          chooseButton = <el-button size='mini' type='default' icon='el-icon-more' class='choose-button'/>
        }
        if (currentItem.hasCreateBtn === true && currentItem.__field__.associatedFormId) {
          createButton = <el-button size='mini' type='default' icon='el-icon-plus' class='choose-button'/>
        }
      }
      let descriptionEl = null
      if (currentItem.description) {
        const themeClass = `alert ${currentItem.descriptionTheme || 'alert-primary'} form-item-description`
        descriptionEl =
          <div class={themeClass} role='alert'>
            <strong>{currentItem.description}</strong>
          </div>
      }
      return (
        <el-col id={wrapComponentId}
          span={span}
          class={className + ' ' + hideClass}
          nativeOnClick={event => {
            activeItem(currentItem, drawingList);
            event.stopPropagation();
          }}>
          <el-form-item label-width={labelWidth}
            label={config.showLabel ? config.label : ''}
            class='next-form-item-control'
            required={required}
            size={currentItem.size}
            style='pointer-events: none;'
            id={componentId}>
            {renderEl}
            {chooseButton}
            {createButton}
            {descriptionEl}
          </el-form-item>
        </el-col>
      )
    },
    renderFormUploadItem(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__;
      if (currentItem.renderTo === 'Table') {
        const data = []
        const conf = {
          showScenes: false,
          buttonItems: []
        }
        if (currentItem.file.enabled === true) {
          conf.buttonItems.push({
            name: '上传',
            icon: 'el-icon-upload2'
          })
        }
        return (
          <div style='padding-top: 12px;'>
            <EMTableHeader form-code='Document' title='附件' conf={conf}></EMTableHeader>
            <el-table data={data}
              border={true}
              size='mini'>
              <el-table-column label='序号' width='50' type='index'></el-table-column>
              {/* <el-table-column label='附件类型' width='100'></el-table-column> */}
              <el-table-column label='附件名称'></el-table-column>
              <el-table-column label='操作' width='100'></el-table-column>
            </el-table>
          </div>
        )
      }
      if (currentItem.uploadType === 'picture-card') {
        return (
          <div class='next-upload next-upload-list-item' data-meta='Field'>
            <div role='application' class='next-upload-inner' tabIndex='0'>
              <input type='file' name='' id={config.componentId} accept='image/*' aria-hidden='true' style='display: none;'/>
              <div class='next-upload-card'>
                <i class='next-icon next-icon-add next-large next-upload-add-icon'></i>
                <div tabIndex='0' role='button' class='next-upload-text'><span>{currentItem.buttonText}</span></div>
              </div>
            </div>
          </div>
        );
      } else if (currentItem.uploadType === 'drag') {
        return (
          <div class='next-upload next-upload-dragable' data-meta='Field'>
            <div role='application' class='next-upload-inner' tabIndex='0'>
              <input type='file' name='' id={config.componentId} accept='' aria-hidden='true' style='display: none;'/>
              <div class='next-upload-drag'>
                <p class='next-upload-drag-icon'>
                  <i class='next-icon next-icon-upload next-large'></i></p>
                <p class='next-upload-drag-text'>点击或者拖动文件到虚线框内上传</p>
                <p class='next-upload-drag-hint'>支持 docx, xls, PDF, rar, zip, PNG, JPG 类型的文件</p>
              </div>
            </div>
          </div>
        );
      } else {
        return (
          <el-upload action=''>
            <el-button size='mini' type='text' icon='el-icon-plus' nativeOnClick={event => {
              activeItem(currentItem);
              event.stopPropagation();
            }}>
              {currentItem.buttonText}
            </el-button>
          </el-upload>
        );
      }
    }
  }
}
