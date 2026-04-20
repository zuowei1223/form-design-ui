<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    top="0"
    width="580px"
    custom-class="fx-dialog"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="el-dialog__title">新增子分组</div>
    <div class="fx-body-wrap">
      <div v-if="isLoaded" class="fx-body-inner" style="padding: 5px 10px;">
        <el-form
          ref="elForm"
          :model="entity"
          :rules="rules"
          size="mini"
          label-width="100px"
          label-position="top"
          style="min-height: 200px;"
        >
          <el-form-item label="子分组编码" prop="code" :required="true" :rules="[{ required: true, message: '请填写子分组编码', trigger: 'blur' }]">
            <el-input v-model="entity.code" />
          </el-form-item>
          <el-form-item label="子分组名称" prop="name" :required="true" :rules="[{ required: true, message: '请填写子分组名称', trigger: 'blur' }]">
            <el-input v-model="entity.name" />
          </el-form-item>
        </el-form>
      </div>
      <div class="clearfix" />
    </div>
    <div slot="footer" class="dialog-footer">
      <el-button type="primary" :loading="loading" @click="onSave()">保存</el-button>
      <el-button type="default" :disabled="loading" @click="onClose()">取消</el-button>
    </div>
  </el-dialog>
</template>
<script>
export default {
  name: 'SelectForm',
  data() {
    return {
      isLoaded: false,
      loading: false,
      rules: {},
      entity: {
        code: null,
        name: null
      }
    }
  },
  computed: {},
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      this.isLoaded = true
    },
    onSave() {
      this.$refs.elForm.validate(valid => {
        if (valid) {
          this.$emit('change', this.entity)
          this.onClose()
        }
      })
    },
    onClose() {
      this.$emit('update:visible', false)
    }
  }
}
</script>
<style lang="scss">
.custom-button-event-section {
  .event-row {
    &:hover {
      .delete-events {
        display: inline;
      }
    }

    .delete-events {
      margin-left: 20px;
      display: none;

      i {
        color: #777;
        font-size: 14px;
      }
    }
  }

}
</style>
