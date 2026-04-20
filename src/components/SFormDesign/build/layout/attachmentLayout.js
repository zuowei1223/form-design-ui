export default {
  methods: {
    attachmentListLayout(h, currentItem, index, drawingList) {
      const config = currentItem.__config__
      if (currentItem.hasUpload) {
        this.entity.__details__ = this.entity.__details__ || {}
        this.entity.__details__[config.componentId] = {
          form: {
            code: 'Document'
          }
        }
      }
      const $el = <EMAttachmentList
        ref={config.componentId}
        item={currentItem}
        config={config}
        form-conf={this.formConf}
        entity={this.entity}/>
      if (currentItem.hasUpload && this.entity.__details__) {
        this.$nextTick(() => {
          this.entity.__details__[config.componentId].$ref = this.$refs[config.componentId]
        })
      }
      return $el
    }
  }
}
