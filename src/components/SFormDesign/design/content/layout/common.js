import Format from "@/utils/Format";

export default {
  methods: {
    getCommonClass(currentItem, activeId, defaultClass = '') {
      const config = currentItem.__config__;
      const className = activeId === config.formId ? 'active-from-item' : '';
      return `${defaultClass} ${className}`;
    },
    renderChildren(h, currentItem, index, drawingList) {
      const config = currentItem.__config__;
      if (config.children && config.children.length > 0) {
        return config.children.map((el, i) => {
          if (config.tagKey === "tabsLayout" && el.hidden === true) {
            return null
          }
          el.isRootComponent = false;
          el.__config__.parentId = config.componentId;
          const layout = this[el.__config__.layout];
          if (layout) {
            return layout.call(this, h, el, i, config.children, currentItem);
          }
          throw new Error(`没有与${el.__config__.layout}匹配的layout`)
        })
      }
      return null
    },
    layoutIsNotFound() {
      throw new Error(`没有与${this.currentItem.__config__.layout}匹配的layout`)
    },
    getDefaultDisplayValue(el) {
      let value = '------'
      switch (el.__field__.type) {
        case 'INTEGER':
        case 'DECIMAL':
        case 'NUMBER':
        case 'PRICE':
        case 'CURRENCY':
          value = Format.number(1234.1111111111, el.__field__.decimals || 0)
          break
        case 'PERCENTAGE':
          value = Format.number(100, el.__field__.decimals || 0)
          break
        case 'DATETIME':
          value = window.moment().format(el.format)
          break
      }
      return value
    }
  }
}
