<template>
  <div class="form-field-edit">
    <el-dialog
      title="编辑表单字段"
      :visible.sync="visible"
      width="500px"
      @close="handleClose"
    >
      <el-form :model="form" label-width="80px">
        <el-form-item label="字段名称">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="字段编码">
          <el-input v-model="form.code" />
        </el-form-item>
        <el-form-item label="字段类型">
          <el-select v-model="form.type">
            <el-option label="文本" value="TEXT" />
            <el-option label="数字" value="NUMBER" />
            <el-option label="日期" value="DATE" />
            <el-option label="下拉框" value="SELECT" />
          </el-select>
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
  name: 'FormFieldEdit',
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    field: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      form: {
        name: '',
        code: '',
        type: 'TEXT'
      }
    };
  },
  watch: {
    field(newValue) {
      if (newValue) {
        this.form = { ...newValue };
      }
    }
  },
  methods: {
    handleClose() {
      this.$emit('update:visible', false);
      this.$emit('close');
    },
    handleSave() {
      // console.log('保存字段:', this.form);
      this.$emit('save', this.form);
      this.handleClose();
    }
  }
};
</script>

<style scoped>
.form-field-edit {
  width: 100%;
}
</style>
