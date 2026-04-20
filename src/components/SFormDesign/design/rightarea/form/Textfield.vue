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
              <s-label-show :form-conf="formConf" :active-data="activeData" />
              <s-label-position v-if="activeData.__config__.showLabel===true" :form-conf="formConf" :active-data="activeData" />
              <s-placeholder :form-conf="formConf" :active-data="activeData" />
              <!--<s-field-tips :form-conf="formConf" :active-data="activeData"></s-field-tips>-->
              <s-field-span :form-conf="formConf" :active-data="activeData" />
              <s-field-size :form-conf="formConf" :active-data="activeData" />
              <s-field-behavior :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <div class="lc-field lc-block-field">
                <div class="lc-field-head">字段属性</div>
                <div class="lc-field-body">
                  <!--<s-label-tips :form-conf="formConf" :active-data="activeData"></s-label-tips>-->
                  <!--<div class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <lc-field-label title="类型" tooltip="属性：htmlType" />
                    </div>
                    <div class="lc-field-body">
                      <div class="lc-setter-mixed">
                        <el-radio-group v-model="activeData.htmlType" class="ve-choice-control ve-compact">
                          <el-radio-button label="input" class="ve-option">单行</el-radio-button>
                          <el-radio-button label="textarea" class="ve-option">多行</el-radio-button>
                          <el-radio-button label="password" class="ve-option">密码</el-radio-button>
                        </el-radio-group>
                      </div>
                    </div>
                  </div>-->
                  <!--<s-field-state :form-conf="formConf" :active-data="activeData"></s-field-state>-->
                  <s-validate-type :form-conf="formConf" :active-data="activeData" :entity="entity" />
                  <div v-if="isNumber && false" id="@design-NumberField-percent" class="lc-field lc-inline-field">
                    <div class="lc-field-head">显示百分数</div>
                    <div class="lc-field-body">
                      <el-switch v-model="activeData.showPercentage" />
                    </div>
                  </div>
                  <has-limit-hint :form-conf="formConf" :active-data="activeData" />
                  <has-clear :form-conf="formConf" :active-data="activeData" />
                  <has-trim :form-conf="formConf" :active-data="activeData" />
                  <has-auto-focus :form-conf="formConf" :active-data="activeData" />
                  <s-textarea-row v-if="activeData.type === 'textarea'" :form-conf="formConf" :active-data="activeData" />
                </div>
              </div>
              <s-default-value :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" type="string" />
              <div id="@design-TextField-addonBefore" class="lc-field lc-block-field">
                <div class="lc-field-head">
                  <lc-field-label title="输入框前附加内容" />
                </div>
                <s-prepend-text :form-conf="formConf" :active-data="activeData" />
                <div class="lc-field-head">
                  <lc-field-label title="输入框后附加内容" />
                </div>
                <s-append-text :form-conf="formConf" :active-data="activeData" />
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
                      <s-validate-number v-if="isStringType(activeData)" :form-conf="formConf" :active-data="activeData" field="minLength" title="最小长度" />
                      <s-validate-number v-if="isStringType(activeData)" :form-conf="formConf" :active-data="activeData" field="maxLength" title="最大长度" />
                      <s-validate-number v-if="isNumberType(activeData)" :form-conf="formConf" :active-data="activeData" field="min" title="最小值" />
                      <s-validate-number v-if="isNumberType(activeData)" :form-conf="formConf" :active-data="activeData" field="max" title="最大值" />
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

const NUMBERS = ['INTEGER', 'DECIMAL', 'NUMBER', 'PRICE', 'CURRENCY', 'PERCENTAGE']

export default {
  name: 'STextfieldProp',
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
      isLoaded: false,
      activeTab: 'prop'
    }
  },
  computed: {
    isNumber() {
      const type = this.activeData.__field__ && this.activeData.__field__.type || ''
      return NUMBERS.indexOf(type) !== -1
    }
  },
  watch: {
    'activeData.type': {
      handler(val) {
        if (val) {
          this.setNumberValidator()
        }
      }
    }
  },
  mounted() {
    this.setNumberValidator()
  },
  methods: {
    setNumberValidator() {
      if (this.isNumberType(this.activeData)) {
        if (!this.activeData.__validator__.min) {
          this.isLoaded = false
          this.activeData.__validator__.min = {
            enabled: false,
            value: '',
            errorMessage: ''
          }
        }
        if (!this.activeData.__validator__.max) {
          this.isLoaded = false
          this.activeData.__validator__.max = {
            enabled: false,
            value: '',
            errorMessage: ''
          }
        }
      }
      if (!this.isLoaded) {
        // reload
        this.$nextTick(() => {
          this.isLoaded = true
        })
      }
    },
    isStringType(activeData) {
      return activeData.type === 'text' || activeData.type === 'textarea'
    },
    isNumberType(activeData) {
      return activeData.type === 'number'
    },
    clickActionEnabled(field) {
      const rawValue = !this.activeData.__config__[field];
      this.$set(this.activeData.__config__, field, rawValue);
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
