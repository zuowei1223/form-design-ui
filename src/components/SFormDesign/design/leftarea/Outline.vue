<template>
  <div v-if="visible" class="lc-left-fixed-pane lc-area-visible">
    <button type="button" class="next-btn next-medium next-btn-normal next-btn-text lc-pane-icon-close" @click="onClose()">
      <i class="next-icon next-icon-close next-xs next-btn-icon next-icon-alone" />
    </button>
    <div id="leftFixedArea-outline-pane" class="lc-titled-panel">
      <div class="lc-panel-title actived" data-name="outline-pane"><span class="lc-title">大纲树</span></div>
      <div class="lc-panel-body">
        <div class="lc-outline-pane">
          <div class="lc-outline-tree-container">
            <div class="lc-outline-tree">
              <el-tree
                ref="outlineTree"
                node-key="id"
                :data="treeData"
                :props="treeProps"
                default-expand-all
                :expand-on-click-node="false"
                draggable
                :allow-drag="allowDrag"
                @node-click="nodeClick"
                @node-drag-start="handleDragStart"
                @node-drag-enter="handleDragEnter"
                @node-drag-leave="handleDragLeave"
                @node-drag-over="handleDragOver"
                @node-drag-end="handleDragEnd"
                @node-drop="handleDrop"
              >
                <div slot-scope="{ node, data }" class="tree-node">
                  <span class="tree-node-icon">
                    <svg-icon class-name="icon" :icon-class="data.icon" style="width: 16px;height: 16px;margin-right: 1px;" />
                  </span>
                  <span class="tree-node-title-label">
                    <span class="lc-title">{{ node.label }}</span>
                  </span>
                  <span class="tree-node-icon-groups">
                    <el-button v-if="data.noRemove !== true" type="text" size="mini" icon="el-icon-delete" class="tree-node-icon-suffix" @click="handleDelete(data)" />
                    <!--<el-button v-if="data.hidden === true" type="text" size="mini" icon="el-icon-view" class="tree-node-icon-suffix" @click="handleShow(data)" />-->
                    <!--<el-button type="text" size="mini" icon="el-icon-setting" class="tree-node-icon-suffix" @click="handleSetting(data)" />-->
                  </span>
                </div>
              </el-tree>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
