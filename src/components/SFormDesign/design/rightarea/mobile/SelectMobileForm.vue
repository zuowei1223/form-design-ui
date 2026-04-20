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
    <div slot="title" class="el-dialog__title">添加表单&报表</div>
    <div class="fx-body-wrap">
      <div v-if="isLoaded" class="fx-body-inner" style="padding: 5px 10px;">
        <el-form
          ref="elForm"
          size="mini"
          label-width="80px"
          label-position="left"
          style="min-height: 100px;"
        >
          <el-form-item label="类型" prop="type" :rules="[{ required: true, message: '请选择类型', trigger: 'blur' }]">
            <el-radio-group v-model="entity.type">
              <el-radio label="form">表单</el-radio>
              <el-radio label="report">报表</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="请选择" prop="selection" :rules="[{ required: true, message: '请选择关联表单或报表', trigger: 'blur' }]">
            <el-select v-if="entity.type === 'form'" v-model="entity.selection" :multiple="true" value-key="id" filterable style="width: 100%;">
              <el-option v-for="item in associateList" :key="item.id" :label="item.name" :value="item">
                <span style="float: left">{{ item.name }}</span>
                <span style="float: right; color: #8492a6; font-size: 13px">{{ item.code }}</span>
              </el-option>
            </el-select>
            <el-select v-else v-model="entity.selection" :multiple="true" value-key="id" filterable style="width: 100%;">
              <el-option v-for="item in reportList" :key="item.id" :label="item.name" :value="item">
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
import FormDefinitionApi from "@/api/metadata/FormDefinitionApi";
import ReportDefinitionApi from "@/api/metadata/ReportDefinitionApi";

export default {
  name: 'SelectMobileForm',
  props: {
    selected: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      isLoaded: false,
      loading: false,
      associateList: [],
      reportList: [],

      entity: {
        type: 'form',
        selection: []
      }
    }
  },
  computed: {},
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const that = this
      // console.log(that.selected)
      FormDefinitionApi.queryList({
        enabled: true
      }).then(res => {
        that.associateList = res.data.rows || []
        ReportDefinitionApi.queryList({
          enabled: true,
          terminal: 'app'
        }).then(res2 => {
          that.reportList = res2.data.rows || []
          that.reportList.forEach(x => {
            x.isMobileReport = true
            x.type = 'REPORT'
          })
          this.isLoaded = true
        })
      })
    },
    onSave() {
      this.$emit('change', this.entity.selection)
      this.onClose()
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
