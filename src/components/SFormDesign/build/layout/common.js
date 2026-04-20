export default {
  methods: {
    getCommonClass(currentItem, activeId, defaultClass = '') {
      return `${defaultClass}`;
    },
    renderChildren(h, currentItem, index, drawingList) {
      const config = currentItem.__config__;
      if (config.children && config.children.length > 0) {
        return config.children.map((el, i) => {
          el.isRootComponent = false;
          el.__config__.parentId = config.componentId;
          const layout = this[el.__config__.layout];
          if (layout) {
            return layout.call(this, h, el, i, config.children, currentItem);
          }
          throw new Error(`没有与${el.__config__.layout}匹配的layout`)
        })
      }
      return null;
    },
    layoutIsNotFound() {
      throw new Error(`没有与${this.currentItem.__config__.layout}匹配的layout`)
    }
  }
}
