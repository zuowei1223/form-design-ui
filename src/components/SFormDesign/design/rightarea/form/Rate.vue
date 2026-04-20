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
              <!--<s-field-tips :form-conf="formConf" :active-data="activeData"></s-field-tips>-->
              <s-field-span :form-conf="formConf" :active-data="activeData" />
              <s-field-size :form-conf="formConf" :active-data="activeData" />
              <s-field-behavior :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <!--<s-label-tips :form-conf="formConf" :active-data="activeData"></s-label-tips>-->

              <div id="@design-RateField-max" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="评分总数" tooltip="属性：max" />
                </div>
                <div class="lc-field-body">
                  <el-input-number v-model="activeData.max" size="mini" :max="100" :min="1" class="ve-input" placeholder="" style="width:100%;" />
                </div>
              </div>
              <div id="@design-RateField-allowHalf" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="半星评分" tooltip="属性：allowHalf" />
                </div>
                <div class="lc-field-body">
                  <div class="ve-bool-control">
                    <el-switch v-model="activeData.allowHalf" />
                  </div>
                </div>
              </div>
              <div id="@design-RateField-showScore" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="显示分数" tooltip="属性：showScore" />
                </div>
                <div class="lc-field-body">
                  <div class="ve-bool-control">
                    <el-switch v-model="activeData.showScore" />
                  </div>
                </div>
              </div>
              <s-default-value :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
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
  name: 'SRateProp',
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
