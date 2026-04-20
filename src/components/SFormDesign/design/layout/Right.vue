<template>
  <div class="lc-right-area engine-tabpane lc-area-visible" v-bind="$attrs" v-on="$listeners">
    <template v-if="isWorkflow">
      <div class="lc-panel">
        <div class="lc-settings-main">
          <s-workflow-prop :form-conf="formConf" :drawing-list="drawingList" :entity="entity" :form-prop="formProp" />
        </div>
      </div>
    </template>
    <template v-else>
      <div v-if="!activeData" class="lc-settings-notice">请在左侧画布选中节点</div>
      <div v-else class="lc-panel">
        <div class="lc-settings-main">
          <template v-if="isActivePage || isActiveForm">
            <!-- 表单、页面属性 -->
            <s-page-prop v-if="isActivePage" :form-conf="formConf" :drawing-list="drawingList" :entity="entity" />
            <!-- 表单、页面属性 -->
            <s-form-prop v-if="isActiveForm" :form-conf="formConf" :drawing-list="drawingList" :entity="entity" />
          </template>
          <template v-else>
            <!-- Layouts begin -->
            <template v-if="isLayoutTag || isColumnsItemLayout || isBorderLayoutItem" style="height: 100%;">
              <!-- 上下布局 -->
              <s-flow-layout-prop v-if="isFlowLayout" :active-data="activeData" :form-conf="formConf" :drawing-list="drawingList" :entity="entity" />
              <!-- 上下布局 -->
              <s-table-layout-prop v-if="isTableLayout" :active-data="activeData" :form-conf="formConf" :drawing-list="drawingList" :entity="entity" />
              <!-- 上左右布局 -->
              <s-border-layout-prop v-if="isBorderLayout" :active-data="activeData" :form-conf="formConf" :drawing-list="drawingList" :entity="entity" />
              <s-border-layout-item-prop v-if="isBorderLayoutItem" :active-data="activeData" :form-conf="formConf" :drawing-list="drawingList" :entity="entity" />
              <!-- 布局容器 -->
              <s-columns-layout-prop v-if="isColumnsLayout" :active-data="activeData" :form-conf="formConf" :drawing-list="drawingList" :entity="entity" />
              <s-columns-layout-item-prop v-if="isColumnsItemLayout" :active-data="activeData" :form-conf="formConf" :drawing-list="drawingList" :entity="entity" />
              <!-- 容器 -->
              <s-container-layout-prop v-if="isContainerLayout" :active-data="activeData" :form-conf="formConf" :drawing-list="drawingList" :entity="entity" />
              <!-- 选显卡 -->
              <s-tabs-layout-prop v-if="isTabsLayout" :active-data="activeData" :form-conf="formConf" :drawing-list="drawingList" :entity="entity" />
              <!-- 分组 -->
              <s-group-layout-prop v-if="isGroupLayout" :active-data="activeData" :form-conf="formConf" :drawing-list="drawingList" :entity="entity" />
            <!-- Layouts end -->
            </template>
            <template v-else>
              <s-basic-index :active-data="activeData" :form-conf="formConf" :drawing-list="drawingList" :entity="entity" />
              <s-form-index :active-data="activeData" :form-conf="formConf" :drawing-list="drawingList" :entity="entity" />
              <s-adv-index :active-data="activeData" :form-conf="formConf" :drawing-list="drawingList" :entity="entity" />
              <s-mobile-index :active-data="activeData" :form-conf="formConf" :drawing-list="drawingList" :entity="entity" />
            </template>
          </template>
        </div>
      </div>
    </template>
  </div>
</template>
<script>
import { SPageProp, SFormProp, SBasicIndex, SFormIndex, SAdvIndex, SMobileIndex, SWorkflowProp, Props } from '../rightarea';
import { isTag, isLayoutTag } from "@/components/SFormDesign/config/Tags";

export default {
  components: {
    SPageProp,
    SFormProp,
    SBasicIndex,
    SFormIndex,
    SAdvIndex,
    SMobileIndex,
    SWorkflowProp,
    SFlowLayoutProp: Props.SFlowLayoutProp,
    STableLayoutProp: Props.STableLayoutProp,
    SBorderLayoutProp: Props.SBorderLayoutProp,
    SBorderLayoutItemProp: Props.SBorderLayoutItemProp,
    SColumnsLayoutProp: Props.SColumnsLayoutProp,
    SColumnsLayoutItemProp: Props.SColumnsLayoutItemProp,
    SContainerLayoutProp: Props.SContainerLayoutProp,
    STabsLayoutProp: Props.STabsLayoutProp,
    SGroupLayoutProp: Props.SGroupLayoutProp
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
    },
    isWorkflow: {
      type: Boolean,
      default: false
    },
    formProp: {
      type: Object,
      default: null
    }
  },
  computed: {
    isActivePage() {
      return this.type === 'page';
    },
    isActiveForm() {
      return this.type === 'form';
    },
    isLayoutTag() {
      return isLayoutTag(this.activeData.__config__.tagKey);
    },
    isTextField() {
      return isTag(this.activeData, 'textfield', 'textarea');
    },
    isFlowLayout() {
      return isTag(this.activeData, 'flowLayout');
    },
    isTableLayout() {
      return isTag(this.activeData, 'tableLayout');
    },
    isBorderLayout() {
      return isTag(this.activeData, 'borderLayout');
    },
    isBorderLayoutItem() {
      return isTag(this.activeData, 'borderLayoutItem');
    },
    isColumnsLayout() {
      return isTag(this.activeData, 'columnsLayout');
    },
    isColumnsItemLayout() {
      return isTag(this.activeData, 'columnsLayoutItem');
    },
    isContainerLayout() {
      return isTag(this.activeData, 'containerLayout') || isTag(this.activeData, 'formContainerLayout') ;
    },
    isTabsLayout() {
      return isTag(this.activeData, 'tabsLayout');
    },
    isGroupLayout() {
      return isTag(this.activeData, 'groupLayout');
    }
  }
}
</script>
<style>
  .lc-settings-notice {
    text-align: center;
    font-size: 12px;
    color: var(--color-text, rgba(0, 0, 0, .6));
    padding: 50px 15px 0;
  }

  .lc-panel {
    height: 100%;
    width: 100%;
  }
</style>
