<template>
  <div class="next-tabs-nav-extra">
    <div class="lc-settings-navigator">
      <svg-icon :icon-class="navigatorIcon" class-name="svg-icon lc-settings-navigator-icon" />
      <nav aria-label="Breadcrumb" class="lc-settings-node-breadcrumb" style="position: relative;">
        <ul class="next-breadcrumb">
          <li v-if="isPage" class="next-breadcrumb-item">
            <span class="next-breadcrumb-text"><span class="lc-title">页面</span></span>
          </li>
          <li v-if="isForm" class="next-breadcrumb-item">
            <span class="next-breadcrumb-text"><span class="lc-title">{{ formConf.title }}</span></span>
          </li>
          <template v-if="isComponent">
            <li
              v-for="(item, index) in crumbList"
              :key="index"
              class="next-breadcrumb-item"
              @click="selectComponent(item, index < crumbList.length-1)"
            >
              <span class="next-breadcrumb-text">
                <span class="lc-title">{{ item.isForm ? '表单' : (item.isReport ? '报表' : item.__config__.label) }}</span>
              </span>
              <span v-if="index < crumbList.length-1" class="next-breadcrumb-separator">
                <i class="next-icon next-icon-arrow-right next-medium next-breadcrumb-icon-sep" />
              </span>
            </li>
          </template>
        </ul>
      </nav>
    </div>
  </div>
</template>
<script>
export default {
  name: "ExtraPanel",
  props: {
    formConf: {
      required: true,
      type: Object
    },
    drawingList: {
      required: true,
      type: Array
    },
    activeData: {
      type: Object,
      default: null
    },
    type: {
      type: String,
      default: 'component'
    }
  },
  data() {
    return {
      // componentList: []
    }
  },
  computed: {
    isPage() {
      return this.type === 'page'
    },
    isForm() {
      return this.type === 'form';
    },
    isComponent() {
      return !this.isPage && !this.isForm;
    },
    navigatorIcon() {
      if (this.isPage) {
        return 'page';
      } else if (this.isForm) {
        return 'page'
      } else {
        const crumbs = this.getCrumbList();
        const root = crumbs[0];
        const config = root.__config__ || null;
        const tagIconSmall = config ? config.tagIconSmall || `fm-${config.tagKey}` : 'page';
        return tagIconSmall;
      }
    },
    crumbList() {
      return this.getCrumbList();
    }
  },
  methods: {
    selectComponent(component, isParent) {
      if (isParent) {
        const config = component.__config__;
        const elementId = config ? config.componentId : component.componentId;
        const $element = document.getElementById('@design-item-' + elementId);
        if ($element && $element.click) {
          $element.click();
        }
      }
    },
    getCrumbList() {
      const crumbs = [];
      const config = this.activeData && this.activeData.__config__ || undefined;
      if (config) {
        // 获取所有的drawing item
        const itemList = []
        this.getDrawingItemList(itemList, this.drawingList);
        // 获取控件树
        crumbs.push(this.activeData);
        // Level parent
        let parent = itemList.find(e => e.__config__.componentId === config.parentId);
        if (parent) {
          crumbs.splice(0, 0, parent);
          // Lever parent-2
          parent = itemList.find(e => e.__config__.componentId === parent.__config__.parentId);
          if (parent) {
            crumbs.splice(0, 0, parent);
          } else {
            crumbs.splice(0, 0, this.formConf);
          }
        } else {
          crumbs.splice(0, 0, this.formConf);
        }
      } else {
        crumbs.push(this.formConf);
      }
      return crumbs;
    },
    getDrawingItemList(itemList, drawingList) {
      drawingList.forEach(item => {
        if (item) {
          itemList.push(item);
          const config = item.__config__;
          if (config.children && config.children.length > 0) {
            this.getDrawingItemList(itemList, config.children);
          }
        }
      });
    }
  }
}
</script>
