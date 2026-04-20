<template>
  <div class="skeleton-stagebox" style="height: calc(100% - 30px)">
    <div class="skeleton-stagebox-stage">
      <div class="skeleton-stagebox-stagebacker">
        <svg-icon icon-class="ve-arrow" class-name="ve-svgicon skeleton-stagebox-stage-arrow" @click="close" />
        <span class="skeleton-stagebox-stage-title">风格样式</span>
        <svg-icon icon-class="ve-exit" class-name="ve-svgicon skeleton-stagebox-stage-exit" @click="close" />
      </div>
      <div class="skeleton-stagebox-stage-content">
        <div id="@design-TablePc-mobileMode" class="lc-field lc-inline-field">
          <div class="lc-field-head">
            <lc-field-label title="展示风格" tooltip="属性：mobileMode" :underline="false" />
          </div>
          <div class="lc-field-body">
            <el-radio-group v-model="activeData.mobile.mode" class="ve-choice-control ve-compact">
              <el-radio-button label="normal" class="ve-option">默认</el-radio-button>
              <el-radio-button label="card" class="ve-option">卡片</el-radio-button>
            </el-radio-group>
          </div>
        </div>
        <div id="@design-TablePc-mobileExpandViewMode" class="lc-field lc-inline-field">
          <div class="lc-field-head">
            <lc-field-label title="展开方式" tooltip="属性：mobileExpandViewMode" :underline="false" />
          </div>
          <div class="lc-field-body">
            <el-radio-group v-model="activeData.mobile.expandViewMode" class="ve-choice-control ve-compact">
              <el-radio-button label="normal" class="ve-option">原地展开</el-radio-button>
              <el-radio-button label="detail" class="ve-option">详情视图</el-radio-button>
            </el-radio-group>
          </div>
        </div>
        <div id="@design-TablePc-mobileDefaultCardColumns" class="lc-field lc-inline-field">
          <div class="lc-field-head">
            <lc-field-label title="默认字段数" tooltip="属性：defaultCardColumns" :underline="false" />
          </div>
          <div class="lc-field-body">
            <div class="lc-setter-mixed">
              <div class="ve-number-control">
                <el-input-number v-model="activeData.mobile.defaultCardColumns" :min="1" />
              </div>
              <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData.mobile" name="defaultCardColumnsBind" />
            </div>
          </div>
        </div>
        <div id="@design-TablePc-mobileActionsStyle" class="lc-field lc-inline-field">
          <div class="lc-field-head">
            <lc-field-label title="操作风格" tooltip="属性：actionsStyle" :underline="false" />
          </div>
          <div class="lc-field-body">
            <el-radio-group v-model="activeData.mobile.actionsStyle" class="ve-choice-control ve-compact">
              <el-radio-button label="normal" class="ve-option">抽屉</el-radio-button>
              <el-radio-button label="button" class="ve-option">按钮</el-radio-button>
            </el-radio-group>
          </div>
        </div>
        <div id="@design-TablePc-mobileMargin" class="lc-field lc-inline-field">
          <div class="lc-field-head">
            <lc-field-label title="默认外边距" tooltip="属性：mobileMargin" :underline="false" />
          </div>
          <div class="lc-field-body">
            <div class="lc-setter-mixed">
              <div class="ve-number-control">
                <el-input-number v-model="activeData.mobile.margin" />
              </div>
              <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData.mobile" name="marginBind" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { PageSizeList } from "@/components/SFormDesign/config/form/Grid";

export default {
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
      type: Object,
      default: null
    }
  },
  data() {
    return {
      PageSizeList: PageSizeList
    }
  },
  methods: {
    close() {
      this.$emit('close');
    }
  }
}
</script>
