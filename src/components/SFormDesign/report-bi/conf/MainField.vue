<template>
  <div v-bind="$attrs" style="width: 100%; height: 100%;" v-on="$listeners">
    <div class="search-box">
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
import mixins from "./mixins";

export default {
  name: 'EMPrintFieldTree',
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
      new FormFieldApi(null).getFieldTree(this.entity.form.code, 3).then(res => {
        this.tableData = this.getTreeList(res.data.children || [])
      })
    },
    getTreeList(list, parent) {
      const that = this
      list.forEach(item => {
        const path_name = parent ? `${parent.__path_name__}.${item.column_name}` : item.column_name
        const path_label = parent ? `${parent.__path_label__}->${item.label}` : item.label
        Object.assign(item, {
          __path_name__: path_name,
          __path_label__: path_label,
          icon: this.getIcon(item)
        })
        that.allTableData.push(item)
        if (item.children && item.children.length > 0) {
          item.disabled = true
          this.getTreeList(item.children, item)
        } else if (item.column_type === 'Association' || item.column_type === 'Composite') {
          item.disabled = true
        }
      })
      return list
    },
    onNodeCheck(data, { checkedKeys }) {
      const isChecked = checkedKeys.findIndex(x => x === data.id) !== -1
      this.getJoinTables(data, false).then(joinTables => {
        this.$emit('checked', data, joinTables, isChecked, false)
      })
    }
  }
}
</script>
<style lang="scss" scoped>
  .search-box {
    width: 100%;
    height: 28px;
    padding: 0;
  }

  .field-tree {
    height: calc(100% - 28px);
    padding: 0;
    overflow-x: hidden;
  }

  .custom-tree-node {
    svg {
      height: 14px;
      width: 20px;
    }
  }
</style>
