<template>
  <div v-if="!!activeData" v-bind="$attrs" class="lc-settings-tabs" v-on="$listeners">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane" style="padding-bottom: 0;">
            <div class="lc-settings-content">
              <s-component-id :form-conf="formConf" :active-data="activeData" />
              <div class="lc-field lc-accordion-field">
                <div class="lc-field-head">边距：按照上-右-下-左顺序设置</div>
                <div class="lc-field-body">
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">外边距<br></div>
                    <div class="lc-field-body">
                      <el-input v-model="activeData.margin" size="mini" placeholder="5px 5px 5px 5px" />
                    </div>
                  </div>
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">内边距</div>
                    <div class="lc-field-body">
                      <el-input v-model="activeData.padding" size="mini" placeholder="5px 5px 5px 5px" />
                    </div>
                  </div>
                </div>
              </div>
              <div class="lc-field lc-accordion-field">
                <div class="lc-field-head">详情字段管理</div>
                <div style="position:absolute; right: 10px; top: 2px;">
                  <el-button type="text" size="mini" @click="handleAddField">添加字段</el-button>
                </div>
                <FormDetailField :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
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
      v-if="fieldVisible===true"
      :visible.sync="fieldVisible"
      :multiple="true"
      :form-code="entity.form.code"
      @change="handleChangeField"
    />
  </div>
</template>
<script>
import { toggleClass } from "@/utils";
import { getInputField } from "@/components/SFormDesign/config/Utils";
import EmFormField from "@/views/components/EmFormField";
import FormDetailField from "./FormDetailField"

export default {
  name: 'SFormDetail',
  components: {
    EmFormField,
    FormDetailField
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
      fieldVisible: false
    }
  },
  mounted() {
    this.activeData.margin === undefined ? this.activeData.margin = '0' : null
    this.activeData.padding === undefined ? this.activeData.padding = '16px' : null
  },
  methods: {
    handleAddField() {
      this.fieldVisible = true;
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
            input.isDisplayed = true
            this.onAddField(input)
            list.push(input)
          }
        }
      })
    },
    onAddField(item) {
      const config = item.__config__
      config.formId = ++this.formConf.sequenceId
      config.componentId = `${config.tagKey}-${config.formId}`
      config.renderKey = config.componentId
      item.__vModel__ = item.__field__.column_name
      item.name = item.__vModel__
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
<style lang="scss">
  .lc-detail-manage {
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
