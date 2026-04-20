<!--<template>-->
<!--  <div v-if="!!activeData && isLoaded" v-bind="$attrs" class="lc-settings-tabs s-grid-settings-pane" v-on="$listeners">-->
<!--    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />-->
<!--    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">-->
<!--      <el-tab-pane label="属性" name="prop">-->
<!--        <el-scrollbar style="height: 100%; padding-bottom: 20px;">-->
<!--          <div v-if="activePanel==='main'" class="lc-settings-pane">-->
<!--            <div class="lc-settings-content">-->
<!--              <s-component-id :form-conf="formConf" :active-data="activeData" />-->
<!--              <div id="@design-componentId" class="lc-field lc-inline-field">-->
<!--                <div class="lc-field-head">关联表单</div>-->
<!--                <div class="lc-field-body">-->
<!--                  <div class="vs-i18n-wrapper">-->
<!--                    <div class="ve-text-control vs-i18n">-->
<!--                      <input v-model="activeData.__associate_form__.form.code" class="ve-input" :readonly="true">-->
<!--                    </div>-->
<!--                    <div class="vs-i18n-trigger" @click="copyClipboard">-->
<!--                      <div class="ve-icon-button ve-icon-button-default ve-i18n-icon" data-tip="复制">-->
<!--                        <svg-icon icon-class="action-copy" class-name="ve-svgicon" />-->
<!--                      </div>-->
<!--                    </div>-->
<!--                    <div class="vs-micro-text-egg" />-->
<!--                  </div>-->
<!--                </div>-->
<!--              </div>-->
<!--              <div class="lc-field lc-inline-field">-->
<!--                <div class="lc-field-head">数据主键</div>-->
<!--                <div class="lc-field-body">-->
<!--                  <el-input v-model="activeData.primaryKey" size="mini" disabled />-->
<!--                </div>-->
<!--              </div>-->
<!--              <template v-if="entity.type==='Edit'">-->
<!--                <div class="lc-field lc-inline-field">-->
<!--                  <div class="lc-field-head">启用编辑</div>-->
<!--                  <div class="lc-field-body">-->
<!--                    <el-switch v-model="activeData.editable" size="mini" />-->
<!--                  </div>-->
<!--                </div>-->
<!--              </template>-->
<!--&lt;!&ndash;              <SGanttColumn :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" :form="entity.form" />&ndash;&gt;-->
<!--              <SGridOrder :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />-->
<!--              <FieldCondition :form-conf="formConf" :active-data="activeData" :entity="entity" :form-code="activeData.__associate_form__.form.code" />-->
<!--              <SGridRow :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />-->
<!--              <SGridHeader :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />-->
<!--              <SGridDataSource :is-detail="true" :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />-->
<!--              <div id="@design-TablePc-events" class="lc-field lc-accordion-field">-->
<!--                <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">-->
<!--                  <lc-field-label title="高级" tooltip="属性：" />-->
<!--                  <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />-->
<!--                </div>-->
<!--                <div class="lc-field-body">-->
<!--                  <s-component-events :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" field="events" type="grid" />-->
<!--                </div>-->
<!--              </div>-->
<!--            </div>-->
<!--          </div>-->
<!--          <s-grid-action-column-->
<!--            v-if="activePanel==='GridActionColumn'"-->
<!--            :form-conf="formConf"-->
<!--            :drawing-list="drawingList"-->
<!--            :active-data="activeData"-->
<!--            :entity="entity"-->
<!--            @close="closeSubPane('GridActionColumn')"-->
<!--          />-->
<!--          <s-grid-toolbar-->
<!--            v-if="activePanel==='GridToolbar'"-->
<!--            :form-conf="formConf"-->
<!--            :drawing-list="drawingList"-->
<!--            :active-data="activeData"-->
<!--            :entity="entity"-->
<!--            @close="closeSubPane('GridToolbar')"-->
<!--          />-->
<!--          <s-grid-theme-->
<!--            v-if="activePanel==='GridTheme'"-->
<!--            :form-conf="formConf"-->
<!--            :drawing-list="drawingList"-->
<!--            :active-data="activeData"-->
<!--            :entity="entity"-->
<!--            @close="closeSubPane('GridTheme')"-->
<!--          />-->
<!--          <s-grid-selection-->
<!--            v-if="activePanel==='GridSelection'"-->
<!--            :form-conf="formConf"-->
<!--            :drawing-list="drawingList"-->
<!--            :active-data="activeData"-->
<!--            :entity="entity"-->
<!--            @close="closeSubPane('GridSelection')"-->
<!--          />-->
<!--          <s-grid-tree-->
<!--            v-if="activePanel==='GridTree'"-->
<!--            :form-conf="formConf"-->
<!--            :drawing-list="drawingList"-->
<!--            :active-data="activeData"-->
<!--            :entity="entity"-->
<!--            @close="closeSubPane('GridTree')"-->
<!--          />-->
<!--        </el-scrollbar>-->
<!--      </el-tab-pane>-->
<!--      <el-tab-pane v-if="activeData.contentStyleProp" label="样式" name="style">-->
<!--        <el-scrollbar style="height: 100%; padding-bottom: 20px;">-->
<!--          <s-page-style :style-prop="activeData.contentStyleProp" />-->
<!--        </el-scrollbar>-->
<!--      </el-tab-pane>-->
<!--    </el-tabs>-->
<!--  </div>-->
<!--</template>-->
<!--<script>-->
<!--import { deepClone, toggleClass } from "@/utils";-->
<!--import FormFieldApi from "@/api/metadata/FormFieldApi";-->
<!--// import SGanttColumn from "./gantt/GanttColumn";-->
<!--import SGridRow from "./grid/GridRow";-->
<!--import SGridDataSource from "./grid/GridDataSource"-->
<!--import SGridActionColumn from "./grid/GridActionColumn";-->
<!--import SGridToolbar from "./grid/GridToolbar";-->
<!--import SGridTheme from "./grid/GridTheme";-->
<!--import SGridSelection from "./grid/GridSelection";-->
<!--import FieldCondition from "@/components/SFormDesign/design/rightarea/ui/FieldCondition";-->
<!--import { defaultQueryParams } from "@/components/SFormDesign/config/form/Grid";-->
<!--import handleClipboard from "@/utils/clipboard";-->
<!--import SGridOrder from "@/components/SFormDesign/design/rightarea/form/grid/GridOrder";-->
<!--import SGridHeader from "@/components/SFormDesign/design/rightarea/form/grid/GridHeader";-->
<!--import SGridTree from "@/components/SFormDesign/design/rightarea/form/grid/GridTree";-->

