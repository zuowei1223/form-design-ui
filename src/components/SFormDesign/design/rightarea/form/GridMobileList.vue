<template>
  <div v-if="!!activeData && isLoaded" v-bind="$attrs" class="lc-settings-tabs s-grid-settings-pane" v-on="$listeners">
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
              <!--<div class="lc-field lc-inline-field">
                <div class="lc-field-head">显示创建人</div>
                <div class="lc-field-body">
                  <el-switch v-model="activeData.showCreationName" size="mini" />
                </div>
              </div>
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">显示创建时间</div>
                <div class="lc-field-body">
                  <el-switch v-model="activeData.showCreationDate" size="mini" />
                </div>
              </div>-->
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">显示流程状态</div>
                <div class="lc-field-body">
                  <el-switch v-model="activeData.showWorkflowStatus" size="mini" :disabled="!(entity.form && entity.form.processable === true)" />
                </div>
              </div>
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">显示审核状态</div>
                <div class="lc-field-body">
                  <el-switch v-model="activeData.showAuditStatus" size="mini" :disabled="!(entity.form && entity.form.processable === true)" />
                </div>
              </div>
              <div id="@design-mobile-wrapSpace" class="lc-field lc-inline-field">
                <div class="lc-field-head">显示内容自动换行</div>
                <div class="lc-field-body">
                  <el-switch v-model="activeData.autoContentWrap" />
                </div>
              </div>
              <SGridMobileTitle :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" :form="entity.form" />
              <SGridMobileDescriptions :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" :form="entity.form" />
              <SGridOrder :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <FieldCondition :form-conf="formConf" :active-data="activeData" :entity="entity" :form-code="entity.form.code" />
              <SGridRow :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <SGridDataSource :is-detail="true" :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <div class="lc-field lc-entry-field">
                <div class="lc-field-head" @click="clickSubPane('GridPagingbar')">
                  <div class="lc-field-title"><span class="lc-title">分页设置</span></div>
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
          <s-grid-selection
            v-if="activePanel==='GridSelection'"
            :form-conf="formConf"
            :drawing-list="drawingList"
            :active-data="activeData"
            :entity="entity"
            @close="closeSubPane('GridSelection')"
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
import SGridMobileTitle from "./grid/GridMobileTitle";
import SGridMobileDescriptions from "./grid/GridMobileDescriptions";
import SGridOrder from "./grid/GridOrder";
import SGridRow from "./grid/GridRow";
import SGridDataSource from "./grid/GridDataSource"
import SGridSelection from "./grid/GridSelection";
import SGridPagingbar from "./grid/GridPagingbar";
import FieldCondition from "@/components/SFormDesign/design/rightarea/ui/FieldCondition";
import { defaultQueryParams } from "@/components/SFormDesign/config/form/constants";

export default {
  name: 'SGridMobileListProp',
  components: {
    SGridMobileTitle,
    SGridMobileDescriptions,
    SGridOrder,
    SGridRow,
    SGridDataSource,
    SGridSelection,
    SGridPagingbar,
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
      required: true,
      type: Object
    }
  },
  data() {
    return {
      isLoaded: false,
      activeTab: 'prop',
      activePanel: 'main'
    }
  },
  mounted() {
    if (!this.activeData.queryParams) {
      // console.log(defaultQueryParams)
      this.$set(this.activeData, 'queryParams', deepClone(defaultQueryParams))
    }
    this.$nextTick(() => {
      this.isLoaded = true
    })
  },
  methods: {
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
