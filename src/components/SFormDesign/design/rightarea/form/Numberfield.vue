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
              <s-label-show :form-conf="formConf" :active-data="activeData" />
              <s-label-position v-if="activeData.__config__.showLabel===true" :form-conf="formConf" :active-data="activeData" />
              <s-placeholder :form-conf="formConf" :active-data="activeData" />
              <s-field-span :form-conf="formConf" :active-data="activeData" />
              <s-field-size :form-conf="formConf" :active-data="activeData" />
              <s-field-behavior :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <s-label-tips :form-conf="formConf" :active-data="activeData" />
              <s-prepend-text :form-conf="formConf" :active-data="activeData" />
              <s-append-text :form-conf="formConf" :active-data="activeData" title="单位" />
              <s-thousand-separator :form-conf="formConf" :active-data="activeData" />
              <s-precision :form-conf="formConf" :active-data="activeData" />
              <s-default-value :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" type="number" />
              <div id="@design-NumberField-validation" class="lc-field lc-accordion-field">
                <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
                  <lc-field-label title="表单校验" tooltip="属性：validation" :underline="true" />
                  <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="vs-validation">
                      <s-validate-required :form-conf="formConf" :active-data="activeData" field="required" title="必填" />
                      <s-validate-number :form-conf="formConf" :active-data="activeData" field="min" title="最小值" />
                      <s-validate-number :form-conf="formConf" :active-data="activeData" field="max" title="最大值" />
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
  name: 'SNumberfieldProp',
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
  mounted() {
  },
  methods: {
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
