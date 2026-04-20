<template>
  <div v-bind="$attrs" class="lc-component-pane" v-on="$listeners">
    <div style="width: 100%; padding: 10px; background: #fff; border-bottom: 1px solid #CCCCCC">
      <el-checkbox v-model="isField" :label="true">仅显示表单控件</el-checkbox>
    </div>
    <div class="lc-designer-tree">
      <el-scrollbar>
        <el-tree
          ref="outlineTree"
          node-key="id"
          :data="treeData"
          :props="treeProps"
          default-expand-all
          :expand-on-click-node="false"
          highlight-current
        >
          <div slot-scope="{ node, data }" class="tree-node">
            <span class="tree-node-icon">
              <svg-icon class-name="icon" :icon-class="data.icon" style="width: 16px;height: 16px;margin-right: 1px;" />
            </span>
            <span class="tree-node-title-label">
              <span class="lc-title">{{ node.label }}({{ node.data.id }})</span>
            </span>
            <span class="tree-node-icon-groups">
              <el-button type="text" size="mini" circle icon="el-icon-document-copy" class="tree-node-icon-suffix" @click="handleCopy($event, data)" />
            </span>
          </div>
        </el-tree>
      </el-scrollbar>
    </div>
  </div>
</template>
<script>
import { FormTags } from "@/components/SFormDesign/design/rightarea/form";
import handleClipboard from "@/utils/clipboard";

export default {
  props: {
    formConf: {
      required: true,
      type: Object
    },
    drawingList: {
      type: Array,
      default: () => []
    },
    form: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      isField: false,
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
          leaf: false,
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
          componentList.push(item)
          const config = item.__config__
          const icon = config.tagIconSmall || 'fm-' + config.tagKey
          const data = {
            id: config.componentId,
            componentId: config.componentId,
            label: (config.label || item.title || config.componentId),
            icon: icon,
            tagKey: config.tagKey,
            leaf: true
          }
          if (config.children && config.children.length > 0) {
            data.children = this.getComponentList(config.children, componentList)
            data.leaf = false
          }
          if (this.isField === true) {
            if (data.leaf && FormTags.indexOf(item.__config__.tag) !== -1) {
              children.push(data)
            }
          } else {
            children.push(data)
          }
        })
      }
      return children
    },
    isDialog(currentItem) {
      const tagKey = currentItem && (currentItem.__config__ && currentItem.__config__.tagKey || currentItem.tagKey) || "";
      return tagKey === 'dialog' || tagKey === 'drawer';
    },
    handleCopy(event, data) {
      handleClipboard(`"${data.componentId}"`, event);
    }
  }
}
</script>
<style lang="scss" scoped>
  .lc-component-pane{
    position: absolute;
    width: 100%;
    height: 100%;
    background: #ffffff;
    display: flex;
    flex-direction: column;
    border-left: 1px solid #ebeef5;
    font-size: 12px;
  }

  .lc-designer-tree {
    overflow-y: auto;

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
