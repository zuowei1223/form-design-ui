<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    custom-class="engine-uxcore-dialog"
    top="0"
    width="780px"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="engine-uxcore-dialog-header">
      <div class="engine-uxcore-dialog-title">编辑参数</div>
    </div>
    <div class="fx-body-wrap">
      <div v-if="isLoaded" class="fx-body-inner" style="padding: 5px 10px;">
        <div class="engine-datapool-form-wrap engine-datapool-form-wrap-add">
          <div class="engine-datapool-form-wrap-content">
            <div class="engine-datapool-value-form engine-datapool-form">
              <div class="ve-field ve-inline-field">
                <div class="ve-field-head"><span class="ve-field-title">参数名称</span></div>
                <div class="ve-field-body">
                  <el-input v-model="editingItem.name" class="ve-input" type="text" size="mini" placeholder="只能包含数字字母及下划线" />
                </div>
                <div class="engine-field-foot" />
              </div>
              <div class="ve-field ve-inline-field">
                <div class="ve-field-head"><span class="ve-field-title">表单字段</span></div>
                <div class="ve-field-body">
                  <el-input size="mini" :readonly="true" :clearable="true" :value="formFieldName">
                    <el-button slot="append" @click="showLinkDialog = true">设置</el-button>
                  </el-input>
                </div>
                <div class="engine-field-foot" />
              </div>
              <div class="ve-field ve-inline-field">
                <div class="ve-field-head"><span class="ve-field-title">字段类型</span></div>
                <div class="ve-field-body">
                  <el-select v-model="editingItem.fieldType" :disabled="true" size="mini" style="width: 100%;">
                    <el-option-group v-for="group in inputGroup" :key="group.value" :label="group.label">
                      <el-option v-for="item in group.items" :key="item.value" :value="item.value" :label="item.label" :disabled="item.disabled===true">
                        <span style="float: left">{{ item.label }}</span>
                        <span style="float: right; color: #8492a6; font-size: 13px">{{ item.value }}</span>
                      </el-option>
                    </el-option-group>
                  </el-select>
                </div>
                <div class="engine-field-foot" />
              </div>
              <div class="ve-field ve-inline-field">
                <div class="ve-field-head"><span class="ve-field-title">作为查询<br>条件</span></div>
                <div class="ve-field-body">
                  <el-switch v-model="editingItem.isFilter" size="mini" @change="onChangeFilter" />
                </div>
                <div class="engine-field-foot" />
              </div>
              <div class="ve-field ve-inline-field">
                <div class="ve-field-head"><span class="ve-field-title">描述</span></div>
                <div class="ve-field-body">
                  <el-input v-model="editingItem.description" class="ve-input" type="textarea" size="mini" placeholder="请输入描述信息" />
                </div>
                <div class="engine-field-foot" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="engine-uxcore-dialog-footer">
      <el-button type="primary" @click="onConfirm">关闭</el-button>
    </div>
    <EMReportFieldMapper
      v-if="showLinkDialog"
      :visible.sync="showLinkDialog"
      :entity="entity"
      :form-list="linkFormList"
      :field="editingItem.field"
      @select="onSelectLinkField"
    />
  </el-dialog>
</template>
<script>
import { deepClone } from "@/utils";
import { getAllInputGroup } from "@/components/SFormDesign/config/Data";
import EMReportFieldMapper from "@/components/ui/report/EMReportFieldMapper";
import FormDefinitionApi from "@/api/metadata/FormDefinitionApi";

export default {
  name: "ParamVar",
  components: {
    EMReportFieldMapper
  },
  props: {
    editingItem: {
      type: Object,
      required: true
    },
    entity: {
      type: Object,
      required: true
    },
    formConf: {
      type: Object,
      required: true
    },
    drawingList: {
      type: Array,
      required: true
    },
    crudAction: {
      type: String,
      default: 'add'
    }
  },
  data() {
    return {
      isLoaded: false,
      showLinkDialog: false,
      linkFormList: [],
      inputGroup: getAllInputGroup()
    }
  },
  computed: {
    formFieldName() {
      return this.editingItem.field && this.editingItem.field.__path_label__
    }
  },
  mounted() {
    this.isLoaded = false
    FormDefinitionApi.queryList({}, { enabled: true }).then(res => {
      this.linkFormList = res.data.rows || []
      this.isLoaded = true
    })
  },
  methods: {
    onSelectLinkField(field) {
      const refField = deepClone(field)
      if (refField) {
        delete refField.children
      }
      this.$set(this.editingItem, 'fieldType', refField.type)
      this.$set(this.editingItem, 'field', refField)
    },
    onChangeFilter() {
    },
    onConfirm() {
      this.onClose()
    },
    onClose() {
      this.$emit('update:visible', false)
    }
  }
}
</script>
<style lang="scss" scoped>
  .ve-field-head {
    width: 72px;

    .ve-field-title {
      width: 100%;
    }
  }

  .ve-field-body {
    flex: 1;
  }

  .engine-datapool-form-wrap {
    padding-top: 0;
    flex: 1;
    height: 100%;
    box-sizing: border-box;
    border-right: 1px solid var(--color-line-normal, rgba(31, 56, 88, 0.1));
    overflow: auto;
    vertical-align: top;
    font-size: 12px;

    .engine-datapool-form-wrap-title {
      display: flex;
      justify-content: space-between;
      line-height: 44px;
      padding: 0 12px;
      position: absolute;
      top: 0px;
      width: 409px;
      background: #F6F7F8;
      font-size: 14px;
      z-index: 10;
    }

    .engine-datapool-form-wrap-content {
      width: 100%;
      height: 100%;
      box-sizing: border-box;
      overflow-y: auto;
    }

    .ve-field.ve-block-field .ve-field-body {
      margin: 10px;

      h6, p {
        font-size: 12px;
        line-height: 20px;
      }

      .engine-datapool-value-form-example-a {
        color: #3C99D8;
      }

      .engine-datapool-value-form-example {
        display: inline-flex;
        align-items: center;

        .svg-icon {
          height: 16px;
          width: 16px;
        }
      }
    }
  }
</style>
