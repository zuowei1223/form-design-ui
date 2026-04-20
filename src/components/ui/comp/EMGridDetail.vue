<template>
  <div
    v-if="!!drawingGrid && isLoaded"
    :class="['my-tb-grid-detail']"
    v-bind="$attrs"
    v-on="$listeners"
  >
    <div
      tabindex="0"
      hidefocus="true"
      style="margin: 1px;"
      :class="[gridHasFocus ? 'has-focus' : '']"
      @focus="onGridFocus(true)"
      @blur="onGridFocus(false)"
    >
      <EMTableHeader
        ref="TableHeader"
        :form-code="drawingGrid.__associate_form__.form.code"
        :title="drawingGrid.__associate_form__.form.name"
        :is-edit="formConf.isEdit || formConf.isAdd"
        :is-workflow-page="formConf.isWorkflowPage"
        :conf="drawingGrid.toolbar"
        :columns="drawingGrid.columns"
        @tb-click="handleTbClick"
        @search="handleTbSearch"
      />
      <el-table
        :ref="elMyTable"
        :key="randomKey"
        :data="filterTableData"
        :show-header="!!drawingGrid.theme.hasHeader"
        :row-key="drawingGrid.primaryKey"
        :default-expand-all="isTreeExpand"
        :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
        :indent="drawingGrid.tree.indent || 16"
        :stripe="drawingGrid.stripe === true"
        highlight-current-row
        size="mini"
        :class="[
          'detail-table',
          drawingGrid.autoContentWrap === true ? 'auto' : 'nowrap',
          drawingGrid.editable ? 'is-edit' : ''
        ]"
        border
        style="width: 100%;"
        :height="listTableHeight"
        :show-summary="drawingGrid.summary.visible"
        :summary-method="summaryGrid"
        :row-style="tableRowStyle"
        :span-method="mergeRowCells"
        @selection-change="handleSelectionChange"
        @row-click="handleRowClick"
        @cell-click="onBeginEditing"
        @paste.native="doPaste"
      >
        <EMTableEmpty slot="empty" />
        <template
          v-if="drawingGrid.selection && drawingGrid.selection.visible === true"
        >
          <el-table-column
            v-if="isMultipleSelect"
            type="selection"
            :fixed="isLockLeft ? 'left' : false"
            :width="40"
            header-align="center"
            align="center"
          />
          <el-table-column
            v-else
            label=""
            type="selection"
            :fixed="isLockLeft ? 'left' : false"
            :width="40"
            header-align="center"
            align="center"
          >
            <span
              slot-scope="scope"
              data-export="false"
              data-key="id"
              data-type="ID"
            >
              <el-radio
                v-model="selectRadio"
                :label="scope.row.id"
                class="el-table-radio"
                @change="handleSelected(scope.row)"
              />
            </span>
          </el-table-column>
        </template>
        <el-table-column
          v-if="drawingGrid.hasRowNumber"
          type="index"
          label="序号"
          :fixed="isLockLeft ? 'left' : false"
          :width="50"
          header-align="center"
          align="center"
          class-name="el-table-column--index"
        />
        <template v-for="(column, $index) in drawingGrid.items">
          <template v-if="isColumnOrGroupVisible(column)">
            <el-table-column
              v-if="isTreeColumn(column, $index)"
              :key="column.dataKey"
              :column-key="'__idx__' + $index"
              :prop="column.dataKey"
              :label="getColumnLabel(column)"
              :resizable="column.resizable"
              :header-align="column.titleAlign"
              :align="column.align"
              :fixed="isColumnFixed(column.lock)"
              file-icon="el-icon-document"
              folder-icon="el-icon-folder"
              :label-class-name="getColumnLabelClassName(column)"
              :class-name="isTreeColumn(column, $index) ? 'is-tree-column' : ''"
              :width="getColumnWidth(column, 150)"
            >
              <template slot="header">
                <span class="name">{{ getColumnLabel(column) }}</span>
              </template>
              <span
                slot-scope="scope"
                data-export="true"
                :data-key="column.dataKey"
                :data-type="column.dataType"
              >
                <div
                  v-if="
                    column.canEdit &&
                      scope.row[scope.column.property + 'isShow']
                  "
                  :data-id="scope.row.id"
                  :data-name="scope.column.property"
                >
                  <el-input
                    :ref="scope.column.property + '_' + scope.row.id"
                    v-model="scope.row[column.__field__.column_name]"
                    size="mini"
                    @keydown.enter="
                      $event => {
                        $event.target.blur();
                      }
                    "
                    @blur="onEdit($event, scope, column, 'text')"
                    @click.native="$event => $event.stopPropagation()"
                  />
                </div>
                <div
                  v-else
                  :data-id="scope.row.id"
                  :data-name="scope.column.property"
                >
                  <span
                    v-if="
                      (!scope.row.children ||
                        scope.row.children.length === 0) &&
                        scope.row.level === 0
                    "
                    class="el-table-tree-expand"
                  />
                  <i
                    :class="[getTreeIcon(scope, column), 'el-table-tree-icon']"
                  />
                  <span class="el-table-tree-title">{{
                    getColumnValue(scope, column)
                  }}</span>
                </div>
              </span>
            </el-table-column>
            <el-table-column
              v-else-if="column.isGrouper"
              :key="column.dataKey"
              :label="getColumnLabel(column)"
              :header-align="column.titleAlign"
              label-class-name="group-header"
            >
              <template v-for="subColumn in column.items">
                <el-table-column
                  v-if="isColumnVisible(subColumn)"
                  :key="subColumn.dataKey"
                  :column-key="'__idx__' + $index"
                  :prop="subColumn.dataKey"
                  :label="getColumnLabel(subColumn, column)"
                  :resizable="subColumn.resizable"
                  :sortable="false"
                  :header-align="subColumn.titleAlign"
                  :align="subColumn.align"
                  :fixed="false"
                  :label-class-name="getColumnLabelClassName(subColumn)"
                  :cell-edit="subColumn.canEdit ? 'edit' : 'default'"
                  :width="getColumnWidth(subColumn, 100)"
                  min-width="80px"
                >
                  <template slot="header">
                    <span class="name">{{
                      getColumnLabel(subColumn, column)
                    }}</span>
                  </template>
                  <span
                    slot-scope="scope"
                    data-export="true"
                    :data-key="subColumn.dataKey"
                    :data-type="subColumn.dataType"
                  >
                    <div
                      v-if="
                        isBooleanField(subColumn) &&
                          subColumn.controlType !== 'text'
                      "
                      :data-id="scope.row.id"
                      :data-name="scope.column.property"
                    >
                      <el-switch
                        :ref="scope.column.property + '_' + scope.row.id"
                        :key="scope.column.property + '_' + scope.row.id"
                        v-model="scope.row[subColumn.__field__.column_name]"
                        :disabled="subColumn.canEdit !== true"
                        size="mini"
                        style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;"
                        @change="onEdit($event, scope, subColumn, 'bool')"
                      />
                    </div>
                    <div
                      v-else-if="
                        subColumn.canEdit &&
                          scope.row[scope.column.property + 'isShow']
                      "
                      :data-id="scope.row.id"
                      :data-name="scope.column.property"
                    >
                      <input
                        v-if="isNumberField(subColumn)"
                        :ref="scope.column.property + '_' + scope.row.id"
                        type="number"
                        class="el-input--mini el-input__inner number"
                        :value="scope.row[subColumn.__field__.column_name]"
                        @keydown.enter="
                          $event => {
                            $event.target.blur();
                          }
                        "
                        @blur="onEdit($event, scope, subColumn, 'number')"
                        @click.stop
                      />
                      <el-date-picker
                        v-else-if="isDateField(subColumn)"
                        :ref="scope.column.property + '_' + scope.row.id"
                        :key="scope.column.property + '_' + scope.row.id"
                        v-model="scope.row[subColumn.__field__.column_name]"
                        :type="subColumn.type || 'date'"
                        :format="getDateFormat(subColumn)"
                        size="mini"
                        style="width: 100%;"
                        @blur="onEdit($event, scope, subColumn, 'date')"
                        @click.native.stop
                      />
                      <el-select
                        v-else-if="isSelectField(subColumn)"
                        :ref="scope.column.property + '_' + scope.row.id"
                        :key="scope.column.property + '_' + scope.row.id"
                        v-model="scope.row[subColumn.__field__.column_name]"
                        :multiple="subColumn.__field__.multiple === true"
                        type="select"
                        size="mini"
                        style="width: 100%;"
                        remote
                        filterable
                        clearable
                        default-first-option
                        :remote-method="getColumnOptionRemote(subColumn)"
                        @change="
                          onSelectChange(
                            $event,
                            scope,
                            subColumn,
                            'select',
                            scope.column.property + '_' + scope.row.id
                          )
                        "
                        @blur.capture.native.stop="
                          onDestroyField($event, scope, subColumn, 'select')
                        "
                        @click.native.stop
                      >
                        <template
                          v-for="(option, index) in storeData[subColumn.dataKey]
                            .data"
                        >
                          <el-option
                            v-if="option.enabled !== false"
                            :key="index"
                            :label="getOptionLabelProp(subColumn, option)"
                            :value="getOptionValueProp(subColumn, option)"
                          />
                        </template>
                      </el-select>
                      <el-input
                        v-else
                        :ref="scope.column.property + '_' + scope.row.id"
                        v-model="scope.row[subColumn.__field__.column_name]"
                        :type="getInputTextType(subColumn)"
                        :maxlength="getMaxLength(subColumn)"
                        size="mini"
                        autosize
                        show-word-limit
                        @keydown.enter="
                          $event => {
                            $event.target.blur();
                          }
                        "
                        @blur="onEdit($event, scope, subColumn, 'text')"
                        @click.native.stop
                      />
                    </div>
                    <div
                      v-else
                      :data-id="scope.row.id"
                      :data-name="scope.column.property"
                    >
                      <el-link
                        v-if="subColumn.link && subColumn.link.isLink === true"
                        type="primary"
                        :underline="false"
                        @click="handleShowDetail(scope, subColumn)"
                      >
                        {{ getColumnValue(scope, subColumn) }}
                      </el-link>
                      <span v-else v-html="getColumnValue(scope, subColumn)"
                        >&nbsp;</span
                      >
                    </div>
                  </span>
                </el-table-column>
              </template>
            </el-table-column>
            <el-table-column
              v-else
              :key="column.dataKey"
              :column-key="'__idx__' + $index"
              :prop="column.dataKey"
              :label="getColumnLabel(column)"
              :resizable="column.resizable"
              :sortable="false"
              :header-align="column.titleAlign"
              :align="column.align"
              :fixed="isColumnFixed(column.lock)"
              :label-class-name="getColumnLabelClassName(column)"
              :cell-edit="column.canEdit ? 'edit' : 'default'"
              :width="getColumnWidth(column, 150)"
              min-width="80px"
            >
              <template slot="header">
                <span class="name">{{ getColumnLabel(column) }}</span>
              </template>
              <span
                slot-scope="scope"
                data-export="true"
                :data-key="column.dataKey"
                :data-type="column.dataType"
              >
                <div
                  v-if="isBooleanField(column) && column.controlType !== 'text'"
                  :data-id="scope.row.id"
                  :data-name="scope.column.property"
                >
                  <el-switch
                    :ref="scope.column.property + '_' + scope.row.id"
                    :key="scope.column.property + '_' + scope.row.id"
                    v-model="scope.row[column.__field__.column_name]"
                    :disabled="column.canEdit !== true"
                    size="mini"
                    style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;"
                    @change="onEdit($event, scope, column, 'bool')"
                  />
                </div>
                <div
                  v-else-if="
                    column.canEdit &&
                      scope.row[scope.column.property + 'isShow']
                  "
                  :data-id="scope.row.id"
                  :data-name="scope.column.property"
                >
                  <input
                    v-if="isNumberField(column)"
                    :ref="scope.column.property + '_' + scope.row.id"
                    type="number"
                    class="el-input--mini el-input__inner number"
                    :value="scope.row[column.__field__.column_name]"
                    @keydown.enter="
                      $event => {
                        $event.target.blur();
                      }
                    "
                    @blur="onEdit($event, scope, column, 'number')"
                    @click.stop
                  />
                  <el-date-picker
                    v-else-if="isDateField(column)"
                    :ref="scope.column.property + '_' + scope.row.id"
                    :key="scope.column.property + '_' + scope.row.id"
                    v-model="scope.row[column.__field__.column_name]"
                    :type="column.type || 'date'"
                    :format="getDateFormat(column)"
                    size="mini"
                    style="width: 100%;"
                    @blur="onEdit($event, scope, column, 'date')"
                    @click.native.stop
                  />
                  <el-select
                    v-else-if="isSelectField(column)"
                    :ref="scope.column.property + '_' + scope.row.id"
                    :key="scope.column.property + '_' + scope.row.id"
                    v-model="scope.row[column.__field__.column_name]"
                    :multiple="column.__field__.multiple === true"
                    type="select"
                    size="mini"
                    style="width: 100%;"
                    remote
                    filterable
                    clearable
                    default-first-option
                    :remote-method="getColumnOptionRemote(column)"
                    @change="
                      onSelectChange(
                        $event,
                        scope,
                        column,
                        'select',
                        scope.column.property + '_' + scope.row.id
                      )
                    "
                    @blur.capture.native.stop="
                      onDestroyField($event, scope, column, 'select')
                    "
                    @click.native.stop
                  >
                    <template
                      v-for="(option, index) in storeData[column.dataKey].data"
                    >
                      <el-option
                        v-if="option.enabled !== false"
                        :key="index"
                        :label="getOptionLabelProp(column, option)"
                        :value="getOptionValueProp(column, option)"
                      />
                    </template>
                  </el-select>
                  <el-input
                    v-else
                    :ref="scope.column.property + '_' + scope.row.id"
                    v-model="scope.row[column.__field__.column_name]"
                    :type="getInputTextType(column)"
                    :maxlength="getMaxLength(column)"
                    size="mini"
                    autosize
                    show-word-limit
                    @keydown.enter="
                      $event => {
                        $event.target.blur();
                      }
                    "
                    @blur="onEdit($event, scope, column, 'text')"
                    @click.native.stop
                  />
                </div>
                <div
                  v-else
                  :data-id="scope.row.id"
                  :data-name="scope.column.property"
                >
                  <el-link
                    v-if="column.link && column.link.isLink === true"
                    type="primary"
                    :underline="false"
                    @click="handleShowDetail(scope, column)"
                  >
                    {{ getColumnValue(scope, column) }}
                  </el-link>
                  <span v-else v-html="getColumnValue(scope, column)"
                    >&nbsp;</span
                  >
                </div>
              </span>
            </el-table-column>
          </template>
        </template>
        <el-table-column
          v-if="hasActionColumn(drawingGrid.actionColumn)"
          :label="drawingGrid.actionColumn.actionTitle"
          :width="drawingGrid.actionColumn.actionWidth || 100"
          :fixed="isColumnFixed(drawingGrid.actionColumn.actionFixed)"
          header-align="center"
          align="center"
        >
          <div slot-scope="scope" data-export="false">
            <template v-for="(btn, index) in drawingGrid.actionColumn.items">
              <el-button
                v-if="checkBtnAuthority(btn)"
                :key="index"
                :type="drawingGrid.actionColumn.actionType || 'text'"
                size="mini"
                @click.stop="handleActionClick(scope, btn)"
              >
                {{ getActionColumnRender(scope, btn) }}
              </el-button>
            </template>
          </div>
        </el-table-column>
      </el-table>
    </div>
    <ObjectEditModal
      v-if="addVisible"
      :visible.sync="addVisible"
      :is-add="true"
      :target-form-code="formCode"
      :data-id="editDataId"
      @change="onChange"
    />
    <ObjectEditModal
      v-if="editVisible"
      :visible.sync="editVisible"
      :is-edit="true"
      :target-form-code="formCode"
      :data-id="editDataId"
      @change="onChange"
    />
    <ObjectViewModal
      v-if="viewVisible"
      :visible.sync="viewVisible"
      :data-id="viewDataId"
      :is-link="isLinkTarget"
      :link-code="viewFormCode"
      @change="onChange"
    />
    <ObjectAddendumModal
      v-if="showAddendumModal"
      :visible.sync="showAddendumModal"
      :source="formCode"
      :source-id="addendumId"
      @change="handleAddendumObjectCallback"
    />
    <EmStartWorkflow
      v-if="workflowVisible"
      ref="EmStartWorkflow"
      :visible.sync="workflowVisible"
      :form-code="formCode"
      :entity="activeSelectedRow"
      @send="doSendWorkflow"
    />
    <EmBatchStartWorkflow
      v-if="workflowBatchStartVisible"
      ref="EmBatchStartWorkflow"
      :visible.sync="workflowBatchStartVisible"
      :form-code="formCode"
      :entity-list="activeSelectionRows"
      @send="doBatchSendWorkflow"
    />
    <EMImport
      v-if="impVisible"
      ref="EMImportModal"
      :visible.sync="impVisible"
      :form-code="formCode"
      :drawing-grid="drawingGrid"
      :is-upload="false"
      @import="handleImportDetail"
    />
    <OCRImport
      v-if="ocr.visible"
      ref="OCRImport"
      :visible.sync="ocr.visible"
      :type="ocr.type"
      :title="ocr.title"
      :form-code="formCode"
      :is-upload="false"
      @change="handleOCRCallback"
    />
  </div>
