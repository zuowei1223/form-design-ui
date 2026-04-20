export default {
  methods: {
    chartTimelineLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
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
          </div>
        </div>
      )
    },
    chartProgressBarsLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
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
          </div>
        </div>
      )
    },
    chartPiesLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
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
          </div>
        </div>
      )
    },
    chartBarLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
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
          </div>
        </div>
      )
    }
  }
}
