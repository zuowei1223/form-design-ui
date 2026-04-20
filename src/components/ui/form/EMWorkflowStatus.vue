<template>
  <el-tag
    effect="dark"
    :type="getType()"
  >
    {{ getStatusText() }}
  </el-tag>
</template>
<script>
import { WorkflowStatus } from "@/fx/data/Workflow";

export default {
  name: 'EMWorkflowStatus',
  props: {
    value: {
      type: String,
      default: ''
    }
  },
  data() {
    return {}
  },
  methods: {
    getStatusText() {
      const status = WorkflowStatus.find(e => e.value === this.value)
      return status && status.label || '草稿'
    },
    getType() {
      if (!this.value) {
        return 'info'
      }
      switch (this.value) {
        case "DRAFT":
          return 'info'
        case "WAITSIGN":
        case "PENDING":
          return 'primary'
        case "COMPLETED":
          return 'success'
        case "BACK":
        case "CALLBACK":
        case "TERMINATED":
          return 'danger'
      }
    },
    getMyStatusClass() {
      if (!this.value) {
        return 'default'
      }
      switch (this.value) {
        case "WAITSIGN":
        case "PENDING":
          return 'pending'
        case "COMPLETED":
          return 'success'
        case "DRAFT":
          return 'default'
        case "BACK":
        case "CALLBACK":
        case "TERMINATED":
          return 'error'
      }
    }
  }
}
</script>
<style lang="less">
  .em-workflow-status {
    &.default {
      color: inherit;
    }

    &.pending {
      color: #409eff;
    }

    &.success {
      color: #67c23a;
    }

    &.error {
      color: #f56c6c;
    }
  }
</style>
