export default {
  methods: {
    workflowListLayout(h, currentItem, index, drawingList) {
      const config = currentItem.__config__

      return <EMApproveDetail item={currentItem}
        config={config}
        form-conf={this.formConf}
        entity={this.entity}></EMApproveDetail>
    }
  }
}
