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
    <div slot="title" class="el-dialog__title">设置关联报表</div>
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
          <el-form-item label="请选择子菜单" prop="parent">
            <el-select v-model="entity.parent" value-key="id" filterable style="width: 100%;">
              <el-option v-for="item in subMenus" :key="item.id" :label="item.name" :value="item">
                <span style="float: left">{{ item.name }}</span>
                <span style="float: right; color: #8492a6; font-size: 13px">{{ item.code }}</span>
              </el-option>
            </el-select>
          </el-form-item>

          <el-form-item label="请选择关联表单" prop="form" :rules="[{ required: true, message: '请选择关联报表', trigger: 'blur' }]">
            <el-select v-model="entity.form" value-key="id" multiple filterable style="width: 100%;">
              <el-option v-for="item in associateList" :key="item.id" :label="item.name" :value="item">
                <span style="float: left">{{ item.name }}</span>
                <span style="float: right; color: #8492a6; font-size: 13px">{{ item.code }}</span>
              </el-option>
            </el-select>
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
import ReportDefinitionApi from "@/api/metadata/ReportDefinitionApi";

export default {
  name: 'SelectReport',
  props: {
    subMenus: {
      type: Array,
      required: false,
      default: () => []
    }
  },
  data() {
    return {
      isLoaded: false,
      loading: false,
      rules: {},
      entity: {
        form: []
      },
      associateList: []
    }
  },
  computed: {},
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      ReportDefinitionApi.queryList({}, { enabled: true }).then(res => {
        this.associateList = res.data.rows || []
        this.isLoaded = true
      })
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
