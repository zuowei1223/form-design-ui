export default {
  methods: {
    subjectLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      currentItem.margin === undefined ? currentItem.margin = '0' : null
      currentItem.padding === undefined ? currentItem.padding = '8px' : null
      const compStyle = `padding: ${currentItem.padding}; margin: ${currentItem.margin}`
      const wrapClass = `drawing-item ` + (this.activeId === config.formId ? 'active-from-item' : '')
      const componentId = `@design-item-${config.componentId}`
      const wrapComponentId = `@design-wrap-item-${config.componentId}`
      const wrapStyle = 'width: 100%; min-height: 10px; border: 1px dashed #006cff; margin: 8px 0;'
      const children = this.renderSubjectChildren.apply(this, arguments);
      return (
        <div id={wrapComponentId}
          class={wrapClass}
          style={wrapStyle}
          v-on:click={event => {
            activeItem(currentItem, drawingList);
            event.stopPropagation();
          }} style='margin: 8px 0; width: 100%; min-height: 40px; border: #62a7eb 1px dashed;'>
          <div id={componentId} class='design-form-subject' style={compStyle}>
            {children}
          </div>
          <div class='clear'></div>
        </div>
      )
    },
    renderSubjectChildren(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      if (config.children && config.children.length > 0) {
        return config.children.map((el) => {
          const className = 'top_info-field ' + this.getCommonClass(el, this.activeId, 'drawing-item')
          const componentId = `@design-item-${el.__config__.componentId}`
          const wrapComponentId = `@design-wrap-item-${el.__config__.componentId}`
          const label = el.__config__.showLabel ? el.__config__.label : ''
          const itemStyle = {}
          if (el.__config__.flex !== true) {
            const percent = (el.__config__.span * 100 / 24) + '%'
            itemStyle['width'] = percent
            itemStyle['flex'] = `0 0 ${percent}`
          }
          const displayValue = this.getDefaultDisplayValue(el)
          const style = "flex: 1; min-height: 22px;"
          const labelStyle = { width: this.formConf.labelWidth + 'px', 'text-align': this.formConf.labelPosition }
          return (
            <div id={wrapComponentId}
              class={className}
              style={itemStyle}
              v-on:click={event => {
                activeItem(el, config.children)
                event.stopPropagation()
              }}>
              <div class='top_info-field' id={componentId} style={style}>
                <label style={labelStyle}>{label}</label>
                <div class='om-skeleton'>
                  <div class='om-skeleton-content'>
                    <ul class='om-skeleton-paragraph'>
                      <li>{el.__slot__.prepend}{displayValue}{el.__slot__.append}</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )
        })
      }
      return null
    }
  }
}
