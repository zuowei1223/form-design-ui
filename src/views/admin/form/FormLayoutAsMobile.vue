<template>
  <div class="form-layout-as-mobile">
    <el-dialog
      title="移动端布局设置"
      :visible.sync="visible"
      width="500px"
      @close="handleClose"
    >
      <el-form :model="form" label-width="100px">
        <el-form-item label="布局类型">
          <el-select v-model="form.layoutType">
            <el-option label="单列布局" value="single" />
            <el-option label="双列布局" value="double" />
          </el-select>
        </el-form-item>
        <el-form-item label="是否显示头部">
          <el-switch v-model="form.showHeader" />
        </el-form-item>
        <el-form-item label="是否显示底部">
          <el-switch v-model="form.showFooter" />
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
  name: 'FormLayoutAsMobile',
  props: {
    visible: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      form: {
        layoutType: 'single',
        showHeader: true,
        showFooter: true
      }
    };
  },
  methods: {
    handleClose() {
      this.$emit('update:visible', false);
      this.$emit('close');
    },
    handleSave() {
      // console.log('保存移动端布局设置:', this.form);
      this.handleClose();
    }
  }
};
</script>

<style scoped>
.form-layout-as-mobile {
  width: 100%;
}
</style>
