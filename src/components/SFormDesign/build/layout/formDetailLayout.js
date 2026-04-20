export default {
  methods: {
    formDetailLayout(h, currentItem, index, drawingList) {
      const config = currentItem.__config__
      return <EMFormDetail item={currentItem}
        config={config}
        form-conf={this.formConf}
        entity={this.entity}></EMFormDetail>
    }
  }
}
