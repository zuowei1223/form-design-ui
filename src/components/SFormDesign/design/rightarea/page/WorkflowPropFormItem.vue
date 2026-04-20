<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    :destroy-on-close="true"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    top="0"
    width="780px"
    height="580px"
    custom-class="fx-dialog"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="el-dialog__title">字段选择</div>
    <div v-if="isLoaded" class="fx-body-wrap em-form-field-picker" style="padding: 5px 10px;">
      <div class="left">
        <el-input v-model="query" size="mini" style="width: 100%; margin-bottom: 5px;" @keypress.enter.native="handleFilter">
          <el-button slot="append" icon="el-icon-search" @click="handleFilter" />
        </el-input>
        <div class="tree-list">
          <el-tree
            ref="fieldList"
            :data="formFieldList"
            node-key="componentId"
            :check-strictly="true"
            :highlight-current="true"
            :check-on-click-node="true"
            :expand-on-click-node="false"
            :show-checkbox="true"
            :filter-node-method="doTreeFilter"
            :props="{children: 'children'}"
          >
            <span slot-scope="{ node, data }" class="custom-tree-node">
              <span class="tree-node-title-label">
                <span class="lc-title">{{ data.__config__.label }}({{ data.__field__.column_name }})</span>
              </span>
              <el-button
                v-if="data.checked !== true"
                type="text"
                class="tree-node-icon-suffix"
                icon="el-icon-plus"
                @click="addField(node)"
              />
            </span>
          </el-tree>
        </div>
      </div>
      <div class="center">
        <div class="button-groups" style="height: 76px">
          <el-button size="mini" class="pick" @click="onPick">&gt;&gt;</el-button>
          <el-button size="mini" class="un-pick" @click="onUnPick">&lt;&lt;</el-button>
        </div>
      </div>
      <div class="right">
        <div class="el-transfer-panel" style="width: 100%; border-radius: 2px; text-align: left;">
          <span style="height: 28px; line-height: 26px; padding-left: 10px;">已选择</span>
        </div>
        <ul ref="selected" class="selected-list">
          <li v-for="(item, index) in selected" :key="index" class="selected-item" @dblclick="removeSelected(item)">
            <el-checkbox :label="item.componentId">{{ item.__config__.label }}</el-checkbox>
          </li>
        </ul>
      </div>
    </div>
    <div slot="footer" class="dialog-footer">
      <el-button type="primary" :loading="loading" @click="onSave(false)">保存</el-button>
      <el-button type="default" :disabled="loading" @click="onClose()">取消</el-button>
    </div>
  </el-dialog>
</template>
<script>
import { deepClone } from "@/utils";

export default {
  name: "WorkflowPropFormItem",
  props: {
    drawingList: {
      required: true,
      type: Array
    },
    formItems: {
      required: true,
      type: Array
    },
    formItemList: {
      required: true,
      type: Array
    }
  },
  data() {
    return {
      isLoaded: false,
      loading: false,
      selectAll: false,
      tabItem: 'organ',
      containUnder: true,
      query: '',

      formFieldList: [],
      selected: []
    }
  },
  mounted() {
    this.loadField();
  },
  methods: {
    loadField() {
      this.formFieldList = deepClone(this.formItemList)
      this.formFieldList.forEach(item => {
        item.componentId = item.__config__.componentId
        item.disabled = false
        const findIndex = this.formItems.findIndex(prop => item.componentId === prop.id)
        if (findIndex > -1) {
          this.selected.push(item)
          this.$set(item, 'checked', true)
        }
      })
      this.$nextTick(() => {
        this.isLoaded = true
      })
    },
    handleFilter() {
      this.$refs.fieldList.filter(this.query)
    },
    doTreeFilter(value, data, node) {
      if (!value) return true;
      return (data.__config__.label && data.__config__.label.indexOf(value) !== -1 || false) ||
        (data.__field__.column_name && data.__field__.column_name.indexOf(value) !== -1 || false)
    },
    addField(node) {
      if (node.data) {
        const index = this.selected.findIndex(e => e.componentId === node.data.componentId)
        if (index === -1) {
          this.selected.push(node.data)
          this.$set(node.data, 'checked', true)
        }
      }
    },
    removeSelected(item) {
      const index = this.selected.findIndex(e => e.componentId === item.componentId)
      if (index > -1) {
        this.selected.splice(index, 1)
        this.$set(item, 'checked', false)
      }
    },
    onPick() {
      const tree = this.$refs.fieldList
      const nodes = tree.getCheckedNodes()
      nodes.forEach(e => {
        this.$set(e, 'checked', true)
        this.addField(tree.getNode(e))
      })
    },
    onUnPick() {
      const tree = this.$refs.fieldList
      const options = this.$refs.selected.children
      for (let i = 0; i < options.length; i++) {
        const checkbox = options[i].firstChild.__vue__
        const dataId = checkbox.isChecked ? checkbox.label : null
        const index = this.selected.findIndex(e => e.componentId === dataId)
        if (index > -1) {
          this.selected.splice(index, 1)
          const node = tree.getNode(dataId)
          if (node) {
            this.$set(node.data, 'checked', false)
          }
        }
      }
    },
    onSave() {
      this.$emit('change', this.selected);
      this.onClose();
    },
    onClose() {
      this.$emit('update:visible', false);
    }
  }
}
</script>
<style lang="scss">
  .em-form-field-picker {
    height: 70vh !important;
    min-height: 300px !important;
    max-height: 800px !important;

    display: flex;
    display: -webkit-flex;

    .selected-list {
      display: block;
      width: 100%;
      height: 100%;
      padding: 0 12px;
      font-size: 12px;
      line-height: 1.52857143;
      color: #3a3f51;
      background-color: #fff;
      background-image: none;
      border: 1px solid #dde6e9;

      li.selected-item {
        height: 28px;
        line-height: 28px;
        text-align: left;
        border-bottom: 1px solid #f7f7f7;

        label {
          padding-left: 5px;
        }
      }

      &:focus {
        outline: 0 !important;
        border-color: #66afe9;
      }
    }

    .left {
      flex: 1.2;
      height: 100%;
      width: 100%;
      display: flex;
      display: -webkit-flex;
      flex-direction: column;
      align-items: center;
      justify-items: center;

      .left-header {
        height: 30px;

        .el-radio-button {
          min-width: 50px;
        }
      }

      .tree-list {
        flex: 1;
        width: 100%;
        height: calc(60% - 70px);
        background-color: #fff;
        background-image: none;
        border: 1px solid #dde6e9;
        overflow-x: hidden;
        overflow-y: auto;
      }
    }

    .right {
      flex: 1;

      .selected-list {
        height: calc(100% - 28px);
      }
    }

    .center {
      width: 60px;
      margin: 0 15px;
      position: relative;
      display: flex;
      display: -webkit-flex;
      flex-wrap: wrap;
      align-items: center;
      justify-items: center;

      .el-button {
        margin: 5px;
      }
    }

    .custom-tree-node {
      width: 100%;
      position: relative;
      display: flex;

      .tree-node-title-label {
        flex: 1;
      }

      .tree-node-icon-suffix {
        display: none;
        width: 30px;
        position: absolute;
        right: 0;
        top: -9px;
        font-size: 16px;
      }

      &:hover {
        .tree-node-icon-suffix {
          display: inline;
        }
      }
    }
  }
</style>
