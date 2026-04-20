<template>
  <div v-if="!!activeData" v-bind="$attrs" class="lc-settings-tabs" v-on="$listeners">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane my-form-sub-prop">
            <div class="lc-settings-content">
              <s-component-id :form-conf="formConf" :active-data="activeData" />
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">关联表单</div>
                <div class="lc-field-body">
                  <el-input size="mini" placeholder="5px 5px 5px 5px" :value="associatedFormName" :readonly="true">
                    <el-button slot="append" icon="el-icon-edit" @click="()=>{this.isShowForm=true}" />
                  </el-input>
                </div>
              </div>
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">表单类型</div>
                <div class="lc-field-body">
                  <el-radio-group v-model="activeData.type" class="ve-choice-control ve-compact" @change="handleChangeType">
                    <el-radio-button label="add" class="ve-option">新建</el-radio-button>
                    <el-radio-button label="edit" class="ve-option">编辑</el-radio-button>
                    <el-radio-button label="view" class="ve-option">查看</el-radio-button>
                  </el-radio-group>
                </div>
              </div>
              <div class="lc-field lc-accordion-field">
                <div class="lc-field-head">表单字段管理</div>
                <div style="position:absolute; right: 10px; top: 2px;">
                  <el-button type="text" size="mini" @click="()=>{this.fieldVisible = true;}">添加字段</el-button>
                </div>
                <FormSubjectField :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              </div>
              <div class="lc-field lc-accordion-field">
                <div class="lc-field-head">表单设置</div>
                <div class="lc-field-body">
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">标题位置</div>
                    <div class="lc-field-body">
                      <el-radio-group v-model="activeData.labelPosition" class="ve-choice-control ve-compact">
                        <el-radio-button label="left" class="ve-option">左侧</el-radio-button>
                        <el-radio-button label="right" class="ve-option">右侧</el-radio-button>
                        <el-radio-button label="top" class="ve-option">上</el-radio-button>
                      </el-radio-group>
                    </div>
                  </div>
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">列间隔</div>
                    <div class="lc-field-body">
                      <el-select v-model.number="activeData.gutter" size="mini">
                        <el-option label="20px" value="20" />
                        <el-option label="30px" value="30" />
                        <el-option label="40px" value="40" />
                        <el-option label="50px" value="50" />
                      </el-select>
                    </div>
                  </div>
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">标题宽度</div>
                    <div class="lc-field-body">
                      <el-input-number v-model="activeData.labelWidth" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </el-scrollbar>
      </el-tab-pane>
      <el-tab-pane v-if="activeData.contentStyleProp" label="样式" name="style">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <s-page-style :style-prop="activeData.contentStyleProp" />
        </el-scrollbar>
      </el-tab-pane>
    </el-tabs>
    <EmFormField
      v-if="associatedForm && fieldVisible===true"
      :visible.sync="fieldVisible"
      :multiple="true"
      :is-leaf="false"
      :form-code="associatedForm.code"
      @change="handleChangeField"
    />
    <FormSelectorModal v-if="isShowForm" :visible.sync="isShowForm" :form-conf="formConf" :form="associatedForm" @change="onSetAssociatedForm" />
  </div>
</template>
<script>
import { deepClone, toggleClass } from "@/utils";
import { getInputField, getInputForm } from "@/components/SFormDesign/config/Utils";
import EmFormField from "@/views/components/EmFormField";
import FormSelectorModal from "./grid/FormSelectorModal";
import FormSubjectField from "./FormSubjectField";
import FormDefinitionApi from "@/api/metadata/FormDefinitionApi";
import { defaultQueryParams } from "@/components/SFormDesign/config/form/constants";

export default {
  name: 'SFormSub',
  components: {
    EmFormField,
    FormSelectorModal,
    FormSubjectField
  },
  props: {
    formConf: {
      required: true,
      type: Object
    },
    drawingList: {
      required: true,
      type: Array
    },
    activeData: {
      required: true,
      type: Object
    },
    entity: {
      required: true,
      type: Object
    }
  },
  data() {
    return {
      activeTab: 'prop',
      fieldVisible: false,
      isShowForm: false
    }
  },
  computed: {
    associatedForm() {
      return this.activeData.__associate_form__ && this.activeData.__associate_form__.form
    },
    associatedFormName() {
      return this.activeData.__associate_form__ && this.activeData.__associate_form__.form && this.activeData.__associate_form__.form.name
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      this.activeData.margin === undefined ? this.activeData.margin = '0' : null
      this.activeData.padding === undefined ? this.activeData.padding = '8px' : null
      const form = this.activeData.__associate_form__ && this.activeData.__associate_form__.form
      if (form) {
        FormDefinitionApi.getById(this.activeData.__associate_form__.form.id).then(res => {
          if (res.data.success) {
            this.form = res.data.model
            if (!this.activeData.queryParams) {
              this.$set(this.activeData, 'queryParams', deepClone(defaultQueryParams))
            }
            this.onLoaded = true
          } else {
            this.$error(res.data.errorCode, res.data.errorMessage)
          }
        })
      } else {
        // 打开表单设置页面
        this.isShowForm = true
      }
    },
    handleChangeType(type) {
      this.$set(this.activeData, 'type', type || 'view')
      let isAdd = false
      let isEdit = false
      let isView = false
      switch (type) {
        case 'add':
          isAdd = true
          isEdit = false
          isView = false
          break
        case 'edit':
          isAdd = false
          isEdit = true
          isView = false
          break
        default:
          isAdd = false
          isEdit = false
          isView = true
          break
      }
      this.$set(this.activeData, 'isAdd', isAdd)
      this.$set(this.activeData, 'isEdit', isEdit)
      this.$set(this.activeData, 'isView', isView)
    },
    onSetAssociatedForm(entity) {
      const input = getInputForm(entity.form, this.activeData)
      Object.assign(this.activeData, input)
      this.$set(this.activeData.__config__, 'children', []);
    },
    handleChangeField(fieldList) {
      // 添加字段
      const list = this.activeData.__config__.children
      fieldList.forEach(item => {
        const index = list.findIndex(e => e.__field__.__path_name__ === item.__path_name__)
        if (index === -1) {
          // 添加Field
          const input = getInputField(item)
          if (input) {
            // input.isDisplayed = true
            // 子表单，取消自动布局，避免受到全局设置影响
            input.__config__.flex = false
            this.onAddField(input, item)
            list.push(input)
          }
        }
      })
    },
    onAddField(input, item) {
      const config = input.__config__
      config.formId = ++this.formConf.sequenceId
      config.componentId = `${config.tagKey}-${config.formId}`
      config.renderKey = config.componentId
      input.__vModel__ = item.__path_name__ || item.column_name
      input.name = input.__field__.column_name
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
<style lang="scss">
  .my-form-sub-prop {
    .el-input {
      .el-input-group__append {
        padding: 0 10px;
      }
    }
  }

  .lc-subject-manage {
    margin: 0;
    padding: 10px;

    .list-group {
      padding-bottom: 8px;

      .title-content {
        display: -webkit-box;
        display: -ms-flexbox;
        display: flex;
        -webkit-box-pack: justify;
        -ms-flex-pack: justify;
        justify-content: space-between;

        .title {
          font-size: 12px;
          line-height: 22px;
          margin-bottom: 4px;
          color: #181c25;
          font-weight: 400;
        }
      }

      .empty {
        text-align: center;
        margin-top: 16px;
        color: #94979c;
      }
    }
  }
</style>
