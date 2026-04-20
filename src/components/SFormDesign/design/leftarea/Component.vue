<template>
  <div v-show="visible" class="lc-left-fixed-pane lc-area-visible" style="width: 275px;">
    <button type="button" class="next-btn next-medium next-btn-normal next-btn-text lc-pane-icon-close" @click="onClose()">
      <i class="next-icon next-icon-close next-xs next-btn-icon next-icon-alone" />
    </button>
    <div class="lc-titled-panel">
      <div class="lc-panel-title actived" data-name="trunk">
        <span class="lc-title">组件库</span>
      </div>
      <div class="lc-panel-body">
        <div class="lc-tabs">
          <div class="lc-tabs-title">
            <div class="lc-panel-title lc-tab-title actived" data-name="普通组件">
              <span class="lc-title">普通组件</span>
            </div>
          </div>
          <div class="lc-tabs-content">
            <div class="lc-panel">
              <div class="ve-trunk-pane">
                <div class="ve-component-list">
                  <div class="ve-component-list-head">
                    <div class="ve-search-control">
                      <el-input v-model="componentSearch" suffix-icon="el-icon-search" />
                    </div>
                  </div>
                  <div class="ve-component-list-body">
                    <div class="ve-component-list-content">
                      <div class="component-description-list">
                        <div v-for="(group) in componentItems" :key="group.group" class="component-description-item">
                          <div class="component-description-item-header">
                            <div class="component-description-item-title">{{ group.groupName }}</div>
                          </div>
                          <draggable
                            tag="div"
                            class="component-description-item-brief-snippets"
                            draggable=".components-item"
                            :list="group.items"
                            :group="{ name: 'SComponentsGroup', pull: 'clone', put: false }"
                            v-bind="{ sort: false, animation: 180 }"
                            :sort="false"
                            :set-data="setDragData"
                            :clone="cloneData"
                            @end="endDrag"
                          >
                            <template v-for="(item) in group.items">
                              <div
                                v-if="item.takeOff !== true"
                                :key="item.__config__.tagKey"
                                class="component-description-item-brief-snippet components-item additive"
                                @click="onClick(item)"
                              >
                                <div
                                  class="snippet-thumbnail"
                                >
                                  <svg-icon v-if="item.__config__.tagIconSmall!==undefined" :icon-class="item.__config__.tagIconSmall" class-name="ve-svgicon" />
                                  <img v-else alt="thumbnail" :src="getItemThumbnail(group, item)">
                                </div>
                                <div class="snippet-title">{{ item.__config__.label }}</div>
                              </div>
                            </template>
                          </draggable>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="ve-component-list-foot" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import draggable from 'vuedraggable'
import Tags from '@/components/SFormDesign/config/Tags'
import { deepClone } from "@/utils";

export default {
  components: {
    draggable
  },
  props: {
    visible: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      componentSearch: ""
    }
  },
  computed: {
    componentItems() {
      const allTags = deepClone(Tags);
      const value = this.componentSearch || "";
      if (value) {
        const tags = [];
        allTags.forEach(group => {
          const items = [];
          group.items.forEach(item => {
            if (item.__config__.label.indexOf(value) > -1) {
              items.push(item);
            }
          });
          if (items.length > 0) {
            tags.push({
              group: group.group,
              groupName: group.groupName,
              groupIcon: group.groupIcon,
              items: items
            });
          }
        });
        return tags;
      }
      return allTags;
    }
  },
  methods: {
    setDragData(dataTransfer) {
      // to avoid Firefox bug
      dataTransfer.setData('Text', '');
    },
    cloneData(item) {
      if (item) {
        // fix drag item data
        this.$emit('clone', item);
      }
    },
    endDrag(origin) {
      if (origin.from !== origin.to) {
        // fix drag items
        this.$emit('end', origin);
      }
    },
    onClick(element) {
      this.$emit('add', element);
    },
    getItemThumbnail(group, item) {
      // 直接返回图标路径，避免使用动态require
      return `@/assets/design${group.groupIcon}/${item.__config__.tagIcon}`
    },
    onClose() {
      this.$emit('update:visible', false) // 触发 input 事件，并传入新值
    }
  }
}
</script>
<style lang="scss">
  @import "./scss/component.scss";
</style>
