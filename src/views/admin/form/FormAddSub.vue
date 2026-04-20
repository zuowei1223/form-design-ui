<template>
  <div class="form-add-sub">
    <el-dialog
      title="添加子表单"
      :visible.sync="visible"
      width="500px"
      @close="handleClose"
    >
      <el-form :model="form" label-width="80px">
        <el-form-item label="子表单名称">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="子表单编码">
          <el-input v-model="form.code" />
        </el-form-item>
        <el-form-item label="子表单描述">
          <el-input v-model="form.description" type="textarea" />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="handleClose">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'FormAddSub',
  props: {
    visible: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      form: {
        name: '',
        code: '',
        description: ''
      }
    };
  },
  methods: {
    handleClose() {
      this.$emit('update:visible', false);
      this.$emit('close');
    },
    handleSave() {
      // console.log('保存子表单:', this.form);
      this.handleClose();
    }
  }
};
</script>

<style scoped>
.form-add-sub {
  width: 100%;
}
</style>
