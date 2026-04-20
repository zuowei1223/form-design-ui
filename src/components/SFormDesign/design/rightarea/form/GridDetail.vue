<template>
  <div v-if="!!activeData && onLoaded" class="lc-settings-tabs s-grid-settings-pane" v-bind="$attrs" v-on="$listeners">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div v-if="activePanel==='main'" class="lc-settings-pane">
            <div class="lc-settings-content">
              <s-component-id :form-conf="formConf" :active-data="activeData" />
              <div id="@design-componentId" class="lc-field lc-inline-field">
                <div class="lc-field-head">关联表单</div>
                <div class="lc-field-body">
                  <div class="vs-i18n-wrapper">
                    <div class="ve-text-control vs-i18n">
                      <input v-model="activeData.__associate_form__.form.code" class="ve-input" :readonly="true">
                    </div>
                    <div class="vs-i18n-trigger" @click="copyClipboard">
                      <div class="ve-icon-button ve-icon-button-default ve-i18n-icon" data-tip="复制">
                        <svg-icon icon-class="action-copy" class-name="ve-svgicon" />
                      </div>
                    </div>
                    <div class="vs-micro-text-egg" />
                  </div>
                </div>
              </div>
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">数据主键</div>
                <div class="lc-field-body">
                  <el-input v-model="activeData.primaryKey" size="mini" disabled />
                </div>
              </div>
              <template v-if="entity.type==='Edit'">
                <div class="lc-field lc-inline-field">
                  <div class="lc-field-head">初始化<br>显示空行</div>
                  <div class="lc-field-body el-input-number-left">
                    <el-input-number v-model.number="activeData.autoRows" size="mini" controls-position="right" :min="0" :max="10" />
                  </div>
                </div>
                <div class="lc-field lc-inline-field">
                  <div class="lc-field-head">
                    启用表格
                    <el-tooltip effect="dark" content="不启用不会保存数据" placement="top"><el-button type="text" style="color: #F56C6C;" icon="el-icon-question" /></el-tooltip>
                  </div>
                  <div class="lc-field-body">
                    <el-switch v-model="activeData.editable" size="mini" />
                  </div>
                </div>
                <div v-if="activeData.editable" class="lc-field lc-inline-field">
                  <div class="lc-field-head">编辑模式</div>
                  <div class="lc-field-body">
                    <el-radio-group v-model="activeData.editMode" class="ve-choice-control ve-compact">
                      <el-radio-button label="cell" class="ve-option">单元格</el-radio-button>
                      <el-radio-button label="row" class="ve-option" :disabled="true">行编辑</el-radio-button>
                      <el-radio-button label="dialog" class="ve-option" :disabled="true">对话框</el-radio-button>
                      <!--<el-radio-button label="icon-text">图标+文字</el-radio-button>-->
                    </el-radio-group>
                  </div>
                </div>
              </template>
              <!--<div class="lc-field lc-inline-field">
                <div class="lc-field-head">表格布局</div>
                <div class="lc-field-body">
                  <el-radio-group v-model="activeData.tableLayout" class="ve-choice-control ve-compact">
                    <el-radio-button label="auto" class="ve-option">自动高度</el-radio-button>
                    <el-radio-button label="fixed" class="ve-option">固定高度</el-radio-button>
                  </el-radio-group>
                </div>
              </div>
              <div v-if="activeData.tableLayout === 'fixed'" class="lc-field lc-inline-field">
                <div class="lc-field-head">表格高度</div>
                <div class="lc-field-body">
                  <el-input-number v-model.number="activeData.tableHeight" controls-position="right" :min="0" :max="2000" type="number" size="mini" />
                  <span class="el-input-group__append" style="height: 28px; line-height: 28px; padding-left: 10px;">px</span>
                </div>
              </div>-->
              <SGridColumn :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" :form="entity.form" />
              <GridSummaryColumn :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <SGridOrder :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <FieldCondition :form-conf="formConf" :active-data="activeData" :entity="entity" :form-code="activeData.__associate_form__.form.code" />
              <SGridRow :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <SGridHeader :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <SGridDataSource :is-detail="true" :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <div class="lc-field lc-entry-field">
                <div class="lc-field-head" @click="clickSubPane('GridActionColumn')">
                  <div class="lc-field-title"><span class="lc-title">操作列</span></div>
                  <i class="next-icon next-icon-arrow-right next-xs lc-field-icon" />
                </div>
              </div>
              <div class="lc-field lc-entry-field">
                <div class="lc-field-head" @click="clickSubPane('GridTree')">
                  <div class="lc-field-title"><span class="lc-title">可折叠/树形表格</span></div>
                  <i class="next-icon next-icon-arrow-right next-xs lc-field-icon" />
                </div>
              </div>
              <div id="@design-TablePc-events" class="lc-field lc-accordion-field">
                <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
                  <lc-field-label title="高级" tooltip="属性：" />
                  <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
                </div>
                <div class="lc-field-body">
                  <s-component-events :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" field="events" type="grid" />
                </div>
              </div>
            </div>
          </div>
          <s-grid-action-column
            v-if="activePanel==='GridActionColumn'"
            :entity="entity"
            :form-conf="formConf"
            :drawing-list="drawingList"
            :active-data="activeData"
            :is-detail="true"
            @close="closeSubPane('GridActionColumn')"
          />
          <s-grid-toolbar
            v-if="activePanel==='GridToolbar'"
            :entity="entity"
            :form-conf="formConf"
            :drawing-list="drawingList"
            :active-data="activeData"
            @close="closeSubPane('GridToolbar')"
          />
          <s-grid-theme
            v-if="activePanel==='GridTheme'"
            :entity="entity"
            :form-conf="formConf"
            :drawing-list="drawingList"
            :active-data="activeData"
            @close="closeSubPane('GridTheme')"
          />
          <s-grid-selection
            v-if="activePanel==='GridSelection'"
            :entity="entity"
            :form-conf="formConf"
            :drawing-list="drawingList"
            :active-data="activeData"
            @close="closeSubPane('GridSelection')"
          />
          <s-grid-tree
            v-if="activePanel==='GridTree'"
            :entity="entity"
            :form-conf="formConf"
            :drawing-list="drawingList"
            :active-data="activeData"
            @close="closeSubPane('GridTree')"
          />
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
import handleClipboard from "@/utils/clipboard";
import { deepClone, toggleClass } from "@/utils";
import { defaultQueryParams } from "@/components/SFormDesign/config/form/constants";
import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";
import SGridColumn from "./grid/GridColumn";
import GridSummaryColumn from "./grid/GridSummaryColumn";
import SGridOrder from "./grid/GridOrder";
import SGridRow from "./grid/GridRow";
import SGridHeader from "./grid/GridHeader";
import SGridActionColumn from "./grid/GridActionColumn";
import SGridToolbar from "./grid/GridToolbar";
import SGridTheme from "./grid/GridTheme";
import SGridSelection from "./grid/GridSelection";
import SGridTree from "./grid/GridTree";
import SGridDataSource from "./grid/GridDataSource"
import FieldCondition from "@/components/SFormDesign/design/rightarea/ui/FieldCondition";
import FormDefinitionApi from "@/api/metadata/FormDefinitionApi";