</template>
<script>
import { isObject } from "@/utils";
import { buildClientTree } from "@/fx/data/Tree";
import { isGridSelectType } from "@/components/SFormDesign/config/Data";
import { getVATColumns } from "@/components/SFormDesign/config/form/Grid";
import { localDataSearch } from "@/components/ui/comp/js/LocalDataSearch";
import QueryObjectApi from "@/api/object/QueryObjectApi";
import EMGridDetail from "./js/EMGridDetail";
import EMSelectOption from "./js/EMSelectOption";
import OCRImport from "@/components/ui/upload/OCRImport";
import ObjectEditModal from "@/views/xpm/object/ObjectEditModal";
import ObjectViewModal from "@/views/xpm/object/ObjectViewModal";
import ObjectAddendumModal from "@/views/xpm/object/ObjectAddendumModal.vue";
import EmStartWorkflow from "@/views/components/workflow/EmStartWorkflow.vue";
import EmBatchStartWorkflow from "@/views/components/workflow/EmBatchStartWorkflow.vue";

export default {
  name: "EMGridDetail",
  components: {
    EmStartWorkflow,
    EmBatchStartWorkflow,
    ObjectAddendumModal,
    OCRImport,
    ObjectEditModal,
    ObjectViewModal
  },
  mixins: [EMGridDetail, EMSelectOption],
  props: {
    item: {
      type: Object,
      required: true
    },
    config: {
      type: Object,
      required: true
    },
    formConf: {
      type: Object,
      required: true
    },
    entity: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      isLoaded: false,
      formCode: undefined,
      listTableHeight: "70vh",

      isDetailGrid: true,
      drawingGrid: {
        columns: [],
        items: []
      },

      noAutoOrder: false,
      isGrid: true,
      isLockLeft: false,
      tableData: [],
      tableHeight: 200,
      randomKey: Math.random(),

      isVAT: false,
      vatOptions: undefined,

      storeData: {},

      searchFilterData: null,

      // 打开新的页面
      addVisible: false,
      editDataId: null,
      editVisible: false,

      workflowVisible: false,
      activeSelectedRow: null,
      workflowBatchStartVisible: false,
      activeSelectionRows: [],

      viewVisible: false,
      isLinkTarget: false,
      viewDataId: null,
      viewFormCode: null
    };
  },
  computed: {
    filterTableData() {
      return this.searchFilterData
        ? localDataSearch(this.tableData, this.searchFilterData)
        : this.tableData;
    }
  },
  mounted() {
    console.log("EMGridDetail mounted");
    this.onLoad();
  },
  methods: {
    onLoad() {
      const vm = this;
      // 加载表格数据
      vm.isLoaded = false;
      vm.drawingGrid = vm.item;
      vm.formCode = vm.drawingGrid.__associate_form__.form.code;
      // 配置信息，遍历Grid，分析是否设置公式、及VAT计算等
      vm.vatOptions = getVATColumns(vm.drawingGrid);
      vm.isVAT = !!vm.vatOptions;
      vm.drawingGrid.columns = [];
      vm.noAutoOrder = vm.drawingGrid.noAutoOrder === true;
      vm.vatOptions = getVATColumns(vm.drawingGrid)
      vm.isVAT = !!vm.vatOptions
      vm.drawingGrid.columns = []
      vm.noAutoOrder = vm.drawingGrid.noAutoOrder === true
      const columns = vm.drawingGrid.__config__ && vm.drawingGrid.__config__.children || []
      const renewColumns = []
      const remoteColumnsPromises = []
      // 设置是否固定行号和行选择器
      vm.isLockLeft = vm.drawingGrid.fixedRowSelection
      console.log("EMGridDetail fixedRowSelection:",vm.isLockLeft)
      columns.forEach(col => {
        col.dataKey = vm.getColumnKey(col);
        vm.validateColumnIsHidden(col);
        if (col.dataKey) {
          // vm.isLockLeft = vm.isLockLeft || (col.lock === 'left')
          if (col.dataKey && col.dataKey.indexOf(".") > 0) {
            vm.page.fetchFields.push(col.dataKey);
          } else {
            const type = (col.__field__ && col.__field__.type) || "TEXT";
            if (col.__field__.labelField) {
              const displayField =
                col.__field__.column_name + "." + col.__field__.labelField;
              switch (type) {
                case "DICT":
                case "USER":
                case "ROLE":
                case "ORGAN":
                case "CUSTOMER":
                case "COMPANY":
                case "PROJECT":
                case "CONTRACT":
                case "ACCOUNT":
                case "POSITION":
                case "CONTRACTSUB":
                case "ASSOCIATION":
                  col.displayField = displayField;
                  vm.page.fetchFields.push(displayField);
                  break;
              }
            }
          }
          // 判断是否可编辑，及是否是selection
          if (col.canEdit && isGridSelectType(col)) {
            vm.storeData[col.dataKey] = {
              isLoaded: false,
              data: []
            };
            remoteColumnsPromises.push(vm.getColumnOptionRemotePromise(col));
          } else if (!col.canEdit) {
            // vm.getColumnOptionField(col)
            const type = (col.__field__ && col.__field__.type) || "";
            switch (type) {
              case "BOOLEAN":
              case "SELECT":
              case "RADIO":
              case "CHECKBOX":
                if (!col.__field__.isDict) {
                  renewColumns.push(col);
                }
            }
          }
          vm.drawingGrid.columns.push(col);
        }
      });
      // 表格高度
      const bodyHeight =
        (vm.drawingGrid.contentStyleProp &&
          vm.drawingGrid.contentStyleProp.height) ||
        {};
      if (bodyHeight.value) {
        vm.listTableHeight = bodyHeight.value + (bodyHeight.unit || "px");
      }
      /* if (vm.drawingGrid.tableLayout === 'auto') {
        vm.listTableHeight = null
      } else {
        vm.listTableHeight = vm.drawingGrid.tableHeight > 0 ? vm.drawingGrid.tableHeight : '50vh'
      }*/
      remoteColumnsPromises.push(vm.getColumnOptions(renewColumns));
      Promise.all(remoteColumnsPromises).then(res => {
        vm.drawingGrid.items = vm.getGroupColumnItems();
        if (Array.isArray(vm.drawingGrid.summarys)) {
          // 小计行
          vm.page.summaries = vm.page.summaries || [];
          vm.drawingGrid.summarys.forEach(o => {
            vm.page.summaries.push(o.__path_name__);
            if (o.__path_name__ && o.__path_name__.indexOf(".") > -1) {
              vm.page.fetchFields.push(o.__path_name__);
            }
          });
        }
        if (Array.isArray(vm.drawingGrid.sorts)) {
          vm.drawingGrid.sorts.forEach(o => {
            vm.page.searchInfo.defaultOrders.push({
              prop: o.prop,
              order: o.order
            });
          });
        }
        // 加载明细表
        if (vm.drawingGrid.tree.isTree) {
          vm.page.isTree = true;
          vm.page.tree = vm.drawingGrid.tree.treeProps;
        }
        if (vm.drawingGrid.treeFilter && vm.drawingGrid.treeFilter.visible) {
          vm.hasLeftLayout = true;
          vm.leftLayoutConf = vm.drawingGrid.treeFilter;
          vm.leftLayoutStyle = {
            width: vm.leftLayoutConf.width || 200
          };
        }
        // 查询条件
        const params = vm.buildDefaultFilters(vm.drawingGrid.queryParams);
        vm.page.searchInfo.orFilters.push(...params.orFilters);
        vm.page.searchInfo.filters.push(...params.andFilter);
        vm.page.fetchFields.push(...params.fetchFields);
        // 父Id-Code
        const assForm = vm.item.__associate_form__;
        if (assForm) {
          vm.page.searchInfo.parentFormCode = assForm.parent.code;
          if (assForm.id) {
            // 指定ParentFieldId
            vm.page.searchInfo.associatedId = assForm.id;
            vm.page.searchInfo.parentId = vm.entity[assForm.pField.name];
          } else {
            vm.page.searchInfo.parentId = vm.entity.id;
          }
        }
        // page init
        vm.onPageInit();
        // 查询数据
        const ds = vm.drawingGrid.dataSource;
        if (vm.formConf.isAdd) {
          if (ds.isCustom && ds.hasCreator && ds.creator) {
            if (ds.creator.code) {
              vm.executeScript(ds.creator.code);
            } else {
              vm.$message.error("新建状态明细表初始化函数没有可执行代码");
            }
          } else {
            vm.isLoaded = true;
            vm.doLayoutTable();
            vm.$nextTick(() => {
              if (vm.item.autoRows && vm.item.autoRows > 0) {
                for (let i = 0; i < vm.item.autoRows; i++) {
                  const header = vm.$refs["TableHeader"];
                  header &&
                    header.handelButtonAction &&
                    header.handelButtonAction("btn_add_default");
                }
              }
            });
          }
        } else {
          if (vm.formConf.isDraft) {
            vm.tableData =
              vm.formConf.detailsData[vm.config.componentId] ||
              vm.formConf.detailsData[vm.formCode] ||
              [];
            vm.isLoaded = true;
            vm.doLayoutTable();
          } else {
            if (ds.isCustom && ds.hasEditor && ds.editor) {
              if (ds.editor.code) {
                vm.executeScript(ds.creator.code);
              } else {
                vm.$message.error("编辑状态明细表初始化函数没有可执行代码");
              }
            } else {
              vm.loadData();
            }
          }
        }
      });
    },
    loadDataSource(dsName) {
      if (!dsName) {
        this.$message.error("请指定数据源");
        return;
      }
      const ds = this.formConf.datapools.find(
        e => e.id === dsName || e.name === dsName
      );
      if (ds.remoteFunc) {
        const { id, name } = ds.remoteFunc;
        this.page.querySource = {
          type: "remote",
          enabled: true,
          id,
          name
        };
        this.loadData();
      } else {
        this.$message.error(`数据源=${dsName}，不存在`);
      }
    },
    loadData() {
      const vm = this;
      vm.selected = vm.selectRadio = null;
      vm.selection = [];
      QueryObjectApi.queryList(vm.formCode, vm.page).then(res => {
        if (res.data.success === true) {
          // 加载成功
          vm.page.totalRows = res.data.totalRows || 0;
          const treeDef = vm.drawingGrid.tree;
          if (treeDef.isTree && !treeDef.treeProps.isServerTree) {
            vm.tableData = buildClientTree(
              treeDef.treeProps,
              res.data.rows || []
            );
          } else {
            vm.tableData = vm.getSubSummaryGrid(res.data.rows || []);
          }
          vm.isLoaded = true;
          vm.onFetchData(vm.tableData);
        } else {
          vm.$error(res.data.errorCode, res.data.errorMessage, "查询数据");
        }
        vm.$nextTick(() => {
          vm.doLayoutTable();
        });
      });
    },
    queryData() {
      this.loadData();
    },
    onInfiniteLoad() {
      const vm = this;
      const tableData = this.tableDataFilter;
      vm.infinite.totalPages = Math.ceil(
        tableData.length / vm.infinite.pageSize
      );
      // 没有数据
      if (tableData.length === 0) {
        vm.initInfiniteData();
      }
      if (!vm.infinite.disabled && !vm.tableLoading) {
        if (vm.infinite.currentPage <= vm.infinite.totalPages) {
          const start = Math.min(
            vm.infinite.pageSize * vm.infinite.currentPage
          );
          const maxSize = tableData.length;
          for (let index = 0; index < vm.infinite.pageSize; index++) {
            if (start + index >= maxSize) {
              break;
            }
            vm.infinite.data.push(tableData[start + index]);
          }
        }
        vm.infinite.currentPage++;
        if (vm.infinite.currentPage >= vm.infinite.totalPages) {
          vm.infinite.disabled = true;
        }
      }
    },
    handleExport() {
      const fileName = this.drawingGrid.__associate_form__.form.name;
      this.exportJSONExcel(this.tableData, fileName);
    },
    handleCustomAction({ selection, command, item, type }) {
      const vm = this;
      if (item && item.pickDialog === true && isObject(item.pickDialogProps)) {
        const {
          dialogId,
          items,
          sourceFormCode,
          sourceFormId,
          sourceFormName,
          targetFormCode,
          targetFormId,
          targetFormName
        } = item.pickDialogProps;
        if (
          dialogId &&
          items &&
          items.length > 0 &&
          sourceFormCode &&
          targetFormCode
        ) {
          // Build & push dialog params
          // 赋值
          // 1.Open Dialog
          vm.openDialog(dialogId, (data, dialog) => {
            // 2.Open Dialog & call back
            const detailList = [];
            if (Array.isArray(data)) {
              data.forEach(e => {
                const row = vm.getInitAddRecord();
                items.forEach(field => {
                  const { field_key, op, source_path_name } = field;
                  if (field_key && op) {
                    switch (op) {
                      case "eq":
                        row[field_key] = source_path_name
                          ? e[source_path_name]
                          : null;
                        break;
                      case "static":
                        row[field_key] = field.defaultValue || null;
                        break;
                      case "variable":
                        // todo
                        break;
                      case "entity":
                        // todo
                        break;
                    }
                  }
                });
                detailList.push(row);
              });
            }
            // push data to detailList
            detailList.forEach(row => {
              // 判断是否重复数据
              vm.tableData.push(row);
            });
            vm.$nextTick(() => {
              vm.doLayoutTable();
            });
            // todo: 回填主表数据?
            // 关闭对话框
            dialog.onClose();
          });
        } else {
          vm.$message.error("选择数据对话框，格式不正确");
        }
      }
      vm.handleCustomActionScript({ selection, command, item, type });
    }
  }
};
</script>

