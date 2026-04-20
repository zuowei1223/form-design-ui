<template>
  <el-dialog v-bind="$attrs"
             v-on="$listeners"
             append-to-body
             :destroy-on-close="true"
             :close-on-click-modal="false"
             :close-on-press-escape="false"
             top="0"
             width="780px"
             height="580px"
             custom-class="fx-dialog"
             @close="onClose">
    <div slot="title" class="el-dialog__title">选择数据源</div>
    <div class="fx-body-wrap em-data-provider-picker" style="padding: 5px 10px;">
      <div class="left">
        <el-input size="mini" v-model="query" style="width: 100%; margin-bottom: 5px;" @keypress.enter.native="handleFilter">
          <el-button slot="append" icon="el-icon-search" @click="handleFilter"></el-button>
        </el-input>
        <div class="tree-list">
          <el-tree ref="fieldList"
                   :data="fieldList"
                   node-key="id"
                   :check-strictly="true"
                   :highlight-current="true"
                   :check-on-click-node="true"
                   :expand-on-click-node="false"
                   :show-checkbox="true"
                   :filter-node-method="doTreeFilter"
                   :props="{children: 'children', label: 'label'}">
            <span class="custom-tree-node" slot-scope="{ node, data }">
              <span class="tree-node-title-label">
                  <span class="lc-title">{{data.label}}({{data.column_name}})</span>
              </span>
              <el-button v-if="data.disabled !== true && (isLeaf ? node.isLeaf : true)" type="text" class="tree-node-icon-suffix" icon="el-icon-plus"
                         @click="addField(node)"></el-button>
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
          <!--<el-checkbox v-model="selectAll" @click.native="triggerSelectAll" size="mini"
                       style="height: 28px; line-height: 26px; padding-left: 10px;">全选</el-checkbox>-->
        </div>
        <ul class="selected-list" ref="selected">
          <li class="selected-item" v-for="item in selected" @dblclick="removeSelected(item)">
            <el-checkbox :label="item.id">{{item.__path_label__ || item.label}}</el-checkbox>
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
  import OrganApi from "@/api/system/OrganApi";
  import RoleApi from "@/api/system/RoleApi";
  import UserApi from "@/api/system/UserApi";
  import FormFieldApi from "@/api/metadata/FormFieldApi";
  import {deepClone} from "@/utils";

  export default {
    name: "EMDataProviderModal",
    props: {
      multiple: {
        type: Boolean,
        default: false
      },
      isLeaf: {
        type: Boolean,
        default: true
      },
      formCode: {
        type: String,
        default: ''
      },
      dpList: {
        type: Array,
        default: () => []
      }
    },
    data() {
      return {
        loading: false,
        selectAll: false,
        tabItem: 'organ',
        containUnder: true,
        query: '',

        fieldList: [],
        selected: []
      }
    },
    mounted() {
      this.loadField();
    },
    methods: {
      loadField() {
        this.fieldList = []
        FormFieldApi.getFieldTree(this.formCode, 3).then(res => {
          this.fieldList = this.getTreeList(res.data.children || [])
        })
      },
      getTreeList(list, parent) {
        list.forEach(item => {
          const path_name = parent ? `${parent.__path_name__}.${item.column_name}` : item.column_name
          const path_label = parent ? `${parent.__path_label__}->${item.label}` : item.label
          Object.assign(item, {
            __path_name__: path_name,
            __path_label__: path_label
          })
          const sel = this.dpList.find(c => c.__field__.id === item.id)
          if (sel) {
            item.disabled = true
            this.selected.push(item)
          }
          if (item.children && item.children.length > 0) {
            this.getTreeList(item.children, item)
          }
        })
        return list
      },
      handleFilter() {
        this.$refs.fieldList.filter(this.query)
      },
      doTreeFilter(value, data) {
        if (!value) return true;
        return data.label.indexOf(value) !== -1 || data.column_name.indexOf(value) !== -1
      },
      addField(node) {
        const enabled = this.isLeaf ? node.isLeaf : true
        if (node.data && enabled) {
          if (this.multiple) {
            const index = this.selected.findIndex(e => e.id === node.data.id)
            if (index === -1) {
              this.selected.push(node.data)
              this.$set(node.data, 'disabled', true)
            }
          } else {
            this.selected = [node.data]
            this.$set(node.data, 'disabled', true)
          }
        }
      },
      removeSelected(item) {
        const index = this.selected.findIndex(e => e.id === item.id)
        this.selected.splice(index, 1)
        this.$set(item, 'disabled', false)
      },
      onPick() {
        const tree = this.$refs.fieldList
        const nodes = tree.getCheckedNodes()
        nodes.forEach(e => {
          this.$set(e, 'disabled', true)
          this.addField(tree.getNode(e))
        })
      },
      onUnPick() {
        const tree = this.$refs.fieldList
        const options = this.$refs.selected.children
        for (let i = 0; i < options.length; i++) {
          const checkbox = options[i].firstChild.__vue__
          const dataId = checkbox.isChecked ? checkbox.label : null
          const index = this.selected.findIndex(e => e.id === dataId)
          if (index > -1) {
            this.selected.splice(index, 1)
            const node = tree.getNode(dataId)
            if (node) {
              this.$set(node.data, 'disabled', false)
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
  .em-data-provider-picker {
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
