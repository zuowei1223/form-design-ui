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
              <div id="@design-List-columns" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="列" tooltip="属性：columns" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <el-radio-group v-model="activeData.columns" class="ve-choice-control ve-compact">
                      <el-radio-button :label="1" class="ve-option">1列</el-radio-button>
                      <el-radio-button :label="2" class="ve-option">2列</el-radio-button>
                      <el-radio-button :label="3" class="ve-option">3列</el-radio-button>
                      <el-radio-button :label="4" class="ve-option">4列</el-radio-button>
                    </el-radio-group>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="columnsBind" />
                  </div>
                </div>
              </div>
              <div id="@design-fieldBehavior" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="状态" tooltip="属性：behavior" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <el-radio-group v-model="activeData.behavior" class="ve-choice-control ve-compact" @change="behaviorChange">
                      <el-radio-button label="NORMAL" class="ve-option">普通</el-radio-button>
                      <el-radio-button label="READONLY" class="ve-option">只读</el-radio-button>
                      <el-radio-button label="HIDDEN" class="ve-option">隐藏</el-radio-button>
                    </el-radio-group>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="behaviorBind" />
                  </div>
                </div>
              </div>
              <s-field-size :form-conf="formConf" :active-data="activeData" />
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="显示边框" tooltip="属性：border" />
                </div>
                <div class="lc-field-body">
                  <div class="ve-bool-control">
                    <el-switch v-model="activeData.border" />
                  </div>
                </div>
              </div>
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="显示序号" tooltip="属性：showIndex" />
                </div>
                <div class="lc-field-body">
                  <div class="ve-bool-control">
                    <el-switch v-model="activeData.showIndex" />
                  </div>
                </div>
              </div>
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="显示操作" tooltip="属性：showActions" />
                </div>
                <div class="lc-field-body">
                  <div class="ve-bool-control">
                    <el-switch v-model="activeData.showActions" />
                  </div>
                </div>
              </div>
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="新增按钮" tooltip="属性：addButtonText" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-text-control">
                      <input v-model="activeData.addButtonText" class="ve-input" placeholder="请输入" type="text">
                    </div>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="addButtonTextBind" />
                  </div>
                </div>
              </div>
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="状态" tooltip="属性：addButtonBehavior" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <el-radio-group v-model="activeData.addButtonBehavior" class="ve-choice-control ve-compact">
                      <el-radio-button label="NORMAL" class="ve-option">普通</el-radio-button>
                      <el-radio-button label="DISABLE" class="ve-option">禁用</el-radio-button>
                      <el-radio-button label="HIDDEN" class="ve-option">隐藏</el-radio-button>
                    </el-radio-group>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="addButtonBehaviorBind" />
                  </div>
                </div>
              </div>
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="删除按钮" tooltip="属性：delButtonText" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-text-control">
                      <input v-model="activeData.delButtonText" class="ve-input" placeholder="请输入" type="text">
                    </div>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="delButtonTextBind" />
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
  name: "SDescriptionsProp",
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
      activeTab: 'prop'
    }
  },
  methods: {
    behaviorChange(val) {
      this.activeData.disabled = val === 'DISABLED';
      this.activeData.readonly = val === 'READONLY';
      this.activeData.hidden = val === 'HIDDEN';
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
