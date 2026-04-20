<template>
  <div v-if="!!activeData" id="design-PageSection-Prop" class="lc-settings-tabs">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <template v-if="!selectIconPanel">
        <el-tab-pane label="属性" name="prop">
          <el-scrollbar style="height: 100%; padding-bottom: 20px;">
            <div class="lc-settings-pane">
              <div class="lc-settings-content">
                <s-component-id :form-conf="formConf" :active-data="activeData" />
                <s-field-span :form-conf="formConf" :active-data="activeData" />
                <div id="@design-PageSection-behavior" class="lc-field lc-inline-field" style="padding: 0 5px;">
                  <div class="lc-field-head">
                    <lc-field-label title="默认状态" tooltip="属性：behavior" />
                  </div>
                  <div class="lc-field-body">
                    <div class="lc-setter-mixed">
                      <el-radio-group v-model="activeData.behavior" class="ve-choice-control ve-compact">
                        <el-radio-button label="NORMAL" class="ve-option" data-tip="NORMAL: 控件的基本功能均可操作">普通</el-radio-button>
                        <el-radio-button label="HIDDEN" class="ve-option" data-tip="HIDDEN: 运行态时不显示。对应表单数据默认不会提交，可在高级-数据提交中进行配置">隐藏</el-radio-button>
                      </el-radio-group>
                      <set-action :form-conf="formConf" :entity="entity" :active-data="activeData" :value-path="activeData" name="behaviorBind" />
                    </div>
                  </div>
                </div>
                <div class="lc-field lc-block-field">
                  <div class="lc-field-head">分组头部</div>
                  <div class="lc-field-body">
                    <div id="@design-PageSection-showHeader" class="lc-field lc-inline-field">
                      <div class="lc-field-head">
                        <lc-field-label title="显示头部" tooltip="属性：showHeader" />
                      </div>
                      <div class="lc-field-body">
                        <div class="ve-bool-control">
                          <el-switch v-model="activeData.showHeader" />
                        </div>
                      </div>
                    </div>
                    <div id="@design-PageSection-title" class="lc-field lc-inline-field">
                      <div class="lc-field-head">
                        <lc-field-label title="分组标题" tooltip="属性：title" />
                      </div>
                      <div class="lc-field-body">
                        <div class="ve-text-control">
                          <input v-model="activeData.__config__.label" class="ve-input" placeholder="请输入" type="text" value="分组" @change="changeLabel">
                        </div>
                      </div>
                    </div>
                    <div id="@design-PageSection-icon" class="lc-field lc-inline-field">
                      <div class="lc-field-head">
                        <lc-field-label title="图标" tooltip="属性：icon" />
                      </div>
                      <div class="lc-field-body">
                        <div class="vs-icon" @click="chooseIcon">
                          <div class="vs-icon-blank">
                            <i class="next-icon next-medium vs-icon-selected" :class="[activeData.iconName ? activeData.iconName : 'next-icon-smile']" />
                            <span class="vs-icon-text">请选择</span>
                          </div>
                          <i class="next-icon next-icon-arrow-right next-xs vs-icon-entry" />
                        </div>
                      </div>
                    </div>
                    <div id="@design-PageSection-showHeadDivider" class="lc-field lc-inline-field">
                      <div class="lc-field-head">
                        <lc-field-label title="头部分割线" tooltip="属性：showHeadDivider" />
                      </div>
                      <div class="lc-field-body">
                        <div class="ve-bool-control">
                          <el-switch v-model="activeData.showHeadDivider" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="lc-field lc-accordion-field">
                  <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
                    <lc-field-label title="PC 端设置" tooltip="属性：" />
                    <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
                  </div>
                  <div class="lc-field-body">
                    <div id="@design-PageSection-showBorder" class="lc-field lc-inline-field">
                      <div class="lc-field-head">
                        <lc-field-label title="显示边框" tooltip="属性：showBorder" />
                      </div>
                      <div class="lc-field-body">
                        <div class="ve-bool-control">
                          <el-switch v-model="activeData.showBorder" />
                        </div>
                      </div>
                    </div>
                    <div id="@design-PageSection-withMargin" class="lc-field lc-inline-field">
                      <div class="lc-field-head">
                        <lc-field-label title="外边距" tooltip="属性：withMargin" />
                      </div>
                      <div class="lc-field-body">
                        <div class="ve-bool-control">
                          <el-switch v-model="activeData.withMargin" />
                        </div>
                      </div>
                    </div>
                    <div id="@design-PageSection-withPadding" class="lc-field lc-inline-field">
                      <div class="lc-field-head">
                        <lc-field-label title="内边距" tooltip="属性：withPadding" />
                      </div>
                      <div class="lc-field-body">
                        <div class="ve-bool-control">
                          <el-switch v-model="activeData.withPadding" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="lc-field lc-accordion-field">
                  <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
                    <lc-field-label title="Mobile 端设置" tooltip="属性：" />
                    <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
                  </div>
                  <div class="lc-field-body">
                    <div id="@design-PageSection-showBorderMobile" class="lc-field lc-inline-field">
                      <div class="lc-field-head">
                        <lc-field-label title="显示边框" tooltip="属性：showBorderMobile" />
                      </div>
                      <div class="lc-field-body">
                        <div class="ve-bool-control">
                          <el-switch v-model="activeData.showBorderMobile" />
                        </div>
                      </div>
                    </div>
                    <div id="@design-PageSection-withMarginMobile" class="lc-field lc-inline-field">
                      <div class="lc-field-head">
                        <lc-field-label title="外边距" tooltip="属性：withMarginMobile" />
                      </div>
                      <div class="lc-field-body">
                        <div class="ve-bool-control">
                          <el-switch v-model="activeData.withMarginMobile" />
                        </div>
                      </div>
                    </div>
                    <div id="@design-PageSection-withPaddingMobile" class="lc-field lc-inline-field">
                      <div class="lc-field-head">
                        <lc-field-label title="内边距" tooltip="属性：withPaddingMobile" />
                      </div>
                      <div class="lc-field-body">
                        <div class="ve-bool-control">
                          <el-switch v-model="activeData.withPaddingMobile" />
                        </div>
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
        <!--<el-tab-pane label="高级" name="adv">
          <el-scrollbar style="height: 100%; padding-bottom: 20px;">
            <div class="lc-settings-pane">
              <layout-common :form-conf="formConf" :active-data="activeData" class="lc-settings-content"></layout-common>
            </div>
          </el-scrollbar>
        </el-tab-pane>-->
      </template>
      <template v-if="selectIconPanel">
        <el-tab-pane label="选择图标" name="selectIconPanel">
          <select-icons @change="changeIconName" @close="hideIconPanel" />
        </el-tab-pane>
      </template>
    </el-tabs>
  </div>
</template>
<script>
import { toggleClass } from "@/utils";

export default {
  name: 'SGroupLayoutProp',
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
      selectIconPanel: false
    }
  },
  watch: {
    'activeData.iconName': {
      handler(val) {
        console.log(val);
      }
    }
  },
  methods: {
    changeLabel() {
      this.activeData.title = this.activeData.__config__.label;
    },
    chooseIcon() {
      this.activeTab = 'selectIconPanel';
      this.selectIconPanel = true;
    },
    changeIconName(icon) {
      this.$set(this.activeData, 'iconName', icon);
    },
    hideIconPanel() {
      this.activeTab = 'prop';
      this.selectIconPanel = false;
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
