export default {
  methods: {
    dataLogLayout(h, currentItem, index, drawingList) {
      const config = currentItem.__config__

      return <EMDataLog item={currentItem}
        config={config}
        form-conf={this.formConf}
        entity={this.entity}></EMDataLog>
    }
  }
}
