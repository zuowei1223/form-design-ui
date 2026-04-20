export default {
  methods: {
    gridLayout(h, currentItem) {
      return new Error('设置错误')
    },
    gridDetailLayout(h, currentItem) {
      const config = currentItem.__config__
      if (currentItem.editable) {
        this.entity.__details__ = this.entity.__details__ || {}
        this.entity.__details__[config.componentId] = currentItem.__associate_form__
      }
      const $el = <EMGridDetail
        ref={config.componentId}
        item={currentItem}
        config={config}
        form-conf={this.formConf}
        entity={this.entity}/>
      if (this.entity.__details__ && currentItem.editable) {
        this.$nextTick(() => {
          this.entity.__details__[config.componentId].$ref = this.$refs[config.componentId]
        })
      }
      return $el
    },
    gridSelectorLayout(h, currentItem) {
      return new Error('设置错误')
    },
    treeLayout(h, currentItem) {
      const config = currentItem.__config__
      return <EMTree item={currentItem}
        config={config}
        form-conf={this.formConf}
        entity={this.entity}/>
    },
    tableFieldLayout(h, currentItem) {
      const config = currentItem.__config__
      return <EMTableField item={currentItem}
        config={config}
        form-conf={this.formConf}
        entity={this.entity}/>
    }
  }
}
