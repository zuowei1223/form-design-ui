<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    custom-class="engine-uxcore-dialog"
    width="480px"
    v-on="$listeners"
    @close="onConfirm"
  >
    <div slot="title" class="engine-uxcore-dialog-header">
      <div class="engine-uxcore-dialog-title">{{ activeData.__config__.label }}</div>
    </div>
    <div class="engine-uxcore-dialog-content" style="margin: 20px;">
      <div style="text-align: left; padding: 10px;">
        <el-form label-position="right" class="my-tab-form" label-width="80px">
          <el-form-item label-position="right" label="唯一标识" size="mini">
            <el-input v-model="activeData.__config__.componentId" disabled />
          </el-form-item>
          <el-form-item label-position="right" label="显示标题" size="mini">
            <el-input v-model="activeData.__config__.label" />
          </el-form-item>
          <el-form-item label-position="right" label="是否隐藏" size="mini">
            <el-switch v-model="activeData.hidden" />
          </el-form-item>
          <el-form-item label-position="right" label="权限控制" size="mini">
            <el-switch v-model="activeData.permit" />
          </el-form-item>
          <el-form-item v-if="activeData.permit" label-position="right" label="权限表单" size="mini" :required="activeData.permit">
            <el-select v-model="activeData.permitForm" value-key="value" filterable style="width: 100%;">
              <el-option v-for="item in formList" :key="item.id" :value="item.id" :label="`${item.name}(${item.code})`">
                <span style="float: left">{{ item.name }}</span>
                <span style="float: right; color: #8492a6; font-size: 13px">{{ item.code }}</span>
              </el-option>
            </el-select>
          </el-form-item>
        </el-form>
      </div>
    </div>
    <div class="engine-uxcore-dialog-footer">
      <el-button type="primary" @click="onConfirm">关闭</el-button>
    </div>
  </el-dialog>
</template>
<script>
import FormDefinitionApi from "@/api/metadata/FormDefinitionApi";

export default {
  props: {
    formConf: {
      type: Object,
      required: true
    },
    activeData: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      formList: []
    }
  },
  mounted() {
    this.loadForm()
  },
  methods: {
    loadForm() {
      const that = this;
      FormDefinitionApi.queryList().then(res => {
        that.formList = res.data.rows || []
      })
    },
    onConfirm() {
      this.$emit('update:visible', false);
    }
  }
}
</script>
