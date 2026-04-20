export default {
  methods: {
    chartTimelineLayout(h, currentItem, index, drawingList) {
      const config = currentItem.__config__
      const wrapClass = ``
      const compStyle = `min-height:100px; min-width: 660px; overflow: auto; width: 100%;`
      return (
        <div class={wrapClass} style='width: 100%;'>
          <div style={compStyle}/>
        </div>
      )
    },
    chartProgressBarsLayout(h, currentItem, index, drawingList) {
      const config = currentItem.__config__
      const wrapClass = ''
      const compStyle = `min-height:100px; min-width: 660px; overflow: auto; width: 100%;`
      return (
        <div class={wrapClass}
          style='width: 100%;'>
          <div style={compStyle}/>
        </div>
      )
    },
    chartPiesLayout(h, currentItem, index, drawingList) {
      const config = currentItem.__config__
      const wrapClass = `drawing-item ` + (this.activeId === config.formId ? 'active-from-item' : '')
      const compStyle = `min-height:100px; min-width: 660px; overflow: auto; width: 100%;`
      return (
        <div class={wrapClass}
          style='width: 100%;'>
          <div style={compStyle}></div>
        </div>
      )
    },
    chartBarLayout(h, currentItem, index, drawingList) {
      const config = currentItem.__config__
      const wrapClass = `drawing-item ` + (this.activeId === config.formId ? 'active-from-item' : '')
      const compStyle = `min-height:100px; min-width: 660px; overflow: auto; width: 100%;`
      return (
        <div class={wrapClass}
          style='width: 100%;'>
          <div style={compStyle}></div>
        </div>
      )
    }
  }
}
