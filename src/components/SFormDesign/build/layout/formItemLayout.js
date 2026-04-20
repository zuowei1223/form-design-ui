export default {
  methods: {
    formItemLayout(h, currentItem, index, drawingList) {
      const config = currentItem.__config__;
      // console.log(drawingList)
      if (this.formConf.isEdit === true || this.formConf.isAdd === true) {
        return (
          <EMFormItem
            form-conf={this.formConf}
            drawing-list={drawingList}
            item={currentItem}
            config={config}
            entity={this.entity}/>)
      } else {
        return (
          <EMDisplay
            form-conf={this.formConf}
            drawing-list={drawingList}
            item={currentItem}
            config={config}
            entity={this.entity}/>)
      }
    }
  }
}