<style lang="scss" scoped>
.my-tb-grid-detail {
  padding-top: 12px;
  width: 100%;

  .has-focus {
    outline: rgba(250, 195, 221, 0.75) 1px dashed;
  }

  ::v-deep {
    .el-table {
      .el-table__body-wrapper {
        z-index: 2;
      }

      .el-table__fixed-footer-wrapper tbody td.custom-cell {
        border-right: 1px solid #dbdfe5 !important;
      }

      &.detail-table.is-edit {
        .group-header {
          height: 22px;
          padding: 0 5px;
        }

        .caret-wrapper {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          height: 26px;
          width: 24px;
          vertical-align: middle;
          cursor: pointer;
          overflow: initial;
          position: relative;
        }

        .sort-caret {
          &.ascending {
            top: 2px;
          }

          &.descending {
            bottom: 2px;
          }
        }

        .el-table__header {
          .is-edit {
            color: #006cff;

            &.is-required {
              color: #ff0000;
            }
          }
        }

        .el-table__body-wrapper {
          .el-table__row {
            min-height: 33px;
            height: 33px;
            line-height: 33px;

            .el-input__inner.number {
              text-align: right;
            }
          }
        }
      }
    }
    .el-table__empty-block {
      width: 100% !important;
    }
  }
}
</style>
