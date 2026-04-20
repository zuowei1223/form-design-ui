<template>
  <div v-if="activeData && formConf && true" class="lc-settings-tabs s-grid-settings-pane" v-bind="$attrs" v-on="$listeners">
    <template v-if="onLoaded">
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
                <SGridColumn :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" :form="entity.form" />
                <SGridOrder :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
                <FieldCondition :form-conf="formConf" :active-data="activeData" :entity="entity" :form-code="activeData.__associate_form__.form.code" />
                <SGridRow :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
                <SGridSelectorHeader :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
                <SGridSelectorStyle :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
                <SGridDataSource :is-detail="false" :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
                <template>
                  <div v-if="entity.type !== 'Edit'" class="lc-field lc-entry-field">
                    <div class="lc-field-head" @click="clickSubPane('GridActionColumn')">
                      <div class="lc-field-title"><span class="lc-title">操作列</span></div>
                      <i class="next-icon next-icon-arrow-right next-xs lc-field-icon" />
                    </div>
                  </div>
                  <div class="lc-field lc-entry-field">
                    <div class="lc-field-head" @click="clickSubPane('GridPagingbar')">
                      <div class="lc-field-title"><span class="lc-title">分页设置</span></div>
                      <i class="next-icon next-icon-arrow-right next-xs lc-field-icon" />
                    </div>
                  </div>
                  <div class="lc-field lc-entry-field">
                    <div class="lc-field-head" @click="clickSubPane('GridTree')">
                      <div class="lc-field-title"><span class="lc-title">可折叠/树形表格</span></div>
                      <i class="next-icon next-icon-arrow-right next-xs lc-field-icon" />
                    </div>
                  </div>
                  <div class="lc-field lc-entry-field">
                    <div class="lc-field-head" @click="clickSubPane('GridTreeFilter')">
                      <div class="lc-field-title"><span class="lc-title">左侧导航/查询树</span></div>
                      <i class="next-icon next-icon-arrow-right next-xs lc-field-icon" />
                    </div>
                  </div>
                </template>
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
            <SGridPagingBar
              v-if="activePanel==='GridPagingbar'"
              :form-conf="formConf"
              :drawing-list="drawingList"
              :active-data="activeData"
              :entity="entity"
              @close="closeSubPane('GridPagingbar')"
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
            <SGridTreeFilter
              v-if="activePanel==='GridTreeFilter'"
              :form-conf="formConf"
              :drawing-list="drawingList"
              :active-data="activeData"
              :entity="entity"
              @close="closeSubPane('GridTreeFilter')"
            />
          </el-scrollbar>
        </el-tab-pane>
        <el-tab-pane v-if="activeData.contentStyleProp" label="样式" name="style">
          <el-scrollbar style="height: 100%; padding-bottom: 20px;">
            <s-page-style :style-prop="activeData.contentStyleProp" />
          </el-scrollbar>
        </el-tab-pane>
      </el-tabs>
    </template>
    <FormSelectorModal v-if="isShowForm" :visible.sync="isShowForm" :form-conf="formConf" @change="onSetAssociatedForm" />
  </div>
</template>
<script>
import { deepClone, toggleClass } from "@/utils";
import { getInputForm } from "@/components/SFormDesign/config/Utils";
import SGridColumn from "./grid/GridColumn";
import SGridOrder from "./grid/GridOrder";
import SGridRow from "./grid/GridRow";
import SGridActionColumn from "./grid/GridActionColumn";
import SGridToolbar from "./grid/GridToolbar";
import SGridPagingBar from "./grid/GridPagingbar";
import SGridSelection from "./grid/GridSelection";
import SGridSelectorHeader from "./grid/GridSelectorHeader";
import SGridSelectorStyle from "./grid/GridSelectorStyle";
import SGridTree from "./grid/GridTree";
import SGridDataSource from "./grid/GridDataSource"
import SGridTreeFilter from "./grid/GridTreeFilter";
import FormSelectorModal from "./grid/FormSelectorModal";
import FieldCondition from "@/components/SFormDesign/design/rightarea/ui/FieldCondition";
import FormDefinitionApi from "@/api/metadata/FormDefinitionApi";
import { defaultQueryParams } from "@/components/SFormDesign/config/form/constants";

export default {
  name: 'SGridSelectorProp',
  components: {
    SGridColumn,
    SGridOrder,
    SGridRow,
    SGridActionColumn,
    SGridToolbar,
    SGridPagingBar,
    SGridSelection,
    SGridSelectorHeader,
    SGridSelectorStyle,
    SGridTree,
    SGridDataSource,
    SGridTreeFilter,
    FormSelectorModal,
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
      activePanel: 'main',
      isShowForm: false
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const form = this.activeData.__associate_form__ && this.activeData.__associate_form__.form
      if (form) {
        FormDefinitionApi.getById(this.activeData.__associate_form__.form.id).then(res => {
          if (res.data.success) {
            this.form = res.data.model
            if (!this.activeData.queryParams) {
              this.$set(this.activeData, 'queryParams', deepClone(defaultQueryParams))
            }
            this.onLoaded = true
          } else {
            this.$error(res.data.errorCode, res.data.errorMessage)
          }
        })
      } else {
        // 打开表单设置页面
        this.isShowForm = true
      }
    },
    onSetAssociatedForm(entity) {
      const input = getInputForm(entity.form, this.activeData)
      Object.assign(this.activeData, input)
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