<!--export default {-->
<!--  name: 'SGanttProp',-->
<!--  components: {-->
<!--    SGanttColumn,-->
<!--    SGridOrder,-->
<!--    SGridRow,-->
<!--    SGridHeader,-->
<!--    SGridActionColumn,-->
<!--    SGridToolbar,-->
<!--    SGridTheme,-->
<!--    SGridSelection,-->
<!--    SGridTree,-->
<!--    SGridDataSource,-->
<!--    FieldCondition-->
<!--  },-->
<!--  props: {-->
<!--    formConf: {-->
<!--      required: true,-->
<!--      type: Object-->
<!--    },-->
<!--    drawingList: {-->
<!--      required: true,-->
<!--      type: Array-->
<!--    },-->
<!--    activeData: {-->
<!--      required: true,-->
<!--      type: Object-->
<!--    },-->
<!--    entity: {-->
<!--      type: Object,-->
<!--      default: null-->
<!--    }-->
<!--  },-->
<!--  data() {-->
<!--    return {-->
<!--      isLoaded: false,-->
<!--      activeTab: 'prop',-->
<!--      activePanel: 'main',-->
<!--      fieldList: []-->
<!--    }-->
<!--  },-->
<!--  mounted() {-->
<!--    const that = this-->
<!--    if (!that.activeData.queryParams) {-->
<!--      that.$set(that.activeData, 'queryParams', deepClone(defaultQueryParams))-->
<!--    }-->
<!--    const formCode = that.activeData.__associate_form__ && that.activeData.__associate_form__.form.code-->
<!--    FormFieldApi.listFieldByCode(formCode).then(res => {-->
<!--      that.fieldList = res.data.rows || []-->
<!--      that.isLoaded = true-->
<!--    })-->
<!--  },-->
<!--  methods: {-->
<!--    clickSubPane(panel) {-->
<!--      this.activePanel = panel;-->
<!--    },-->
<!--    closeSubPane(panel) {-->
<!--      this.activePanel = 'main';-->
<!--    },-->
<!--    copyClipboard(event) {-->
<!--      const componentId = this.activeData && this.activeData.__config__.componentId || '';-->
<!--      handleClipboard(componentId, event);-->
<!--    },-->
<!--    toggleClass($event, className) {-->
<!--      toggleClass($event.currentTarget.parentElement, className);-->
<!--    }-->
<!--  }-->
<!--}-->
<!--</script>-->
<!--<style lang="less">-->
<!--  .vs-list {-->
<!--    ul {-->
<!--      margin-bottom: 0;-->
<!--    }-->

<!--    .vs-list-title {-->
<!--      box-sizing: border-box;-->
<!--      overflow: hidden;-->
<!--      width: 100%;-->
<!--      line-height: 18px;-->

<!--      li {-->
<!--        float: left;-->
<!--      }-->

<!--      li.vs-title-li {-->
<!--        margin: 5px 0;-->
<!--        padding: 5px 6px;-->
<!--        text-overflow: ellipsis;-->
<!--        white-space: nowrap;-->
<!--        overflow: hidden;-->
<!--      }-->

<!--      li.vs-text-control {-->
<!--        padding: 0 2px;-->
<!--        margin: 4px 0;-->

<!--        .engine-field-body {-->
<!--          margin: 0;-->
<!--        }-->
<!--      }-->
<!--    }-->

<!--    .ve-sortable-card {-->
<!--      border-top: 1px solid #fff;-->
<!--      background-color: var(&#45;&#45;color-block-background-light, rgba(31, 56, 88, .04));-->
<!--      border-radius: 3px;-->
<!--      margin-bottom: 8px;-->

<!--      .vs-listitem {-->
<!--        position: relative;-->
<!--        outline: none;-->
<!--        display: flex;-->
<!--        align-items: stretch;-->
<!--        padding-left: 4px;-->

<!--        .vs-listitem-body {-->
<!--          line-height: 28px;-->
<!--          flex: 1;-->
<!--          overflow: hidden;-->
<!--          text-overflow: ellipsis;-->
<!--        }-->
<!--      }-->
<!--    }-->
<!--  }-->

<!--  .s-grid-settings-pane {-->
<!--    .skeleton-stagebox {-->
<!--      margin-bottom: 20px;-->
<!--    }-->
<!--  }-->
<!--</style>-->
