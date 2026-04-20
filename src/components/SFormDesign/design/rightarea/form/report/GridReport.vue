<template>
  <div v-if="!!activeData && onLoaded" v-bind="$attrs" class="lc-settings-tabs s-grid-settings-pane" v-on="$listeners">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div v-if="activePanel==='main'" class="lc-settings-pane">
            <div class="lc-settings-content">
              <s-component-id :form-conf="formConf" :active-data="activeData" />
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">数据主键</div>
                <div class="lc-field-body">
                  <el-input v-model="activeData.primaryKey" size="mini" />
                </div>
              </div>
              <!--<template v-if="entity.type==='Edit'">
                <div class="lc-field lc-inline-field">
                  <div class="lc-field-head">启用编辑</div>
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
                      &lt;!&ndash;<el-radio-button label="icon-text">图标+文字</el-radio-button>&ndash;&gt;
                    </el-radio-group>
                  </div>
                </div>
              </template>-->
              <SGridColumn :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" :form="entity.form" />
              <SGridOrder :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <FieldCondition :form-conf="formConf" :active-data="activeData" :entity="entity" :form-code="activeData.__associate_form__.form.code" />
              <SGridRow :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <SGridHeader :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <SGridSearchForm ref="SGridSearchForm" :form-conf="formConf" :entity="entity" :form-code="activeData.__associate_form__.form.code" :active-data="activeData" :drawing-list="drawingList" />
              <SGridQuickSearch :form-conf="formConf" :entity="entity" :form-code="activeData.__associate_form__.form.code" :active-data="activeData" :drawing-list="drawingList" />
              <SGridDataSource :is-detail="false" :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <div class="lc-field lc-entry-field">
                <div class="lc-field-head" @click="clickSubPane('GridActionColumn')">
                  <div class="lc-field-title"><span class="lc-title">操作列</span></div>
                  <i class="next-icon next-icon-arrow-right next-xs lc-field-icon" />
                </div>
              </div>
              <template>
                <div class="lc-field lc-entry-field">
                  <div class="lc-field-head" @click="clickSubPane('GridTree')">
                    <div class="lc-field-title"><span class="lc-title">可折叠/树形表格</span></div>
                    <i class="next-icon next-icon-arrow-right next-xs lc-field-icon" />
                  </div>
                </div>
                <div class="lc-field lc-entry-field">
                  <div class="lc-field-head" @click="clickSubPane('GridPagingbar')">
                    <div class="lc-field-title"><span class="lc-title">分页设置</span></div>
                    <i class="next-icon next-icon-arrow-right next-xs lc-field-icon" />
                  </div>
                </div>
              </template>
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
            :form-conf="formConf"
            :drawing-list="drawingList"
            :active-data="activeData"
            :entity="entity"
            @close="closeSubPane('GridActionColumn')"
          />
          <s-grid-toolbar
            v-if="activePanel==='GridToolbar'"
            :form-conf="formConf"
            :drawing-list="drawingList"
            :active-data="activeData"
            :entity="entity"
            @close="closeSubPane('GridToolbar')"
          />
          <s-grid-theme
            v-if="activePanel==='GridTheme'"
            :form-conf="formConf"
            :drawing-list="drawingList"
            :active-data="activeData"
            :entity="entity"
            @close="closeSubPane('GridTheme')"
          />
          <s-grid-selection
            v-if="activePanel==='GridSelection'"
            :form-conf="formConf"
            :drawing-list="drawingList"
            :active-data="activeData"
            :entity="entity"
            @close="closeSubPane('GridSelection')"
          />
          <s-grid-tree
            v-if="activePanel==='GridTree'"
            :form-conf="formConf"
            :drawing-list="drawingList"
            :active-data="activeData"
            :entity="entity"
            @close="closeSubPane('GridTree')"
          />
          <s-grid-pagingbar
            v-if="activePanel==='GridPagingbar'"
            :form-conf="formConf"
            :drawing-list="drawingList"
            :active-data="activeData"
            :entity="entity"
            @close="closeSubPane('GridPagingbar')"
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
import { deepClone, toggleClass } from "@/utils";
import SGridColumn from "../grid/GridColumn";
import SGridOrder from "../grid/GridOrder";
import SGridRow from "../grid/GridRow";
import SGridHeader from "../grid/GridHeader";
import SGridToolbar from "../grid/GridToolbar";
import SGridTheme from "../grid/GridTheme";
import SGridSelection from "../grid/GridSelection";
import SGridTree from "../grid/GridTree";
import SGridDataSource from "../grid/GridDataSource"
import SGridSearchForm from "../grid/GridSearchForm";
import SGridQuickSearch from "../grid/GridQuickSearch";
import FieldCondition from "@/components/SFormDesign/design/rightarea/ui/FieldCondition";
import FormDefinitionApi from "@/api/metadata/FormDefinitionApi";
import { defaultQueryParams } from "@/components/SFormDesign/config/form/constants";
import SGridPagingbar from "@/components/SFormDesign/design/rightarea/form/grid/GridPagingbar.vue";
import SGridActionColumn from "@/components/SFormDesign/design/rightarea/form/grid/GridActionColumn.vue";

export default {
  name: 'SGridDetailProp',
  components: {
    SGridActionColumn,
    SGridPagingbar,
    SGridColumn,
    SGridOrder,
    SGridRow,
    SGridHeader,
    SGridToolbar,
    SGridTheme,
    SGridSelection,
    SGridTree,
    SGridDataSource,
    SGridSearchForm,
    SGridQuickSearch,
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
      if (!this.activeData.queryParams) {
        this.$set(this.activeData, 'queryParams', deepClone(defaultQueryParams))
      }
      FormDefinitionApi.getById(this.activeData.__associate_form__.form.id).then(res => {
        this.form = res.data.model
        this.onLoaded = true
      })
    },
    clickSubPane(panel) {
      this.activePanel = panel;
    },
    closeSubPane(panel) {
      this.activePanel = 'main';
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
</style>
