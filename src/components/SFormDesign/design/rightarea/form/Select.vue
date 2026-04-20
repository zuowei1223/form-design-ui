<template>
  <div v-if="!!activeData && isLoaded" v-bind="$attrs" class="lc-settings-tabs" v-on="$listeners">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane">
            <div class="lc-settings-content">
              <s-component-id :form-conf="formConf" :active-data="activeData" />
              <s-model-name :form-conf="formConf" :active-data="activeData" />
              <s-field-label :form-conf="formConf" :active-data="activeData" />
              <s-label-position v-if="activeData.__config__.showLabel===true" :form-conf="formConf" :active-data="activeData" />
              <s-placeholder :form-conf="formConf" :active-data="activeData" />
              <s-field-span :form-conf="formConf" :active-data="activeData" />
              <s-field-size :form-conf="formConf" :active-data="activeData" />
              <s-field-behavior :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <div id="@design-SelectField-mode" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="是否多选" :underline="false" />
                </div>
                <div class="lc-field-body">
                  <el-switch v-model="activeData.__field__.multiple" :disabled="activeData.isSearchForm !== true" />
                  <!--<el-radio-group
                    v-model="activeData.__field__.multiple"
                    :disabled="activeData.isSearchForm !== true"
                    class="ve-choice-control ve-compact"
                  >
                    <el-radio-button :label="false" class="ve-option">单选</el-radio-button>
                    <el-radio-button :label="true" class="ve-option">多选</el-radio-button>
                    &lt;!&ndash;<el-radio-button label="tag" class="ve-option">标签</el-radio-button>&ndash;&gt;
                  </el-radio-group>-->
                </div>
              </div>
              <div v-if="activeData.isSearchForm === true" id="@design-SelectField-optionMode" class="lc-field lc-inline-field">
                <div class="lc-field-head">显示模式</div>
                <div class="lc-field-body">
                  <el-radio-group
                    v-model="activeData.optionMode"
                    class="ve-choice-control ve-compact"
                  >
                    <el-radio-button label="pull" class="ve-option">下拉框</el-radio-button>
                    <el-radio-button label="tag" class="ve-option">标签</el-radio-button>
                  </el-radio-group>
                </div>
              </div>
              <div v-if="activeData.optionMode === 'tag'" class="lc-field lc-inline-field">
                <div class="lc-field-head">显示边框</div>
                <div class="lc-field-body">
                  <div class="ve-bool-control">
                    <el-switch v-model="activeData.showBorder" />
                  </div>
                </div>
              </div>
              <template v-if="activeData.optionMode === 'pull' || !activeData.isSearchForm">
                <div id="@design-SelectField-autoWidth" class="lc-field lc-inline-field">
                  <div class="lc-field-head">
                    <lc-field-label title="下拉菜单<br>宽度限制" tooltip="属性：autoWidth" :underline="true" />
                  </div>
                  <div class="lc-field-body">
                    <div class="ve-bool-control">
                      <el-switch v-model="activeData.autoWidth" />
                    </div>
                  </div>
                </div>
                <div v-if="activeData.multiple===true" id="@design-SelectField-hasSelectAll" class="lc-field lc-inline-field">
                  <div class="lc-field-head">
                    <lc-field-label title="全选功能" tooltip="属性：hasSelectAll" :underline="false" />
                  </div>
                  <div class="lc-field-body">
                    <div class="ve-bool-control">
                      <el-switch v-model="activeData.hasSelectAll" />
                    </div>
                  </div>
                </div>
                <div id="@design-SelectField-filterable" class="lc-field lc-inline-field">
                  <div class="lc-field-head">
                    <lc-field-label title="可搜索" tooltip="属性：filterable" :underline="false" />
                  </div>
                  <div class="lc-field-body">
                    <div class="ve-bool-control">
                      <el-switch v-model="activeData.filterable" />
                    </div>
                  </div>
                </div>
                <div id="@design-SelectField-disableOptions" class="lc-field lc-inline-field">
                  <div class="lc-field-head">
                    <lc-field-label title="禁用下拉选项" tooltip="属性：disableOptions" :underline="false" />
                  </div>
                  <div class="lc-field-body">
                    <div class="ve-bool-control">
                      <el-switch v-model="activeData.disableOptions" />
                    </div>
                  </div>
                </div>
                <!--<div id="@design-SelectField-filterLocal" class="lc-field lc-inline-field">
                  <div class="lc-field-head">
                    <lc-field-label title="本地搜索" tooltip="属性：filterLocal" :underline="false" />
                  </div>
                  <div class="lc-field-body">
                    <div class="ve-bool-control">
                      <el-switch v-model="activeData.filterLocal" />
                    </div>
                  </div>
                </div>-->
                <div id="@design-SelectField-hasCreatBtn" class="lc-field lc-inline-field">
                  <div class="lc-field-head">
                    <lc-field-label title="显示新增按钮" tooltip="属性：hasCreatBtn" :underline="false" />
                  </div>
                  <div class="lc-field-body">
                    <div class="ve-bool-control">
                      <el-switch v-model="activeData.hasCreateBtn" />
                    </div>
                  </div>
                </div>
              </template>
              <s-default-value :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <s-data-source :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <!--<div class="lc-field lc-block-field" v-if="!activeData.__field__.associatedFormId">
                <div class="lc-field-head">
                  <lc-field-label title="value 使用对象类型{label, value}" tooltip="属性：useDetailValue" :underline="false"/>
                </div>
                <div class="lc-field-body">
                  <div class="ve-bool-control">
                    <el-switch v-model="activeData.useDetailValue"></el-switch>
                  </div>
                </div>
              </div>-->
              <div />
              <div v-if="activeData.isSearchForm !== true" class="lc-field lc-accordion-field">
                <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
                  <lc-field-label title="表单校验" tooltip="属性：validation" :underline="true" />
                  <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="vs-validation">
                      <s-validate-required :form-conf="formConf" :active-data="activeData" field="required" title="必填" />
                      <s-validate-func :form-conf="formConf" :active-data="activeData" field="custom" title="自定义函数" />
                    </div>
                  </div>
                </div>
              </div>
              <SelectDataSource :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <s-component-events :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" field="events" />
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
  </div>
</template>
<script>
import { toggleClass } from "@/utils";
import SelectDataSource from "./SelectDataSource";

export default {
  name: 'SSelectProp',
  components: {
    SelectDataSource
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
      type: Object,
      required: true
    }
  },
  data() {
    return {
      isLoaded: false,
      activeTab: 'prop',
      validationTypeList: [],
      scanTypeList: []
    }
  },
  mounted() {
    this.isLoaded = true
  },
  methods: {
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
