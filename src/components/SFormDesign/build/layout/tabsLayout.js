export default {
  methods: {
    tabsLayout(h, currentItem, index, drawingList) {
      const config = currentItem.__config__;
      return (
        <EMTabs item={currentItem}
          config={config}
          form-conf={this.formConf}
          entity={this.entity}/>
      )
    }
  }
}
