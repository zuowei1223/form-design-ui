<template>
  <div v-if="isFormTag" style="height: 100%;" v-bind="$attrs" v-on="$listeners">
    <!-- 显示字段 -->
    <s-display-field v-if="isDisplayed" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
    <template v-else>
      <!-- 输入框属性 -->
      <s-textfield v-if="isTextField" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- 数字输入框属性 -->
      <s-numberfield v-if="isNumberField" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- 单选按钮属性 -->
      <s-radio v-if="isRadio" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- 多选按钮属性 -->
      <s-checkbox v-if="isCheckbox" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- 下拉选择框属性 -->
      <s-select v-if="isSelect" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- 日期选择 -->
      <s-date v-if="isDate" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- 级联选择 -->
      <s-cascader v-if="isCascader" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- 富文本 -->
      <s-richtext v-if="isRichtext" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- 上传附件 -->
      <s-upload v-if="isUpload" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- 评分 -->
      <s-rate v-if="isRate" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- 树 -->
      <s-tree v-if="isTree" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- Gantt -->
      <s-gantt v-if="isGantt" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- 表格 -->
      <s-grid v-if="isGrid" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- 表格:明细表 -->
      <s-grid-detail v-if="isGridDetail" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- 表格:选择器 -->
      <s-grid-selector v-if="isGridSelector" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- 表格:移动端 -->
      <s-grid-mobile v-if="isGridMobile" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- 表格 -->
      <s-grid-mobile-list v-if="isGridMobileList" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- 表格:报表 -->
      <s-grid-report v-if="isGridReport" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- 子表单 -->
      <s-form-sub v-if="isFormSub" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- 表格 -->
      <s-form-subject v-if="isFormSubject" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- 表格 -->
      <s-form-detail v-if="isFormDetail" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- 审批记录 -->
      <s-workflow-list v-if="isWorkflowList" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- 附件列表 -->
      <s-attachment-list v-if="isAttachmentList" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- 附件列表 -->
      <s-data-log v-if="isDataLog" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- 明细 -->
      <s-table-field v-if="isList" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <!-- 描述表格 -->
      <s-descriptions v-if="isDescriptions" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
    </template>
  </div>
</template>
<script>
import STextfield from "./Textfield";
import SNumberfield from "./Numberfield";
import SRadio from "./Radio";
import SCheckbox from "./Checkbox";
import SSelect from "./Select";
import SDate from "./Date";
import SCascader from "./Cascader";
import SRichtext from "./Richtext";
import SUpload from "./Upload";
import SRate from "./Rate";
import STree from "./Tree";
import SGantt from "./Gantt";
import SGrid from "./Grid";
import SGridDetail from "./GridDetail";
import SGridSelector from "./GridSelector";
import SGridMobile from "./mobile/GridMobile"
import SGridMobileList from "./GridMobileList"
import SGridReport from "./report/GridReport"
import SFormSubject from "./FormSubject";
import SFormDetail from "./FormDetail";
import SFormSub from "./FormSub"
import SAttachmentList from "./AttachmentList";
import SWorkflowList from "./WorkflowList";
import SDataLog from "./DataLog"
import STableField from "./TableField";
import SDescriptions from "./Descriptions";
import SDisplayField from "./DisplayField";

import { isTag, isFormTag } from "@/components/SFormDesign/config/Tags";

const extra_keys = ['gantt', 'form-sub', 'grid-report', 'grid-mobile', 'grid-mobile-list', 'grid-detail', 'grid-selector', 'form-subject', 'form-detail', 'attachment-list', 'workflow-list', 'data-log']

export default {
  components: {
    SDisplayField,
    STextfield,
    SNumberfield,
    SRadio,
    SCheckbox,
    SSelect,
    SDate,
    SRate,
    SCascader,
    SRichtext,
    SUpload,
    STree,
    SGantt,
    SGrid,
    SGridDetail,
    SGridSelector,
    SGridMobile,
    SGridMobileList,
    SGridReport,
    SFormSubject,
    SFormSub,
    SFormDetail,
    SAttachmentList,
    SWorkflowList,
    SDataLog,
    STableField,
    SDescriptions
  },
  props: {
    activeData: {
      type: Object,
      default: null
    },
    formConf: {
      required: true,
      type: Object
    },
    drawingList: {
      required: true,
      type: Array
    },
    type: {
      type: String,
      default: 'form-item'
    },
    entity: {
      type: Object,
      default: null
    }
  },
  computed: {
    isDisplayed() {
      return !!this.activeData.isDisplayed
    },
    isFormTag() {
      const tagKey = this.activeData.__config__.tagKey
      return isFormTag(tagKey) || extra_keys.indexOf(tagKey) > -1;
    },
    isFormSub() {
      return isTag(this.activeData, 'form-sub');
    },
    isTextField() {
      return isTag(this.activeData, 'textfield', 'textarea');
    },
    isNumberField() {
      return isTag(this.activeData, 'numberfield');
    },
    isRadio() {
      return isTag(this.activeData, 'radio');
    },
    isCheckbox() {
      return isTag(this.activeData, 'checkbox');
    },
    isSelect() {
      return isTag(this.activeData, 'select', 'select-multiple');
    },
    isDate() {
      return isTag(this.activeData, 'date-picker', 'date-range');
    },
    isCascader() {
      return isTag(this.activeData, 'cascader');
    },
    isRate() {
      return isTag(this.activeData, 'rate');
    },
    isRichtext() {
      return isTag(this.activeData, 'rich-text');
    },
    isUpload() {
      return isTag(this.activeData, 'upload', 'upload-image');
    },
    isTree() {
      return isTag(this.activeData, 'tree');
    },
    isGrid() {
      return isTag(this.activeData, 'grid');
    },
    isGridDetail() {
      return isTag(this.activeData, 'grid-detail');
    },
    isGridSelector() {
      return isTag(this.activeData, 'grid-selector');
    },
    isGridMobile() {
      return isTag(this.activeData, 'grid-mobile');
    },
    isGridMobileList() {
      return isTag(this.activeData, 'grid-mobile-list');
    },
    isGridReport() {
      return isTag(this.activeData, 'grid-report');
    },
    isGantt() {
      return isTag(this.activeData, 'gantt');
    },
    isFormSubject() {
      return isTag(this.activeData, 'form-subject');
    },
    isFormDetail() {
      return isTag(this.activeData, 'form-detail');
    },
    isAttachmentList() {
      return isTag(this.activeData, 'attachment-list');
    },
    isWorkflowList() {
      return isTag(this.activeData, 'workflow-list');
    },
    isDataLog() {
      return isTag(this.activeData, 'data-log')
    },
    isList() {
      return isTag(this.activeData, 'table-field');
    },
    isDescriptions() {
      return isTag(this.activeData, 'descriptions');
    }
  }
}
</script>
