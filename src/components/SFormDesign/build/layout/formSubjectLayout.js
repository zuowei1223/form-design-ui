export default {
  methods: {
    subjectLayout(h, currentItem, index, drawingList) {
      const config = currentItem.__config__
      return <EMFormSubject item={currentItem}
        config={config}
        form-conf={this.formConf}
        entity={this.entity}/>
    }
  }
}
