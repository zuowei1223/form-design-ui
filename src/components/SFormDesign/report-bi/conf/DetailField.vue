<template>
  <div v-bind="$attrs" class="details-content" v-on="$listeners">
    <div class="search-box">
      <el-select v-model="associateForm" size="mini" clearable style="padding: 2px 0; width: 100%;" @change="onChangeForm">
        <el-option v-for="item in associateList" :key="item.id" :label="item.form.name" :value="item.form.code">
          <span style="float: left">{{ item.form.name }}</span>
          <span style="float: right; color: #8492a6; font-size: 13px">{{ item.form.code }}</span>
        </el-option>
      </el-select>
      <el-input v-model="search" size="mini">
        <el-button slot="append" icon="el-icon-search" size="mini" />
      </el-input>
    </div>
    <div class="field-tree">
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
</template>
<script>
import { FormFieldApi } from "@/api/metadata/FormFieldApi";
import mixins from "./mixins"

export default {
  name: 'EMPrintDetailTree',
  mixins: [mixins],
  props: {
    entity: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      search: '',
      associateForm: null,
      associateList: [],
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
      this.tableData = []
      this.associateList = []
      this.$request.post(`/form/associate/query?parent.id=${this.entity.form.id}`, {}, { pagination: false }).then(res => {
        this.associateList = res.data.rows || []
      })
    },
    onChangeForm(val) {
      this.tableData = []
      new FormFieldApi(val).getFieldTree(val, 1).then(res => {
        this.tableData = this.getTreeList(res.data.children || [], null, val)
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
          item.disabled = true
          this.getTreeList(item.children, item, detail_code)
        } else if (item.column_type === 'Association' || item.column_type === 'Composite') {
          item.disabled = true
        }
      })
      return list
    },
    onNodeCheck(data, { checkedKeys }) {
      const isChecked = checkedKeys.findIndex(x => x === data.id) !== -1
      this.getJoinTables(data, true).then(joinTables => {
        this.$emit('checked', data, joinTables, isChecked, true)
      })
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
