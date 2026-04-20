<template>
  <div v-if="!!activeData" class="lc-settings-tabs">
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
              <!--<s-field-tips :form-conf="formConf" :active-data="activeData"></s-field-tips>-->
              <s-field-span :form-conf="formConf" :active-data="activeData" />
              <s-field-size :form-conf="formConf" :active-data="activeData" />
              <s-field-behavior :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <!--<s-label-tips :form-conf="formConf" :active-data="activeData"></s-label-tips>-->
              <div v-if="activeData.isSearchForm === true" id="@design-SelectField-mode" class="lc-field lc-inline-field">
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
                  </el-radio-group>-->
                </div>
              </div>
              <div id="@design-RadioField-shape" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="展示形状" tooltip="属性：shape" />
                </div>
                <div class="lc-field-body">
                  <el-radio-group v-model="activeData.shape" class="ve-choice-control ve-compact">
                    <el-radio-button label="default" class="ve-option">默认</el-radio-button>
                    <el-radio-button label="button" class="ve-option">按钮</el-radio-button>
                  </el-radio-group>
                </div>
              </div>
              <div id="@design-RadioField-itemDirection" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="排列方式" tooltip="属性：itemDirection" />
                </div>
                <div class="lc-field-body">
                  <el-radio-group v-model="activeData.itemDirection" class="ve-choice-control ve-compact">
                    <el-radio-button label="hoz" class="ve-option">水平排列</el-radio-button>
                    <el-radio-button label="ver" class="ve-option">垂直排列</el-radio-button>
                  </el-radio-group>
                </div>
              </div>
              <s-default-value :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <!--<div class="lc-field lc-block-field" id="@design-RadioField-useDrawerInMobile">
                <div class="lc-field-head">
                  <lc-field-label title="移动端排列方式" tooltip="属性：useDrawerInMobile"/>
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <el-radio-group v-model="activeData.useDrawerInMobile" class="ve-choice-control ve-compact">
                      <el-radio-button label="tiled" class="ve-option">移动端平铺</el-radio-button>
                      <el-radio-button label="popup" class="ve-option">底部弹出层</el-radio-button>
                    </el-radio-group>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="useDrawerInMobileBind"/>
                  </div>
                </div>
              </div>
              <div class="lc-field lc-block-field" id="@design-RadioField-iconPosition">
                <div class="lc-field-head">
                  <lc-field-label title="移动端Icon位置" tooltip="属性：iconPosition"/>
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <el-radio-group v-model="activeData.iconPositionInMobile" class="ve-choice-control ve-compact">
                      <el-radio-button label="left" class="ve-option">左侧</el-radio-button>
                      <el-radio-button label="right" class="ve-option">右侧</el-radio-button>
                    </el-radio-group>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="iconPositionInMobileBind"/>
                  </div>
                </div>
              </div>-->
              <s-data-source :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" title="选项" />
              <div id="@design-RadioField-supportInverse" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="是否支持反选" tooltip="属性：supportInverse" :underline="true" />
                </div>
                <div class="lc-field-body">
                  <div class="ve-bool-control">
                    <el-switch v-model="activeData.__config__.supportInverse" />
                  </div>
                </div>
              </div>
              <div class="lc-field lc-accordion-field">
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

export default {
  name: 'SRadioProp',
  components: {},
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
      validationTypeList: [],
      scanTypeList: []
    }
  },
  methods: {
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
