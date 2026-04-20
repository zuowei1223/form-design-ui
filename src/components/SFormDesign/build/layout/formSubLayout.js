export default {
  methods: {
    formSubLayout(h, currentItem, index, drawingList) {
      const config = currentItem.__config__
      return <EMFormSub
        item={currentItem}
        config={config}
        form-conf={currentItem}
        p-form-conf={this.formConf}
        p-entity={this.entity}/>
    }
  }
}
