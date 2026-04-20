<template>
  <el-table-column
    :label="drawingGrid.actionColumn.actionTitle"
    :width="drawingGrid.actionColumn.actionWidth || 100"
    :fixed="isColumnFixed(drawingGrid.actionColumn.actionFixed)"
    header-align="center"
    align="center"
    class-name="action-column"
  >
    <div>
      <template v-for="(btn, index) in drawingGrid.actionColumn.items">
        <el-button
          :key="index"
          :type="drawingGrid.actionColumn.actionType || 'text'"
          size="mini"
          @click.stop=""
        >
          {{ btn.name }}
        </el-button>
      </template>
    </div>
  </el-table-column>
</template>

<script>
export default {
  name: "BemActionColumn",
  props: {
    drawingGrid: {
      type: Object,
      required: true
    }
  },
  data() {
    return {}
  },
  computed: {
    items() {
      return this.option.items || []
    },
    maxCount() {
      return this.option.maxWebShownActionCount !== undefined && this.option.maxWebShownActionCount >= 0 ? this.option.maxWebShownActionCount : 10;
    }
  },
  methods: {
    getColumnHeaderAlign(column) {
      return column.__field__ && column.__field__.type === 'BOOLEAN' || this.isWorkflowStatusColumn(column) || this.isAuditStatusColumn(column) ? 'center' : (column.titleAlign || 'left')
    },
    isWorkflowStatusColumn(column) {
      return column.__field__.type === 'WORKFLOW' || column.__field__.__path_name__ === 'workflow.status' || column.__field__.__path_name__ === 'workflow_id.status'
    },
    isAuditStatusColumn(column) {
      return column.dataKey && column.dataKey.endsWith('auditorId')
    },
    getColumnWidth(column, defaultWidth) {
      return column.flex === true ? null : (column.width ? column.width : defaultWidth);
    },
    isColumnFixed(fixed) {
      switch (fixed) {
        case 'left':
        case 'right':
          return fixed
        default:
          return false
      }
    }
  }
}
</script>

<style lang="scss">
  .vc-table-pc.deep-design {
    .el-table {
      .el-table__fixed,
      .el-table__fixed-left,
      .el-table__fixed-right {
        td {
          border-bottom: 0;
        }
      }
    }
  }
</style>
