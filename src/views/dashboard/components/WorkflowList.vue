<template>
  <div class="workflow-list">
    <el-dialog
      title="工作流列表"
      :visible.sync="visible"
      width="600px"
      @close="handleClose"
    >
      <el-table :data="workflowList" style="width: 100%">
        <el-table-column prop="name" label="工作流名称" width="180" />
        <el-table-column prop="code" label="工作流编码" width="180" />
        <el-table-column prop="description" label="工作流描述" />
        <el-table-column label="操作" width="100">
          <template slot-scope="scope">
            <el-button type="primary" size="small" @click="handleSelect(scope.row)">选择</el-button>
          </template>
        </el-table-column>
      </el-table>
      <span slot="footer" class="dialog-footer">
        <el-button @click="handleClose">关闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'WorkflowList',
  props: {
    visible: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      workflowList: [
        { id: '1', name: '请假流程', code: 'WF_001', description: '员工请假审批流程' },
        { id: '2', name: '报销流程', code: 'WF_002', description: '费用报销审批流程' }
      ]
    };
  },
  methods: {
    handleClose() {
      this.$emit('update:visible', false);
      this.$emit('close');
    },
    handleSelect(row) {
      // console.log('选择工作流:', row);
      this.$emit('select', row);
      this.handleClose();
    }
  }
};
</script>

<style scoped>
.workflow-list {
  width: 100%;
}
</style>
