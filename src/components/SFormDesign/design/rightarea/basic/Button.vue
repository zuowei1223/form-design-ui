<template>
  <div v-if="!!activeData" class="lc-settings-tabs" v-bind="$attrs" v-on="$listeners">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar v-if="activePanel==='main'" style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane">
            <div class="lc-settings-content">
              <s-component-id :form-conf="formConf" :active-data="activeData" />
              <s-field-label :form-conf="formConf" :active-data="activeData" />
              <div id="@design-Button-type" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="按钮类型" tooltip="属性：type" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-select-control">
                      <div class="ve-select-entry">
                        <el-select v-model="activeData.type">
                          <el-option v-for="type in ButtonTypeList" :key="type" :label="type" :value="type">
                            <el-button size="mini" :type="type" class="button-type-select-item">{{ type }}</el-button>
                          </el-option>
                        </el-select>
                      </div>
                    </div>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="typeBind" />
                  </div>
                </div>
              </div>
              <s-field-size :form-conf="formConf" :active-data="activeData" />
              <s-field-behavior :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" :no-readonly="true" />
              <div id="@design-Button-baseIcon" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="基础图标" tooltip="属性：baseIcon" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="vs-icon" @click="chooseIcon">
                      <div class="vs-icon-blank">
                        <i class="next-icon next-medium vs-icon-selected" :class="[activeData.baseIcon ? activeData.baseIcon : 'next-icon-smile']" />
                        <span class="vs-icon-text">请选择</span>
                      </div>
                      <i class="next-icon next-icon-arrow-right next-xs vs-icon-entry" />
                    </div>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="baseIconBind" />
                  </div>
                </div>
              </div>
              <div id="@design-Button-otherIcon" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="其他图标" tooltip="属性：otherIcon" />
                </div>
                <div class="lc-field-body">
                  <div class="ve-text-control"><input v-model="activeData.otherIcon" class="ve-input" type="text"></div>
                </div>
              </div>
              <div id="@design-Button-loading" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="加载状态" tooltip="属性：loading" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-bool-control">
                      <el-switch v-model="activeData.loading" />
                    </div>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="loadingBind" />
                  </div>
                </div>
              </div>
              <div id="@design-Button-triggerEventsWhenLoading" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="加载点击" tooltip="属性：triggerEventsWhenLoading" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-bool-control">
                      <el-switch v-model="activeData.triggerEventsWhenLoading" />
                    </div>
                    <set-action :entity="entity" :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="triggerEventsWhenLoadingBind" />
                  </div>
                </div>
              </div>
              <div id="@design-Button-Mobile" class="lc-field lc-accordion-field">
                <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
                  <lc-field-label title="Mobile 端设置" tooltip="属性：Mobile" />
                  <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
                </div>
                <div class="lc-field-body">
                  <div id="@design-Button-contentMarginMobile" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <lc-field-label title="左右间距" tooltip="属性：contentMarginMobile" />
                    </div>
                    <div class="lc-field-body">
                      <el-radio-group v-model="activeData.contentMarginMobile" class="ve-choice-control ve-compact">
                        <el-radio-button label="" class="ve-option">无间距</el-radio-button>
                        <el-radio-button label="16px" class="ve-option">16px</el-radio-button>
                      </el-radio-group>
                    </div>
                  </div>
                </div>
              </div>
              <s-component-events :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" type="button" />
            </div>
          </div>
        </el-scrollbar>
        <select-icons v-if="activePanel==='SelectIcons'" @change="changeIconName" @close="hideIconPanel" />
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
import SetAction from "@/components/SFormDesign/design/rightarea/ui/SetAction";
import StyleSizeInput from "@/components/SFormDesign/design/rightarea/ui/StyleSizeInput";
import { ButtonTypeList } from "@/components/SFormDesign/config/basic/Button";

export default {
  name: 'SButtonProp',
  components: {
    StyleSizeInput,
    SetAction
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
      activePanel: 'main',
      selectIconPanel: false,
      ButtonTypeList: ButtonTypeList
    }
  },
  mounted() {
    // console.log(this.activeData);
  },
  methods: {
    chooseIcon() {
      this.activePanel = 'SelectIcons';
    },
    changeIconName(icon) {
      this.$set(this.activeData, 'baseIcon', icon);
    },
    hideIconPanel() {
      this.activePanel = 'main';
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
<style lang="less">
</style>
