<template>
  <div v-if="!!activeData" class="lc-settings-tabs">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane">
            <div class="lc-settings-content">
              <s-component-id :form-conf="formConf" :active-data="activeData" />
              <s-field-span :form-conf="formConf" :active-data="activeData" />

              <div class="lc-field lc-block-field">
                <div class="lc-field-head">
                  <lc-field-label title="布局" tooltip="属性：" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-field lc-plain-field">
                    <div class="lc-field-body">
                      <div class="vs-columns-layout">
                        <ul class="vs-columns-layout-list">
                          <li
                            v-for="item in columnLayoutStyles"
                            :key="item.value"
                            :class="{selected: activeData.columns === item.value}"
                            class="vs-columns-layout-option"
                            @click="layoutClick(item)"
                          >
                            <div class="vs-columns-layout-icon" :class="item.iconClass" />
                          </li>
                          <li v-if="activeData.isCustom" class="vs-columns-layout-option selected">
                            <div class="vs-columns-layout-icon icon-custom" />
                          </li>
                        </ul>
                        <div class="ve-field ve-accordion2-field">
                          <div class="ve-field-head">
                            <div class="ve-field-head-title-group">
                              <span class="ve-field-title">列比例</span>
                            </div>
                            <div class="ve-field-title-content">
                              <div class="ve-text-control vs-columns-layout-text-input">
                                <input v-model="activeData.columns" class="ve-input" placeholder="请严格按照格式输入，每一行可用 12 格，支持多行" type="text">
                              </div>
                            </div>
                          </div>
                          <div class="ve-field-split-line" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="lc-field lc-plain-field">
                    <div class="lc-field-body">
                      <div class="vs-columns-gap">
                        <div class="ve-field ve-accordion2-field">
                          <div class="ve-field-head">
                            <div class="ve-field-head-title-group">
                              <span class="ve-field-title">列间距</span>
                            </div>
                            <div class="ve-field-title-content">
                              <div class="ve-select-control vs-style-select" tabindex="1">
                                <div class="ve-select-entry">
                                  <el-select v-model="activeData.columnGap" size="mini">
                                    <el-option v-for="item in sizeList" :key="item.value" :value="item.value" :label="item.label" />
                                  </el-select>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="ve-field-split-line" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="lc-field lc-plain-field">
                    <div class="lc-field-body">
                      <div class="vs-columns-gap">
                        <div class="ve-field ve-accordion2-field">
                          <div class="ve-field-head">
                            <div class="ve-field-head-title-group">
                              <span class="ve-field-title">行间距</span>
                            </div>
                            <div class="ve-field-title-content">
                              <div class="ve-select-control vs-style-select" tabindex="1">
                                <div class="ve-select-entry">
                                  <el-select v-model="activeData.rowGap" size="mini">
                                    <el-option v-for="item in sizeList" :key="item.value" :value="item.value" :label="item.label" />
                                  </el-select>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="ve-field-split-line" />
                        </div>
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
                  <div id="@design-ColumnsLayout-displayMobile" class="lc-field lc-block-field">
                    <div class="lc-field-head">
                      <lc-field-label title="排列方式" tooltip="属性：displayMobile" />
                    </div>
                    <div class="lc-field-body">
                      <el-radio-group v-model="activeData.displayMobile" class="ve-choice-control ve-compact ve-icon-30">
                        <el-radio-button label="vertical" class="ve-option">
                          <el-tooltip content="vertical" placement="top"><svg-icon class-name="ve-svgicon" icon-class="ve-display-vertical" /></el-tooltip>
                        </el-radio-button>
                        <el-radio-button label="horizontal" class="ve-option">
                          <el-tooltip content="horizontal" placement="top"><svg-icon class-name="ve-svgicon" icon-class="ve-display-horizontal" /></el-tooltip>
                        </el-radio-button>
                      </el-radio-group>
                    </div>
                  </div>
                  <div v-if="activeData.displayMobile === 'vertical'" class="lc-field lc-plain-field">
                    <div class="lc-field-body">
                      <div class="vs-columns-gap">
                        <div class="ve-field ve-accordion2-field">
                          <div class="ve-field-head">
                            <div class="ve-field-head-title-group">
                              <span class="ve-field-title">行间距</span>
                            </div>
                            <div class="ve-field-title-content">
                              <div class="ve-select-control vs-style-select" tabindex="1">
                                <div class="ve-select-entry">
                                  <el-select v-model="activeData.rowGapMobile" size="mini">
                                    <el-option v-for="item in sizeList" :key="item.value" :value="item.value" :label="item.label" />
                                  </el-select>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="ve-field-split-line" />
                        </div>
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
      <el-tab-pane label="高级" name="adv">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane">
            <layout-common :form-conf="formConf" :active-data="activeData" class="lc-settings-content" />
          </div>
        </el-scrollbar>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import { SizePxList } from "@/components/SFormDesign/config/Size";
import { ColumnLayoutStyles } from "@/components/SFormDesign/config/layout/ColumnsLayout";
import { toggleClass } from "@/utils";
import LayoutCommon from "./LayoutCommon";

export default {
  name: 'SColumnsLayoutProp',
  components: {
    LayoutCommon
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
    }
  },
  data() {
    return {
      sizeList: SizePxList,
      activeTab: 'prop',
      columnLayoutStyles: ColumnLayoutStyles
    }
  },
  watch: {
    'activeData.columns': function(val) {
      if (val && val.trim() !== val) {
        this.activeData.columns = val.trim();
      }
      this.activeData.isCustom = ColumnLayoutStyles.findIndex(e => e.value === val) < 0;
      // resizeColumnsLayoutItem(this.formConf, this.activeData);
    }
  },
  methods: {
    layoutClick(item) {
      this.activeData.columns = item.value;
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
<style lang="less">
  .vs-columns-layout {
    .vs-columns-layout-list {
      width: 256px;
      margin: 0 auto;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      justify-content: flex-start;
      .vs-columns-layout-option {
        display: flex;
        justify-content: center;
        width: 58px;
        height: 34px;
        border: 1px solid rgba(0,0,0,.2);
        margin: 3px;
        padding: 4px 0;
        border-radius: 5px;
        cursor: pointer;

        &:hover {
          border: 1px dashed #0079f2;
        }
        &.selected {
          border: 1px solid #0079f2;
        }

        .vs-columns-layout-icon {
          width: 50px;
          height: 24px;
          background-size: contain;
          background-position: 50%;

          &.icon-12 {
            background-image: url("images/icon-12.png");
          }
          &.icon-6-6 {
            background-image: url("images/icon-6-6.png");
          }
          &.icon-3-9 {
            background-image: url("images/icon-3-9.png");
          }
          &.icon-9-3 {
            background-image: url("images/icon-9-3.png");
          }
          &.icon-4-4-4 {
            background-image: url("images/icon-4-4-4.png");
          }
          &.icon-3-6-3 {
            background-image: url("images/icon-3-6-3.png");
          }
          &.icon-3-3-3-3 {
            background-image: url("images/icon-3-3-3-3.png");
          }
          &.icon-2-2-2-2-2-2 {
            background-image: url("images/icon-2-2-2-2-2-2.png");
          }
          &.icon-custom {
            background-image: url("images/custom.png");
          }
        }
      }
    }
  }
</style>
