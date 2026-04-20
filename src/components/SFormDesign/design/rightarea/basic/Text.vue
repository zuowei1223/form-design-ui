<template>
  <div v-if="!!activeData" class="lc-settings-tabs">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane">
            <div class="lc-settings-content">
              <s-component-id :form-conf="formConf" :active-data="activeData" />
              <div id="@design-Text-content" class="lc-field lc-block-field">
                <div class="lc-field-head">
                  <lc-field-label title="内容" tooltip="属性：content" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-text-control">
                      <textarea v-model="activeData.content" class="ve-input" placeholder="请输入内容" rows="5" />
                    </div>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="contentBind" />
                  </div>
                </div>
              </div>
              <div id="@design-Text-showTitle" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="title" tooltip="属性：showTitle" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-bool-control">
                      <el-switch v-model="activeData.showTitle" />
                    </div>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="showTitleBind" />
                  </div>
                </div>
              </div>
              <div id="@design-Div-behavior" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="默认状态" tooltip="属性：behavior" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <el-radio-group v-model="activeData.behavior" class="ve-choice-control ve-compact" @change="behaviorChange">
                      <el-tooltip placement="top" content="NORMAL: 控件的基本功能均可操作">
                        <el-radio-button label="NORMAL" class="ve-option">普通</el-radio-button>
                      </el-tooltip>
                      <el-tooltip placement="top" content="HIDDEN: 运行态时不显示。对应表单数据默认不会提交，可在高级-数据提交中进行配置">
                        <el-radio-button label="HIDDEN" class="ve-option">隐藏</el-radio-button>
                      </el-tooltip>
                    </el-radio-group>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="behaviorBind" />
                  </div>
                </div>
              </div>
              <div id="@design-Text-maxLine" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="最大行数" tooltip="属性：maxLine" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-number-control" style="border: none;">
                      <el-input-number v-model="activeData.maxLine" :min="0" :max="100" size="mini" />
                    </div>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="maxLineBind" />
                  </div>
                </div>
              </div>
              <div id="@design-Button-Mobile" class="lc-field lc-accordion-field">
                <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
                  <lc-field-label title="Mobile 端设置" tooltip="属性：Mobile" />
                  <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
                </div>
                <div class="lc-field-body">
                  <div id="@design-Button-contentPaddingMobile" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <lc-field-label title="左右间距" tooltip="属性：contentPaddingMobile" />
                    </div>
                    <div class="lc-field-body">
                      <el-radio-group v-model="activeData.contentPaddingMobile" class="ve-choice-control ve-compact">
                        <el-radio-button label="" class="ve-option">无间距</el-radio-button>
                        <el-radio-button label="16px" class="ve-option">16px</el-radio-button>
                      </el-radio-group>
                    </div>
                  </div>
                </div>
              </div>
              <div class="lc-field lc-accordion-field">
                <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
                  <lc-field-label title="高级" tooltip="属性：" />
                  <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
                </div>
                <div class="lc-field-body">
                  <div id="@design-Div-useFieldIdAsDomId" class="lc-field lc-block-field">
                    <div class="lc-field-head">
                      <lc-field-label title="将唯一标识用作 DOM ID" tooltip="属性：useFieldIdAsDomId" />
                    </div>
                    <div class="lc-field-body">
                      <div class="ve-bool-control">
                        <el-switch v-model="activeData.useFieldIdAsDomId" />
                      </div>
                    </div>
                  </div>
                  <div id="@design-Div-customClassName" class="lc-field lc-block-field">
                    <div class="lc-field-head">
                      <lc-field-label title="自定义样式类" tooltip="属性：customClassName" />
                    </div>
                    <div class="lc-field-body">
                      <div class="lc-setter-mixed">
                        <div class="ve-text-control">
                          <input v-model="activeData.customClassName" class="ve-input" type="text">
                        </div>
                        <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="customClassNameBind" />
                      </div>
                    </div>
                  </div>
                  <s-component-events :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" type="div" />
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
  </div>
</template>
<script>
import { toggleClass } from "@/utils";

export default {
  name: 'STextProp',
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
    // console.log(this.activeData);
  },
  methods: {
    behaviorChange(val) {
      this.activeData.disabled = val === 'DISABLED';
      this.activeData.readonly = val === 'READONLY';
      this.activeData.hidden = val === 'HIDDEN';
    },
    clickActionEnabled(field) {
      const rawValue = !this.activeData.__config__[field];
      this.$set(this.activeData.__config__, field, rawValue);
      console.log(this.activeData.__config__)
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
