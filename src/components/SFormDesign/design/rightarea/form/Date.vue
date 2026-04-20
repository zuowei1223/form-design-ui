<template>
  <div v-if="!!activeData" v-bind="$attrs" class="lc-settings-tabs">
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
              <!--<s-label-tips :form-conf="formConf" :active-data="activeData"></s-label-tips>-->
              <div id="@design-DateField-hasClear" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="清除按钮" tooltip="属性：hasClear" />
                </div>
                <div class="lc-field-body">
                  <div class="ve-bool-control">
                    <el-switch v-model="activeData.hasClear" />
                  </div>
                </div>
              </div>
              <s-default-value
                v-if="activeData.__config__.tagKey==='date-picker'"
                :form-conf="formConf"
                :drawing-list="drawingList"
                :active-data="activeData"
                type="date"
                :entity="entity"
              />
              <div v-if="activeData.__config__.tagKey==='date-range'" id="@design-DateField-defaultValue" class="lc-field lc-accordion-field">
                <div class="lc-field-head">
                  <lc-field-label title="默认值" tooltip="属性：defaultValue" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-field lc-plain-field">
                    <div class="lc-field-body">
                      <div class="lc-setter-object lc-block-setter">
                        <div id="@design-CascadeDateField-start" class="lc-field lc-inline-field">
                          <div class="lc-field-head">
                            <lc-field-label title="开始日期" tooltip="属性：start" />
                          </div>
                          <div class="lc-field-body">
                            <div class="ve-date-control">
                              <el-date-picker v-model="activeData.__config__.start" type="date" class="ve-input" placeholder="请选择日期" style="width: 100%;" />
                            </div>
                          </div>
                        </div>
                        <div id="@design-CascadeDateField-end" class="lc-field lc-inline-field">
                          <div class="lc-field-head">
                            <lc-field-label title="结束日期" tooltip="属性：start" />
                          </div>
                          <div class="lc-field-body">
                            <div class="ve-date-control">
                              <el-date-picker v-model="activeData.__config__.defaultValue" type="date" class="ve-input" placeholder="请选择日期" style="width: 100%;" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div id="@design-DateField-disabledDate" class="lc-field lc-accordion-field">
                <div class="lc-field-head">日期时间设置</div>
                <div class="lc-field-body">
                  <div class="lc-setter-object lc-block-setter">
                    <div id="@design-DateField-type" class="lc-field lc-inline-field">
                      <div class="lc-field-head">日期类型</div>
                      <div class="lc-field-body">
                        <el-select v-model="activeData.type" class="ve-choice-control ve-compact">
                          <el-option value="year" label="年" />
                          <el-option value="month" label="年月" />
                          <el-option value="date" label="年月日" />
                          <el-option value="datetime" label="年月日时分秒" />
                          <el-option value="daterange" label="日期范围" />
                          <el-option value="week" label="周" />
                          <el-option value="datefilter" label="日期筛选" />
                          <!--<el-option value="time" label="时间" />-->
                        </el-select>
                      </div>
                    </div>
                    <SDateRange
                      :form-conf="formConf"
                      :drawing-list="drawingList"
                      :active-data="activeData"
                      :entity="entity"
                    />
                    <SDateFormatter
                      :form-conf="formConf"
                      :active-data="activeData"
                      :entity="entity"
                    />
                    <div id="@design-DateField-rang-type" class="lc-field lc-inline-field">
                      <div class="lc-field-head">限制可输入<br>日期范围</div>
                      <div class="lc-field-body">
                        <el-select v-model="activeData.disabledDate.type" size="mini">
                          <el-option v-for="item in disabledDateTypeList" :key="item.value" :value="item.value" :label="item.label" />
                        </el-select>
                      </div>
                    </div>
                    <template v-if="activeData.disabledDate.type==='range'">
                      <div id="@design-DateField-start" class="lc-field lc-inline-field">
                        <div class="lc-field-head">开始时间</div>
                        <div class="lc-field-body">
                          <div class="ve-date-control">
                            <el-date-picker v-model="activeData.disabledDate.start" type="date" class="ve-input" placeholder="请选择日期" style="width: 100%;" />
                          </div>
                        </div>
                      </div>
                      <div id="@design-DateField-end" class="lc-field lc-inline-field">
                        <div class="lc-field-head">
                          <lc-field-label title="结束时间" tooltip="属性：end" />
                        </div>
                        <div class="lc-field-body">
                          <div class="ve-date-control">
                            <el-date-picker v-model="activeData.disabledDate.end" type="date" class="ve-input" placeholder="请选择日期" style="width: 100%;" />
                          </div>
                        </div>
                      </div>
                    </template>
                    <template v-if="activeData.disabledDate.type==='custom'">
                      <div class="lc-field lc-plain-field">
                        <div class="lc-field-body">
                          <div v-if="activeData.disabledDate.customScript" class="vs-action-current">
                            <div class="vs-action-current-value">{{ getCustomScriptActionName() }}</div>
                            <div class="vs-action-current-icons">
                              <svg-icon icon-class="lt-setting" class-name="ve-svgicon" @click="editCustomScriptAction" />
                              <svg-icon icon-class="vs-action-delete" class-name="ve-svgicon" @click="unbindCustomScriptAction" />
                            </div>
                          </div>
                          <div v-if="!activeData.disabledDate.customScript" class="vs-action">
                            <button type="button" class="vs-action-button" @click="bindCustomScriptAction">绑定动作</button>
                          </div>
                        </div>
                      </div>
                    </template>
                    <template v-if="!!customScriptActionProp">
                      <action-dialog
                        title="自定义限制"
                        :form-conf="formConf"
                        :active-data="activeData"
                        :visible.sync="customScriptActionModalVisible"
                        :action-prop="customScriptActionProp"
                        @confirm="confirmCustomScriptActionProp"
                      />
                    </template>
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
import { deepClone, toggleClass } from "@/utils";
import { DateFormatList, DisabledDateTypeList } from "@/components/SFormDesign/config/form/DatePicker";
import { createNewAction } from "@/components/SFormDesign/config/PageAction";
import ActionDialog from "@/components/SFormDesign/formula/ActionDialog";
import SDateFormatter from "../ui/DateFormatter";
import SDateRange from "./DateRange";

export default {
  name: 'SDateProp',
  components: {
    ActionDialog,
    SDateRange,
    SDateFormatter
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
      customScriptActionModalVisible: false,
      customScriptActionProp: null,
      disabledDateTypeList: DisabledDateTypeList,
      dateFormatList: DateFormatList
    }
  },
  mounted() {
  },
  methods: {
    getCustomScriptActionName() {
      const actionProp = this.activeData.disabledDate.customScript;
      if (actionProp.actionScope === 'page' && actionProp.actionName !== 'addNewAction') {
        return actionProp.actionName;
      }
      return '自定义动作';
    },
    bindCustomScriptAction() {
      this.customScriptActionProp = createNewAction('disabledDate');
      this.customScriptActionModalVisible = true;
    },
    unbindCustomScriptAction() {
      this.activeData.disabledDate.customScript = this.customScriptActionProp = null;
      this.customScriptActionModalVisible = false;
    },
    editCustomScriptAction() {
      this.customScriptActionProp = deepClone(this.activeData.disabledDate.customScript);
      this.customScriptActionModalVisible = true;
    },
    confirmCustomScriptActionProp(actionProp) {
      this.activeData.disabledDate.customScript = actionProp;
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
