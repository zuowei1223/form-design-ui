<template>
  <div v-if="!!drawingGrid" v-bind="$attrs" class="my-tb-grid-selector" v-on="$listeners">
    <div v-if="isLoaded" class="selector-container">
      <div class="center">
        <div class="center-body">
          <EMGridSelectorHeader
            :form-code="formConf.formCode"
            :columns="drawingGrid.columns"
            :title="drawingGrid.__associate_form__.form.name"
            :conf="drawingGrid.toolbar"
            @tb-click="handleTbClick"
            @tb-change="handleTbChange"
          />
          <div ref="DTMain" class="my-main" :style="{height: mainBodyHeight}">
            <div v-if="hasLeftLayout" class="dt-left" :style="{width: leftLayoutStyle.width + 'px', height: '100%'}">
              <EMTreeFilter :conf="leftLayoutConf" :form-conf="formConf" :form-code="formCode" @change="onChangeFilter" />
            </div>
            <div class="my-table" style="flex: 1;">
              <el-table
                :ref="elMyTable"
                :key="elMyTableKey"
                v-loading="tableLoading"
                element-loading-background="rgba(0, 0, 0, 0.2)"
                :data="filterTableData"
                :show-header="!!drawingGrid.theme.hasHeader"
                :row-key="drawingGrid.primaryKey"
                :default-expand-all="isTreeExpand"
                :tree-props="treeProps"
                :indent="drawingGrid.tree.indent || 16"
                size="mini"
                class="nowrap"
                :row-style="tableRowStyle"
                border
                :height="tableHeight"
                :class="['selector-table', 'nowrap']"
                style="width: 100%;"
                @row-click="handleRowClick"
                @select="handleSelection"
                @selection-change="handleSelectionChange"
              >
                <EMTableEmpty slot="empty" />
                <template v-if="drawingGrid.selection && drawingGrid.selection.visible === true">
                  <el-table-column
                    v-if="drawingGrid.selection.mode === 'multiple' && !drawingGrid.tree.isTree"
                    type="selection"
                    :width="40"
                    :fixed="isLockLeft ? 'left' : false"
                    header-align="center"
                    align="center"
                    style=""
                  />
                  <el-table-column v-else label="" type="selection" :width="40" :fixed="isLockLeft ? 'left' : false">
                    <template slot-scope="scope">
                      <el-radio v-model="selectRadio" :label="scope.row.id" class="el-table-radio" @change="handleSelected(scope.row)" />
                    </template>
                  </el-table-column>
                </template>
                <el-table-column v-if="drawingGrid.hasRowNumber" type="index" :fixed="isLockLeft ? 'left' : false" label="#" header-align="center" align="right" />
                <template v-for="(column) in drawingGrid.items">
                  <el-table-column
                    v-if="isTreeColumn(column)"
                    :key="column.dataKey"
                    :column-key="column.dataKey"
                    :prop="column.dataKey"
                    :label="column.title"
                    :resizable="column.resizable"
                    :header-align="column.titleAlign"
                    :align="column.align"
                    :fixed="isColumnFixed(column.lock)"
                    file-icon="el-icon-document"
                    folder-icon="el-icon-folder"
                    :width="getColumnWidth(column, 150)"
                    show-overflow-tooltip
                  >
                    <template slot-scope="scope">
                      <span v-if="(!scope.row.children || scope.row.children.length === 0) && scope.row.level===0" class="el-table-tree-expand" />
                      <i :class="[getTreeIcon(scope, column), 'el-table-tree-icon']" />
                      <span class="el-table-tree-title">{{ getColumnValue(scope, column) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column
                    v-else-if="column.isGrouper"
                    :key="column.dataKey"
                    :label="column.title"
                    :header-align="column.titleAlign"
                    label-class-name="group-header"
                  >
                    <el-table-column
                      v-for="subColumn in column.items"
                      :key="subColumn.dataKey"
                      :column-key="subColumn.dataKey"
                      :prop="subColumn.dataKey"
                      :label="subColumn.title"
                      :resizable="subColumn.resizable"
                      :sortable="subColumn.sortable"
                      :header-align="subColumn.titleAlign"
                      :align="subColumn.align"
                      :fixed="false"
                      :width="getColumnWidth(subColumn, 100)"
                      show-overflow-tooltip
                    >
                      <template slot="header">
                        <span class="name">{{ getColumnLabel(column) }}</span>
                        <EMColumnFilter
                          :form-code="formCode"
                          :form-conf="formConf"
                          :page="page"
                          :column="subColumn"
                          :property="subColumn.dataKey"
                          :filter-instance="filterInstance"
                          @filter="onColumnFilterChange"
                        />
                      </template>
                      <template slot-scope="scope">
                        <el-link
                          v-if="subColumn.link && subColumn.link.isLink === true"
                          type="primary"
                          :underline="false"
                          @click="handleShowDetail(scope, subColumn)"
                        >
                          <template v-if="isWorkflowStatusColumn(subColumn)">
                            <EMWorkflowStatus type="span" :value="scope.row['workflow.status']" />
                          </template>
                          <span v-else>{{ getColumnValue(scope, subColumn) }}</span>
                        </el-link>
                        <template v-else-if="isWorkflowStatusColumn(subColumn)">
                          <EMWorkflowStatus type="span" :value="scope.row['workflow.status']" />
                        </template>
                        <span v-else v-html="getColumnValue(scope, subColumn)">&nbsp;</span>
                      </template>
                    </el-table-column>
                  </el-table-column>
                  <el-table-column
                    v-else
                    :key="column.dataKey"
                    :column-key="column.dataKey"
                    :prop="column.dataKey"
                    :label="column.title"
                    :resizable="column.resizable"
                    :sortable="column.sortable"
                    :header-align="column.titleAlign"
                    :align="column.align"
                    :fixed="isColumnFixed(column.lock)"
                    :width="getColumnWidth(column, 150)"
                    show-overflow-tooltip
                  >
                    <template slot="header">
                      <span class="name">{{ getColumnLabel(column) }}</span>
                      <EMColumnFilter
                        :form-code="formCode"
                        :form-conf="formConf"
                        :page="page"
                        :column="column"
                        :property="column.dataKey"
                        :filter-instance="filterInstance"
                        @filter="onColumnFilterChange"
                      />
                    </template>
                    <template slot-scope="scope">
                      <el-link
                        v-if="column.link && column.link.isLink === true"
                        type="primary"
                        :underline="false"
                        @click="handleShowDetail(scope, column)"
                      >
                        <template v-if="isWorkflowStatusColumn(column)">
                          <EMWorkflowStatus type="span" :value="scope.row['workflow.status']" />
                        </template>
                        <span v-else>{{ getColumnValue(scope, column) }}</span>
                      </el-link>
                      <template v-else-if="isWorkflowStatusColumn(column)">
                        <EMWorkflowStatus type="span" :value="scope.row['workflow.status']" />
                      </template>
                      <span v-else v-html="getColumnValue(scope, column)">&nbsp;</span>
                    </template>
                  </el-table-column>
                </template>
              </el-table>
              <EmPagination
                v-if="page && page.pagination === true"
                :form-code="formCode"
                :page="page"
                :pagingbar="drawingGrid.pagingbar"
                :list="tableData"
                @change="loadData"
              />
            </div>
          </div>
        </div>
      </div>
      <div v-if="item.selected.visible" class="selected" :style="selectedStyle">
        <div v-if="drawingGrid.toolbar && drawingGrid.toolbar.visible" class="dt-selector dt-term-batch clearfix">
          <div class="dt-term-item clearfix">
            <div style="float: left; display: flex">
              <el-button size="mini" type="default" @click="onRemoveSelected">删除</el-button>
            </div>
          </div>
        </div>
        <el-table
          ref="elSelectedTable"
          :data="selectedTableData"
          :show-header="!!drawingGrid.theme.hasHeader"
          :row-key="drawingGrid.primaryKey"
          size="mini"
          class="nowrap"
          border
          :height="mainBodyHeight"
          :class="['selector-table', 'nowrap']"
          style="width: 100%;"
          @selection-change="handleSelectionChange"
        >
          <template v-if="drawingGrid.selection && drawingGrid.selection.visible === true">
            <el-table-column
              v-if="drawingGrid.selection.mode === 'multiple' && !drawingGrid.tree.isTree"
              type="selection"
              :width="40"
              :fixed="isLockLeft ? 'left' : false"
              header-align="center"
              align="center"
              style=""
            />
            <el-table-column v-else label="" type="selection" :width="40" :fixed="isLockLeft ? 'left' : false">
              <template slot-scope="scope">
                <el-radio v-model="selectRadio" :label="scope.row.id" class="el-table-radio" @change="handleSelected(scope.row)" />
              </template>
            </el-table-column>
          </template>
          <template v-for="(column) in selectedColumns">
            <el-table-column
              v-if="!!column.dataKey"
              :key="column.dataKey"
              :column-key="column.dataKey"
              :prop="column.dataKey"
              :label="column.title"
              :resizable="column.resizable"
              :sortable="column.sortable"
              :header-align="column.titleAlign"
              :align="column.align"
              :fixed="isColumnFixed(column.lock)"
              :width="getColumnWidth(column, 150)"
              show-overflow-tooltip
            >
              <template slot-scope="scope">
                <EMWorkflowStatus v-if="isWorkflowStatusColumn(column)" type="span" :value="scope.row['workflow.status']" />
                <span v-else>{{ getColumnValue(scope, column) }}</span>
              </template>
            </el-table-column>
          </template>
        </el-table>
      </div>
    </div>
    <!--<EMImport v-if="impVisible" :visible.sync="impVisible" :form-code="formCode" @upload="handleImportExcel" />-->
  </div>
</template>
<script>
import { buildClientTree } from "@/fx/data/Tree";
import EMBaseGrid from "./js/EMBaseGrid";
import QueryObjectApi from "@/api/object/QueryObjectApi";
import EMGridSelectorHeader from "./EMGridSelectorHeader";
import EmPagination from "@/views/components/EmPagination";

export default {
  name: "EMGridSelector",
  components: {
    EmPagination,
    EMGridSelectorHeader
  },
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
      formCode: undefined,
      isLoaded: false,

      isDetailGrid: true,
      drawingGrid: null,

      hasLeftLayout: false,
      leftLayoutConf: null,
      leftLayoutStyle: {
        width: 0
      },

      filterTableData: [],

      isGrid: true,
      isLockLeft: false,
      tableData: [],
      selectedTableData: []
    }
  },
  computed: {
    mainBodyHeight() {
      if (this.item.height && this.item.heightUnit) {
        return `${this.item.height}${this.item.heightUnit}`
      }
      return '50vh'
    },
    tableHeight() {
      return this.page && this.page.pagination === true ? `calc(${this.mainBodyHeight} - 32px)` : '100%'
    },
    selectedStyle() {
      const width = this.item.selected.width || 200
      const widthUnit = this.item.selected.widthUnit || 'px'
      return {
        width: `${width}${widthUnit}`
      }
    },
    selectedColumns() {
      const columns = []
      if (this.drawingGrid.selected.visible) {
        const colNs = this.drawingGrid.selected.columns
        this.drawingGrid.__config__.children.forEach(e => {
          if (e.hidden !== true && e.dataKey && e.__field__ && colNs.indexOf(e.__field__.__path_name__) !== -1) {
            columns.push(e)
          }
        })
      }
      return columns
    }
  },
  mounted() {
    console.log("EMGridSelector mounted");
    this.elMyTableKey = new Date().getTime()
    this.onInitPage()
  },
  methods: {
    onInitPage() {
      const vm = this
      vm.drawingGrid = vm.item
      vm.formCode = vm.drawingGrid.__associate_form__.form.code
      // vm.page.isProjectFilter = vm.isProjectHome = vm.$route.meta.isProjectHome
      // vm.projectId = vm.$route.meta.isProjectHome ? vm.$route.params.projectId : null
      // vm.page.projectId = vm.projectId;
      vm.drawingGrid.columns = []
      const columns = vm.drawingGrid.__config__ && vm.drawingGrid.__config__.children || []
      const renewColumns = []
      columns.forEach(col => {
        // vm.getColumnOptionField(col)
        const type = col.__field__ && col.__field__.type || ""
        switch (type) {
          case "BOOLEAN":
          case "SELECT":
          case "RADIO":
          case "CHECKBOX":
            if (!col.__field__.isDict) {
              renewColumns.push(col)
            }
        }
        if (col.dataKey && col.hidden !== true) {
          col.dataKey = vm.getColumnKey(col)
          vm.isLockLeft = vm.isLockLeft || (col.lock === 'left')
          if (!!col.dataKey && col.dataKey.indexOf(".") > 0) {
            vm.page.fetchFields.push(col.dataKey)
          }
        }
        vm.drawingGrid.columns.push(col)
      })
      vm.getColumnOptions(renewColumns).then(res => {
        vm.drawingGrid.items = vm.getGroupColumnItems();
        if (Array.isArray(vm.drawingGrid.sorts)) {
          vm.drawingGrid.sorts.forEach(o => {
            vm.page.searchInfo.defaultOrders.push({
              prop: o.prop,
              order: o.order
            })
          })
        }
        // 准备分页器
        if (vm.drawingGrid.pagingbar && vm.drawingGrid.pagingbar.visible === true) {
          // const pageSize = vm.drawingGrid.pagingbar.pageSize;
          Object.assign(vm.page, {
            pagination: true,
            start: 0,
            pageSize: vm.pageSize,
            currentPage: 0,
            totalRows: 0
          })
        }
        if (vm.drawingGrid.tree.isTree) {
          vm.page.isTree = true
          vm.page.tree = vm.drawingGrid.tree.treeProps
        }
        if (vm.drawingGrid.treeFilter && vm.drawingGrid.treeFilter.visible) {
          vm.hasLeftLayout = true
          vm.leftLayoutConf = vm.drawingGrid.treeFilter
          vm.leftLayoutStyle = {
            width: vm.leftLayoutConf.width || 200
          }
        }
        // 查询条件
        const params = vm.buildDefaultFilters(vm.drawingGrid.queryParams)
        vm.page.searchInfo.orFilters.push(...params.orFilters)
        vm.page.searchInfo.filters.push(...params.andFilter)
        vm.page.fetchFields.push(...params.fetchFields)
        // map data
        vm.mapTableData = {}
        vm.getAllDataColumns().forEach(column => {
          vm.mapTableData[column.dataKey] = []
        })
        vm.isLoaded = true
        // 查询数据
        const ds = vm.drawingGrid.dataSource
        if (ds.isCustom && ds.view) {
          if (ds.view.code) {
            vm.executeScript(ds.view.code)
          } else {
            vm.$message.error('新建状态明细表初始化函数没有可执行代码')
          }
        } else {
          // 加载表格数据
          vm.loadData()
        }
      })
    },
    loadData() {
      const vm = this
      vm.tableLoading = true
      vm.selected = vm.selectRadio = null
      vm.selection = []
      vm.tableData = []
      vm.filterTableData = vm.tableData
      vm.setMapTableData(vm.tableData)
      QueryObjectApi.queryList(vm.formCode, vm.page).then(res => {
        if (res.data.success === true) {
          // 加载成功
          this.page.totalRows = res.data.totalRows || 0
          const treeDef = vm.drawingGrid.tree
          if (treeDef.isTree && !treeDef.treeProps.isServerTree) {
            vm.tableData = buildClientTree(treeDef.treeProps, res.data.rows || [])
          } else {
            vm.tableData = res.data.rows || []
          }
          vm.onFetchData(vm.tableData)
          vm.doLayoutTable()
        } else {
          vm.$error(res.data.errorCode, res.data.errorMessage, '查询数据')
        }
        vm.tableLoading = false
        vm.$nextTick(() => {
          vm.setMapTableData(vm.tableData)
          vm.filterTableData = vm.tableData
        })
      }).catch(() => {
        vm.tableLoading = false
        vm.$nextTick(() => {
          vm.setMapTableData(vm.tableData)
          vm.filterTableData = vm.tableData
        })
      })
    },
    onChangeFilter(values) {
      const vm = this
      const filterConf = vm.drawingGrid.treeFilter
      if (filterConf && filterConf.isFilterTree) {
        if (values && !Array.isArray(values)) {
          values = [values]
        }
        values.forEach(val => {
          const index = vm.page.searchInfo.filters.find(e => e.field === val.field)
          vm.page.searchInfo.filters.splice(index, 1, val)
          if (vm.page.fetchFields.indexOf(val.field) === -1) {
            vm.page.fetchFields.push(val.field)
          }
        })
        vm.loadData()
      }
    },
    /**
     * 勾选数据行的 Checkbox 时触发的事件
     * @param selection
     * @param row
     */
    handleSelection(selection, row) {
      const index = this.selectedTableData.findIndex(e => e.id === row.id)
      if (index === -1) {
        this.selectedTableData.push(row)
      } else {
        this.selectedTableData.splice(index, 1)
      }
    },
    /**
     * 点击数据行触发的事件
     * @param row
     * @param column
     * @param event
     */
    handleRowClick(row, column, event) {
      if (this.drawingGrid.selection.selectOnClickRow === true) {
        EMBaseGrid.methods.handleRowClick.call(this, ...arguments)
        const index = this.selectedTableData.findIndex(e => e.id === row.id)
        if (index === -1) {
          this.selectedTableData.push(row)
        } else {
          this.selectedTableData.splice(index, 1)
        }
      }
    },
    handleAdd(selection) {
      if (selection && Array.isArray(selection)) {
        selection.forEach(item => {
          const index = this.selectedTableData.findIndex(e => e.id === item.id)
          if (index === -1) {
            this.selectedTableData.push(item)
          }
        })
      }
    },
    onRemoveSelected() {
      if (this.selection && Array.isArray(this.selection)) {
        this.selection.forEach(sel => {
          const index = this.selectedTableData.findIndex(e => sel.id === e.id)
          this.selectedTableData.splice(index, 1)
        })
      }
    },
    onChangeDetail(code, scope) {
      try {
        this.scope = scope
        const func = new Function(code)
        func.apply(this)
      } catch (e) {
        console.error(code, e)
      }
    },
    handleTbClick(command, item) {
      switch (command) {
        case 'select':
          this.handleAdd(this.selection, command, item)
          break
        case 'refresh':
          this.loadData()
          break
        default:
          this.handleCustomAction({
            selection: this.selection,
            command,
            item,
            type: 'execute'
          })
          break
      }
    },
    getSelectorData() {
      return this.item.selected.visible ? this.selectedTableData : this.selection
    }
  }
}
</script>
<style lang="scss" scoped>
  .my-tb-grid-selector {
    padding: 0;
    width: 100%;

    .selector-container {
      position: relative;
      display: flex;
      width: 100%;

      .selected {
        position: relative;
        padding-left: 5px;
      }

      .center {
        flex: 1;
        position: relative;
        overflow: hidden;

        .center-body {
          overflow: hidden;
        }

        .my-main {
          width: 100%;
          overflow: hidden;
          position: relative;
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: center;

          .my-table {
            flex: 1;
            height: 100%;
            overflow: hidden;
          }
        }
      }
    }

    ::v-deep .el-table {
      &.selector-table {
        .group-header {
          height: 22px;
          padding: 0 5px;
        }

        .caret-wrapper {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          height: 26px;
          width: 24px;
          vertical-align: middle;
          cursor: pointer;
          overflow: initial;
          position: relative;
        }

        .sort-caret {
          &.ascending {
            top: 2px;
          }

          &.descending {
            bottom: 2px;
          }
        }
      }
    }
  }
</style>