const onlyInnerList = ['form', 'columnsLayoutItem'];
export default {
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    formConf: {
      type: Object,
      default: null
    },
    drawingList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      componentList: [],
      treeProps: {
        children: 'children',
        label: 'label'
      }
    }
  },
  computed: {
    treeData() {
      this.componentList = [];
      const itemList = this.getComponentList(this.drawingList, this.componentList);
      itemList.sort((o1, o2) => {
        const order1 = this.isDialog(o1) ? 0 : 1;
        const order2 = this.isDialog(o2) ? 0 : 1;
        return order1 - order2;
      });
      const root = [
        {
          id: this.formConf.componentId,
          label: this.formConf.title,
          icon: 'page',
          tagKey: 'form',
          noRemove: true,
          allowDrop: true,
          allowDrag: false,
          children: itemList
        }
      ];
      return root;
    }
  },
  methods: {
    getComponentList(drawingList, componentList) {
      componentList = componentList || [];
      const children = [];
      if (drawingList && drawingList.length > 0) {
        drawingList.forEach(item => {
          componentList.push(item);
          const config = item.__config__
          const icon = config.tagIconSmall || 'fm-' + config.tagKey
          const data = {
            id: config.componentId,
            label: (config.label || item.title || config.componentId),
            icon: icon,
            tagKey: config.tagKey,
            noRemove: item.noRemove,
            hidden: item.hidden,
            allowDrop: true,
            allowDrag: item.allowDrag !== undefined ? item.allowDrag : true
          }
          if (config.children && config.children.length > 0) {
            data.children = this.getComponentList(config.children, componentList);
          }
          children.push(data);
        });
      }
      return children;
    },
    isDialog(currentItem) {
      const tagKey = currentItem && (currentItem.__config__ && currentItem.__config__.tagKey || currentItem.tagKey) || "";
      return tagKey === 'dialog' || tagKey === 'drawer';
    },
    nodeClick(data) {
      const currentItem = this.getComponent(data.id);
      if (this.isDialog(currentItem)) {
        currentItem.isDrawing = true;
      }
      this.$nextTick(() => {
        const elementId = data.id;
        const $element = document.getElementById('@design-item-' + elementId);
        if ($element && $element.click) {
          $element.click();
        }
      });
    },
    handleDragStart(node, ev) {
    },
    handleDragEnter(draggingNode, dropNode, ev) {
      return false;
    },
    handleDragLeave(draggingNode, dropNode, ev) {
    },
    handleDragOver(draggingNode, dropNode, ev) {
      return false;
    },
    handleDragEnd(draggingNode, dropNode, dropType, ev) {
      return false;
    },
    handleDrop(draggingNode, dropNode, dropType, ev) {
      const source = this.getComponent(draggingNode.data.id);
      // 验证
      // 1.表单,2.ColumnsLayout 不能移动到的before，after
      if (dropType !== 'inner' && onlyInnerList.indexOf(dropNode.data.tagKey) > -1) {
        this.cancelDrag();
        return;
      }
      if (dropType === 'inner') {
        if (this.isDialog(source)) {
          this.cancelDrag();
          return;
        } else {
          const target = this.getComponent(dropNode.data.id);
          if (target && target.__config__ && Array.isArray(target.__config__.children)) {
            // Empty
          } else {
            this.cancelDrag();
            return;
          }
        }
      }
      // 删除源组件
      const canRemoved = this.deleteSource(source);
      let targetList = [];
      if (canRemoved) {
        // 移动到目标组件
        let target
        switch (dropType) {
          case 'before':
          case 'after':
            target = this.getComponent(dropNode.data.id);
            if (dropNode.parent.data.tagKey === 'form') {
              targetList = this.drawingList;
            } else {
              const parent = this.getComponent(dropNode.parent.data.id);
              if (parent && target) {
                targetList = parent.__config__.children;
              }
            }
            if (targetList) {
              let targetIndex = targetList.findIndex(item => item.__config__.componentId === target.__config__.componentId);
              targetIndex = dropType === 'after' ? ++targetIndex : targetIndex;
              targetList.splice(targetIndex, 0, source);
            }
            break;
          case 'inner':
            if (dropNode.data.tagKey === 'form') {
              targetList = this.drawingList;
            } else {
              const parent = this.getComponent(dropNode.data.id);
              if (parent) {
                // 移动到目标组件
                targetList = parent.__config__.children;
              }
            }
            if (targetList) {
              targetList.push(source);
            }
            break;
        }
      } else {
        this.cancelDrag();
      }
      // console.log('tree drop: ', dropNode && dropNode.label, dropType);
    },
    deleteSource(source) {
      if (!source || source.noRemove === true) {
        return false
      }
      // 删除源组件 begin
      let canRemoved = false;
      let sourceParentList = this.drawingList;
      if (source.__config__.parentId) {
        const sourceParent = this.getComponent(source.__config__.parentId);
        if (sourceParent && sourceParent.__config__.children) {
          sourceParentList = sourceParent.__config__.children;
        }
      }
      if (sourceParentList) {
        const index = sourceParentList.findIndex(item => item.__config__.componentId === source.__config__.componentId);
        if (index > -1) {
          sourceParentList.splice(index, 1);
          canRemoved = true;
        }
      }
      // 删除源组件 end
      return canRemoved;
    },
    cancelDrag() {
      if (this.drawingList.length > 0) {
        this.drawingList.splice(0, 0)
      }
    },
    allowDrag(draggingNode) {
      return draggingNode.data.allowDrag;
    },
    onClose() {
      this.$emit('update:visible', false)
    },
    getComponent(componentId) {
      return this.componentList.find(item => item.__config__.componentId === componentId);
    },
    handleDelete(component) {
      const source = this.getComponent(component.id);
      this.deleteSource(source);
      if (this.drawingList.length > 0) {
        this.nodeClick(this.drawingList[0]);
      }
    },
    handleShow(component) {
      component.hidden = false
      component.behavior = 'NORMAL'
    },
    handleSetting(component) {
    }
  }
}
</script>
<style lang="less">
  .lc-outline-tree {
    .el-tree-node {
      .el-tree-node__content {
        display: flex;
        align-items: center;
        height: 30px;
        cursor: pointer;

        .tree-node {
          flex: 1;
          display: flex;
          align-items: center;
          /*justify-content: space-between;*/
          font-size: 14px;
          padding-right: 8px;
          width: 120px;

          .tree-node-title-label {
            flex: 1;
            text-overflow: ellipsis;
            white-space: nowrap;
            overflow: hidden;
          }

          .tree-node-icon-groups {
            display: flex;
          }

          &:hover {
            .tree-node-icon-suffix {
              display: inline;
            }
          }

          .tree-node-icon-suffix {
            display: none;
            width: 20px;
            font-size: 16px;
            margin-left: 0;
            margin-right: 5px;
          }
        }
      }
    }
  }
</style>
