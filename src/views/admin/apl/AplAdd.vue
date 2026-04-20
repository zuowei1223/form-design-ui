<template>
  <div class="apl-add">
    <el-dialog
      title="添加应用"
      :visible.sync="localVisible"
      width="500px"
      @close="handleClose"
    >
      <el-form :model="form" label-width="80px">
        <el-form-item label="应用名称">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="应用编码">
          <el-input v-model="form.code" />
        </el-form-item>
        <el-form-item label="应用描述">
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
  name: 'AplAdd',
  props: {
    visible: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      localVisible: this.visible,
      form: {
        name: '',
        code: '',
        description: ''
      }
    };
  },
  watch: {
    visible: {
      immediate: true,
      handler(val) {
        this.localVisible = val;
      }
    },
    localVisible(val) {
      this.$emit('update:visible', val);
    }
  },
  methods: {
    handleClose() {
      this.localVisible = false;
      this.$emit('close');
    },
    handleSave() {
      // console.log('保存应用:', this.form);
      this.handleClose();
    }
  }
};
</script>

<style scoped>
.apl-add {
  width: 100%;
}
</style>