export default {
  name: 'SGridDetailProp',
  components: {
    SGridColumn,
    GridSummaryColumn,
    SGridOrder,
    SGridRow,
    SGridHeader,
    SGridActionColumn,
    SGridToolbar,
    SGridTheme,
    SGridSelection,
    SGridTree,
    SGridDataSource,
    FieldCondition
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
      type: Object,
      default: null
    }
  },
  data() {
    return {
      onLoaded: false,
      activeTab: 'prop',
      activePanel: 'main'
    }
  },
  computed: {
    formCode() {
      return this.activeData.__associate_form__ && this.activeData.__associate_form__.form.code
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const vm = this
      if (!vm.activeData.queryParams) {
        vm.$set(vm.activeData, 'queryParams', deepClone(defaultQueryParams))
      }
      if (!vm.activeData.contentStyleProp) {
        vm.$set(vm.activeData, 'contentStyleProp', deepClone(ContentStyle))
        vm.$set(vm.activeData, 'style', {});
      }
      FormDefinitionApi.getById(vm.activeData.__associate_form__.form.id).then(res => {
        vm.form = res.data.model
        vm.onLoaded = true
      })
    },
    clickSubPane(panel) {
      this.activePanel = panel;
    },
    closeSubPane(panel) {
      this.activePanel = 'main';
    },
    copyClipboard(event) {
      const componentId = this.activeData && this.activeData.__config__.componentId || '';
      handleClipboard(componentId, event);
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
<style lang="less">
  .vs-list {
    ul {
      margin-bottom: 0;
    }

    .vs-list-title {
      box-sizing: border-box;
      overflow: hidden;
      width: 100%;
      line-height: 18px;

      li {
        float: left;
      }

      li.vs-title-li {
        margin: 5px 0;
        padding: 5px 6px;
        text-overflow: ellipsis;
        white-space: nowrap;
        overflow: hidden;
      }

      li.vs-text-control {
        padding: 0 2px;
        margin: 4px 0;

        .engine-field-body {
          margin: 0;
        }
      }
    }

    .ve-sortable-card {
      border-top: 1px solid #fff;
      background-color: var(--color-block-background-light, rgba(31, 56, 88, .04));
      border-radius: 3px;
      margin-bottom: 8px;

      .vs-listitem {
        position: relative;
        outline: none;
        display: flex;
        align-items: stretch;
        padding-left: 4px;

        .vs-listitem-body {
          line-height: 28px;
          flex: 1;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }
    }
  }

  .s-grid-settings-pane {
    .skeleton-stagebox {
      margin-bottom: 20px;
    }
  }

  .el-input-number-left {
    .el-input-number input.el-input__inner {
      text-align: left;
    }
  }
</style>
