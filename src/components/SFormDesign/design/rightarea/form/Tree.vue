<template>
  <div v-if="!!activeData" class="lc-settings-tabs">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-if="onLoaded" v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane">
            <div class="lc-settings-content">
              <s-component-id :form-conf="formConf" :active-data="activeData" />
              <SGridOrder :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <FieldCondition :form-conf="formConf" :active-data="activeData" :entity="entity" :form-code="activeData.__associate_form__.form.code" />
              <STreeConfig :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <STreeDataSource :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <s-component-events :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" field="events" type="tree" />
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
    <FormSelectorModal v-if="isShowForm" :visible.sync="isShowForm" :form-conf="formConf" @change="onSetAssociatedForm" />
  </div>
</template>
<script>
import { deepClone, toggleClass } from "@/utils";
import STreeConfig from "./TreeConfig"
import SGridOrder from "./grid/GridOrder";
import STreeDataSource from "./TreeDataSource"
import FormSelectorModal from "./grid/FormSelectorModal";
import JsonPopup from "@/components/SFormDesign/formula/JsonPopup";
import FieldCondition from "@/components/SFormDesign/design/rightarea/ui/FieldCondition";
import FormDefinitionApi from "@/api/metadata/FormDefinitionApi";
import { defaultQueryParams } from "@/components/SFormDesign/config/form/constants";
import { getInputForm } from "@/components/SFormDesign/config/Utils";

export default {
  name: 'STreeProp',
  components: {
    STreeConfig,
    SGridOrder,
    STreeDataSource,
    FormSelectorModal,
    FieldCondition,
    JsonPopup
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
      onLoaded: false,
      activeTab: 'prop',
      activePanel: 'main',
      isShowForm: false,

      validationTypeList: [],
      scanTypeList: []
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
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
    onSetAssociatedForm(entity) {
      const input = getInputForm(entity.form, this.activeData)
      Object.assign(this.activeData, input)
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
