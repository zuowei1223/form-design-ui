<template>
  <div v-if="!!formConf" class="lc-settings-tabs">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" type="page" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-content">
            <div class="lc-field lc-block-field">
              <div class="lc-field-head">
                <lc-field-label title="启用插件" tooltip="属性：extensions" />
              </div>
              <div class="lc-field-body">
                <span style="padding: 5px;">暂无插件</span>
                <div v-if="false" class="ve-field ve-inline-field">
                  <div class="ve-field-head"><ve-field-label title="启用页头" /></div>
                  <div class="ve-field-body">
                    <el-switch v-model="formConf.isHeaderVisible" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="lc-field lc-accordion-field">
            <div class="lc-field-head" @click="toggleClass($event)">
              <lc-field-label title="生命周期" tooltip="属性：___lifeCycles___" :underline="true" />
              <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
            </div>
            <div class="lc-field-body">
              <div class="lc-setter-object lc-block-setter">
                <div class="lc-field lc-block-field">
                  <div class="lc-field-head">
                    <lc-field-label title="页面加载完成时" tooltip="属性：didMount" />
                  </div>
                  <div class="lc-field-body">
                    <s-action-button
                      :form-conf="formConf"
                      :drawing-list="drawingList"
                      :active-data="null"
                      :form="entity.form"
                      title="页面加载完成时"
                      action-title="绑定动作"
                      name="didMount"
                      :events="formConf.events"
                    />
                  </div>
                </div>
                <div class="lc-field lc-block-field">
                  <div class="lc-field lc-block-field">
                    <div class="lc-field-head">
                      <div class="lc-field-title">
                        <lc-field-label title="页面关闭时" tooltip="属性：willUnmount" />
                      </div>
                    </div>
                    <div class="lc-field-body">
                      <s-action-button
                        :form-conf="formConf"
                        :drawing-list="drawingList"
                        :active-data="null"
                        :form="entity.form"
                        title="页面关闭时"
                        action-title="绑定动作"
                        name="willUnmount"
                        :events="formConf.events"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="lc-field lc-accordion-field">
            <div class="lc-field-head" @click="toggleClass($event)">
              <lc-field-label title="页面内容设置" tooltip="属性：" :underline="true" />
              <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
            </div>
            <div class="lc-field-body">
              <div class="lc-field lc-accordion-field">
                <div class="lc-field-head" @click="toggleClass($event)">
                  <lc-field-label title="PC 端设置" tooltip="属性：Desktop" />
                  <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <div class="lc-field-title">
                        <lc-field-label title="背景色" tooltip="属性：contentBgColor" />
                      </div>
                    </div>
                    <div class="lc-field-body">
                      <el-radio-group v-model="formConf.desktopProp.contentBgColor" class="ve-choice-control ve-compact">
                        <el-radio-button label="white" class="ve-option">白色</el-radio-button>
                        <el-radio-button label="transparent" class="ve-option">透明</el-radio-button>
                      </el-radio-group>
                    </div>
                  </div>
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <lc-field-label title="外间距" tooltip="属性：contentMargin" />
                    </div>
                    <div class="lc-field-body">
                      <el-radio-group v-model="formConf.desktopProp.contentMargin" class="ve-choice-control ve-compact">
                        <el-radio-button :label="0" class="ve-option">无间距</el-radio-button>
                        <el-radio-button :label="5" class="ve-option">5px</el-radio-button>
                        <el-radio-button :label="10" class="ve-option">10px</el-radio-button>
                        <el-radio-button :label="15" class="ve-option">15px</el-radio-button>
                        <el-radio-button :label="20" class="ve-option">20px</el-radio-button>
                      </el-radio-group>
                    </div>
                  </div>
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <div class="lc-field-title">
                        <lc-field-label title="内间距" tooltip="属性：contentPadding" />
                      </div>
                    </div>
                    <div class="lc-field-body">
                      <el-radio-group v-model="formConf.desktopProp.contentPadding" class="ve-choice-control ve-compact">
                        <el-radio-button :label="0" class="ve-option">无间距</el-radio-button>
                        <el-radio-button :label="5" class="ve-option">5px</el-radio-button>
                        <el-radio-button :label="10" class="ve-option">10px</el-radio-button>
                        <el-radio-button :label="15" class="ve-option">15px</el-radio-button>
                        <el-radio-button :label="20" class="ve-option">20px</el-radio-button>
                      </el-radio-group>
                    </div>
                  </div>
                </div>
              </div>
              <div class="lc-field lc-accordion-field">
                <div class="lc-field-head" @click="toggleClass($event)">
                  <lc-field-label title="Mobile 端设置" tooltip="属性：Mobile" />
                  <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <div class="lc-field-title">
                        <lc-field-label title="背景色" tooltip="属性：contentBgColorMobile" />
                      </div>
                    </div>
                    <div class="lc-field-body">
                      <el-radio-group v-model="formConf.mobileProp.contentBgColor" class="ve-choice-control ve-compact">
                        <el-radio-button label="white" class="ve-option">白色</el-radio-button>
                        <el-radio-button label="transparent" class="ve-option">透明</el-radio-button>
                      </el-radio-group>
                    </div>
                  </div>
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <lc-field-label title="外间距" tooltip="属性：contentMarginMobile" />
                    </div>
                    <div class="lc-field-body">
                      <el-radio-group v-model="formConf.mobileProp.contentMargin" class="ve-choice-control ve-compact">
                        <el-radio-button :label="0" class="ve-option">无间距</el-radio-button>
                        <el-radio-button :label="5" class="ve-option">5px</el-radio-button>
                        <el-radio-button :label="10" class="ve-option">10px</el-radio-button>
                        <el-radio-button :label="15" class="ve-option">15px</el-radio-button>
                        <el-radio-button :label="20" class="ve-option">20px</el-radio-button>
                      </el-radio-group>
                    </div>
                  </div>
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <div class="lc-field-title">
                        <lc-field-label title="内间距" tooltip="属性：contentPaddingMobile" />
                      </div>
                    </div>
                    <div class="lc-field-body">
                      <el-radio-group v-model="formConf.mobileProp.contentPadding" class="ve-choice-control ve-compact">
                        <el-radio-button :label="0" class="ve-option">无间距</el-radio-button>
                        <el-radio-button :label="5" class="ve-option">5px</el-radio-button>
                        <el-radio-button :label="10" class="ve-option">10px</el-radio-button>
                        <el-radio-button :label="15" class="ve-option">15px</el-radio-button>
                        <el-radio-button :label="20" class="ve-option">20px</el-radio-button>
                      </el-radio-group>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </el-scrollbar>
      </el-tab-pane>
      <el-tab-pane v-if="formConf && formConf.contentStyleProp" label="样式" name="style">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <s-page-style :style-prop="formConf.contentStyleProp" />
        </el-scrollbar>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script>
import { toggleClass } from "@/utils";

export default {
  name: 'SPageProp',
  components: {
  },
  props: {
    formConf: {
      type: Object,
      default: null
    },
    drawingList: {
      required: true,
      type: Array
    },
    entity: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      isHeaderVisible: false,
      activeTab: 'prop'
    }
  },
  mounted() {
    // console.log(this.formConf);
  },
  methods: {
    /* ---- 页面加载后事件的页面响应代码 begin ----*/
    createLoadCode() {
      // console.log(arguments);
    },
    updateLoadCode() {},
    deleteLoadCode() {},
    /* ---- 页面加载后事件的页面响应代码 end ----*/
    /* ---- 页面关闭事件的页面响应代码 begin ----*/
    createCloseCode() {
      // console.log(arguments);
    },
    updateCloseCode() {},
    deleteCloseCode() {},
    /* ---- 页面关闭事件的页面响应代码 end ----*/
    toggleClass($event) {
      toggleClass($event.currentTarget.parentElement, 'lc-field-is-collapsed');
    }
  }
}
</script>
<style lang="less">
  .lc-settings-tabs {
    .el-scrollbar {
      .el-scrollbar__wrap {
        overflow-x: hidden;
      }
    }
  }
</style>
