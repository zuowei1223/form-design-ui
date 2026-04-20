<template>
  <div v-if="!!drawingGrid" class="em-tree-wrap" v-bind="$attrs" v-on="$listeners">
    <el-tree
      ref="myTree"
      :data="tableData"
      :node-key="drawingGrid.treeProps.idField"
      :check-strictly="!!drawingGrid.checkStrictly"
      :show-checkbox="!!drawingGrid.checkable"
      :default-expand-all="!!drawingGrid.treeProps.isExpandAll"
      :check-on-click-node="true"
      :expand-on-click-node="false"
      style="min-height: 20vh;"
    >
      <span slot-scope="{ node, data }" class="custom-tree-node">
        <span>{{ getTreeValue(node, data) }}</span>
      </span>
    </el-tree>
  </div>
</template>
<script>
import { buildClientTree } from "@/fx/data/Tree";
import EMBaseGrid from "@/components/ui/comp/js/EMBaseGrid";
import QueryObjectApi from "@/api/object/QueryObjectApi";

export default {
  name: "EMTree",
  components: {},
  mixins: [EMBaseGrid],
  props: {
    item: {
      type: Object,
      required: true
    },
    config: {
      type: Object,
      required: true
    },
    formConf: {
      type: Object,
      required: true
    },
    entity: {
      type: Object,
      required: false
    }
  },
  data() {
    return {
      isLoaded: false,
      formCode: undefined,
      drawingGrid: null,
      isTree: true,
      tableData: [],
      selectedTableData: []
    }
  },
  mounted() {
    this.onInitPage()
  },
  methods: {
    onInitPage() {
      this.drawingGrid = this.item
      this.formCode = this.drawingGrid.__associate_form__.form.code

      // 准备查询条件
      this.page.isTree = true
      this.page.tree = this.drawingGrid.treeProps
      const params = this.buildDefaultFilters(this.drawingGrid.queryParams)
      this.page.searchInfo.orFilters.push(...params.orFilters)
      this.page.searchInfo.filters.push(...params.andFilter)
      this.page.fetchFields.push(...params.fetchFields)
      if (Array.isArray(this.drawingGrid.sorts)) {
        this.drawingGrid.sorts.forEach(o => {
          this.page.searchInfo.defaultOrders.push({
            prop: o.prop,
            order: o.order
          })
        })
      }
      // 加载表格数据
      this.loadData()
    },
    loadData() {
      const that = this
      that.selected = that.selectRadio = null
      that.selection = []
      QueryObjectApi.queryList(this.formCode, this.page).then(res => {
        if (res.data.success === true) {
          // 加载成功
          this.page.totalRows = res.data.totalRows || 0
          if (this.drawingGrid.treeProps.isServerTree) {
            this.tableData = buildClientTree(this.drawingGrid.treeProps, res.data.rows || [])
          } else {
            this.tableData = res.data.rows || []
          }
        } else {
          this.$error(res.data.errorCode, res.data.errorMessage, '查询数据')
        }
      })
    },
    getTreeValue(node, data) {
      return data && data[this.drawingGrid.treeProps.treeField] || '树节点'
    },
    getSelectorData() {
      const treeObj = this.$refs['myTree']
      return this.item.selectable ? treeObj.getCheckedNodes() : this.tableData
    },
    getCheckedNodes(leafOnly = false, includeHalfChecked = false) {
      const treeObj = this.$refs['myTree']
      return treeObj.getCheckedNodes(leafOnly, includeHalfChecked)
    }
  }
}
</script>
