<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    custom-class="engine-uxcore-dialog"
    width="800px"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="engine-uxcore-dialog-header">
      <div class="engine-uxcore-dialog-title">设置报表字段</div>
    </div>
    <div v-if="isLoaded" class="engine-uxcore-dialog-content" style="padding: 10px;height: 60vh; overflow-y: auto;">
      <div class="search-box" style="display: flex; padding: 5px 10px;">
        <el-select
          v-model="selectedForm"
          size="mini"
          clearable
          filterable
          value-key="id"
          style="width: 300px;"
          @change="onChangeForm"
        >
          <el-option v-for="form in formList" :key="form.id" :label="form.name" :value="form">
            <span style="float: left">{{ form.name }}</span>
            <span style="float: right; color: #8492a6; font-size: 13px">{{ form.code }}</span>
          </el-option>
        </el-select>
        <el-input v-model="search" size="mini" style="padding-left: 10px; width: 400px;">
          <el-button slot="append" icon="el-icon-search" size="mini" />
        </el-input>
      </div>
      <div v-if="field" style="padding: 5px 10px;">{{ field && field.label || "" }} =</div>
      <div class="field-tree" style="height: calc(100% - 70px);">
        <el-scrollbar style="height: 100%;">
          <el-tree
            ref="tree"
            :data="filterData"
            node-key="id"
            highlight-current
            :default-expand-all="false"
            check-strictly
            show-checkbox
            @check="onNodeCheck"
          >
            <span slot-scope="{ node, data }" class="custom-tree-node">
              <svg-icon :icon-class="data.icon" class-name="ve-svgicon" />
              <span class="text">{{ data.label }}({{ data.column_name }})</span>
            </span>
          </el-tree>
        </el-scrollbar>
      </div>
    </div>
    <div class="engine-uxcore-dialog-footer">
      <el-button type="primary" @click="onConfirm">确定</el-button>
      <el-button type="default" @click="onClose">取消</el-button>
    </div>
  </el-dialog>
</template>
<script>
import { FormFieldApi } from "@/api/metadata/FormFieldApi";

export default {
  name: 'EMReportFieldMapper',
  props: {
    entity: {
      type: Object,
      default: () => {
      }
    },
    formList: {
      type: Array,
      default: () => []
    },
    field: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      isLoaded: false,
      search: '',
      selectedForm: null,
      tableData: [],
      allTableData: []
    }
  },
  computed: {
    filterData() {
      const search = this.search && this.search.trim().toLowerCase()
      if (search) {
        return this.tableData.filter(e => e.name.toLowerCase().indexOf(search) !== -1 || e.label.toLowerCase().indexOf(search) !== -1)
      }
      return this.tableData
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      // 明细表
      const that = this
      that.tableData = []
      const formId = that.entity.form && that.entity.form.id || ""
      if (formId) {
        that.selectedForm = that.formList.find(e => e.id === formId)
      }
      that.isLoaded = true
      if (that.selectedForm && that.selectedForm.id) {
        new FormFieldApi(null).getFieldTree(that.selectedForm.id, 3).then(res => {
          that.tableData = that.getTreeList(res.data.children || [])
          if (that.field && that.field.refField && that.field.refField.id) {
            that.$refs.tree.setCheckedKeys([that.field.refField.id])
          }
        })
      }
    },
    onChangeForm() {
      this.tableData = []
      const formId = this.selectedForm && this.selectedForm.id
      new FormFieldApi().getFieldTree(formId, 3).then(res => {
        this.tableData = this.getTreeList(res.data.children || [], null, this.selectedForm.code)
      })
    },
    getTreeList(list, parent, detail_code) {
      const that = this
      list.forEach(item => {
        const path_name = parent ? `${parent.__path_name__}.${item.column_name}` : item.column_name
        const path_label = parent ? `${parent.__path_label__}->${item.label}` : item.label
        Object.assign(item, {
          detail_code: detail_code,
          __path_name__: path_name,
          __path_label__: path_label,
          icon: this.getIcon(item)
        })
        that.allTableData.push(item)
        if (item.children && item.children.length > 0) {
          this.getTreeList(item.children, item, detail_code)
        }
      })
      return list
    },
    onNodeCheck(data, { checkedKeys }) {
      const isChecked = checkedKeys.findIndex(x => x === data.id) !== -1
      if (isChecked) {
        this.$refs.tree.setCheckedKeys([data.id])
      }
    },
    onConfirm() {
      const selection = this.$refs.tree.getCheckedNodes()
      if (selection.length > 0) {
        this.$emit('select', selection[selection.length - 1])
        this.onClose()
      } else {
        this.$message.error('请选择一条数据')
      }
    },
    onClose() {
      this.$emit('update:visible', false)
    },
    getIcon(item) {
      let icon = 'fm-textfield'
      switch (item.type) {
        case "CODE":
        case "TEXT":
        case "TEXTAREA":
          icon = 'fm-textfield'
          break
        case "NUMBER":
        case "CURRENCY":
        case "CURRENCYW":
        case "PERCENTAGE":
          icon = 'number'
          break
        case "DATE":
        case "DATETIME":
          icon = 'date'
          break
        case 'SELECT':
        case 'DICT':
        case 'CHECKBOX':
          icon = 'checkbox'
          break
        case 'RADIO':
        case 'BOOLEAN':
          icon = 'radio'
          break
        case 'USER':
        case 'ROLE':
          icon = 'user'
          break
        case 'ORGAN':
          icon = 'department'
          break
        case 'PROJECT':
        case 'CUSTOMER':
        case 'CONTRACT':
        case 'PICTURE':
        case 'FILE':
        case 'ATTACHMENT':
        case 'WORKFLOW':
        case 'ASSOCIATION':
          // 关联单据对象
          icon = 'associate'
          break
        default:
          break
      }
      return icon
    }
  }
}
</script>
<style lang="scss" scoped>
  .details-content {
    width: 100%;
    height: 100%;

    .search-box {
      width: 100%;
      height: 60px;
      padding: 0;
    }

    .field-tree {
      height: calc(100% - 60px);
      padding: 0;
      overflow-x: hidden;
    }

    .custom-tree-node {
      svg {
        height: 14px;
        width: 20px;
      }
    }
  }
</style>
