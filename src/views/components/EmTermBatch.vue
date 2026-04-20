<template>
  <div
    class="dt-term-batch clearfix"
    :style="termBatchStyle"
    v-bind="$attrs"
    v-on="$listeners"
  >
    <!-- <EmSearchForm
      v-if="showSearchForm"
      ref="EmSearchForm"
      :form-code="formCode"
      :form-conf="formConf"
      :conf="config"
      :columns="columns"
      @search="handleSearchForm"
    /> -->
    <div class="dt-term-item clearfix">
      <div style="float: left;display: flex">
        <div
          v-if="config ? config.showSearch === true : true"
          class="dt-search-box dt-term-search-box"
        >
          <el-select
            v-model="searchField"
            :default-first-option="true"
            value-key="__path_name__"
            size="mini"
            class="search-field-box"
            filterable
            clearable
            @change="handleFieldChange"
          >
            <el-option :value="null" label="全字段" />
            <el-option
              v-for="(item, index) in searchItems"
              :key="index"
              :value="item"
              :label="item.label"
            />
          </el-select>
          <el-select
            v-show="searchField && searchField.type !== 'DATETIME' && true"
            v-model="searchOp"
            :default-first-option="true"
            size="mini"
            class="search-op-box"
            @change="handleOpChange"
          >
            <el-option
              v-for="op in operatorList"
              :key="op.value"
              :value="op.value"
              :label="op.label"
            />
          </el-select>
          <div v-if="isShowSearch" class="search-value-box">
            <el-input
              v-if="searchType === 'text'"
              v-model="searchText"
              size="mini"
              placeholder="请输入关键字，多个关键字以空格分开"
              class="search-value-input"
              clearable
              style="min-width: 260px;"
              @keypress.enter.native="handleSearch('text')"
            />
            <el-input
              v-else-if="searchType === 'number'"
              v-model="searchNumber"
              type="number"
              size="mini"
              placeholder="请输入关键字"
              clearable
              class="search-value-input"
              @keypress.enter.native="handleSearch('number')"
            />
            <template v-if="searchType === 'date'">
              <div v-if="isDateRange" class="date-range-wrap">
                <el-select
                  v-model="dateRange"
                  value-key="key"
                  size="mini"
                  style="width: 100px"
                  @change="handleDateRangeChange"
                >
                  <el-option
                    label="全部"
                    :value="{ key: 'all', label: '全部', value: [] }"
                  />
                  <el-option
                    label="自定义"
                    :value="{ key: 'custom', label: '自定义', value: [] }"
                  />
                  <el-option
                    v-for="(item, index) in dateRangeOptions"
                    :key="index"
                    :label="item.title"
                    :value="item"
                  />
                </el-select>
                <template>
                  <el-date-picker
                    key="mySearchDateFrom"
                    v-model="searchDateRange[0]"
                    type="date"
                    align="right"
                    class="date-range from"
                    size="mini"
                    clearable
                    placeholder="请选择"
                    :disabled="dateRange.key !== 'custom'"
                    @change="handleSearch('date')"
                  />
                  <span style="padding: 0 5px;">到</span>
                  <el-date-picker
                    key="mySearchDateTo"
                    v-model="searchDateRange[1]"
                    type="date"
                    align="right"
                    class="date-range to"
                    size="mini"
                    clearable
                    placeholder="请选择"
                    :disabled="dateRange.key !== 'custom'"
                    @change="handleSearch('date')"
                  />
                </template>
              </div>
              <el-date-picker
                v-else
                key="mySearchDate"
                v-model="searchDate"
                type="date"
                align="right"
                class="search-value-input"
                size="mini"
                clearable
                placeholder="请选择"
                @change="handleSearch('date')"
              />
            </template>
            <template v-else-if="searchType === 'select'">
              <el-select
                v-if="isMultiple"
                v-model="searchSelectList"
                :multiple="true"
                class="search-value-input"
                size="mini"
                clearable
                filterable
                placeholder="请选择"
                @change="handleSearch('select')"
              >
                <el-option
                  v-for="item in optionList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
              <el-select
                v-else
                v-model="searchSelect"
                :multiple="false"
                class="search-value-input"
                size="mini"
                clearable
                filterable
                placeholder="请选择"
                @change="handleSearch('select')"
              >
                <el-option
                  v-for="item in optionList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </template>
            <template v-else-if="searchType === 'status'">
              <el-select
                v-if="isMultiple"
                v-model="searchSelectList"
                :multiple="true"
                class="search-value-input"
                size="mini"
                clearable
                filterable
                placeholder="请选择"
                @change="handleSearch('status')"
              >
                <el-option
                  v-for="item in statusList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
              <el-select
                v-else
                v-model="searchSelect"
                :multiple="isMultiple"
                class="search-value-input"
                size="mini"
                clearable
                filterable
                placeholder="请选择"
                @change="handleSearch('status')"
              >
                <el-option
                  v-for="item in statusList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </template>
          </div>
        </div>
      </div>
      <el-button
        v-if="config ? config.showSearch === true : true"
        type="text"
        circle
        icon="el-icon-search"
        class="search-button icon-button"
        @click.stop="handleSearch()"
      />
      <el-button
        v-if="(config ? config.showFilterBtn === true : true) && showSearchForm"
        type="text"
        size="mini"
        class="dt-btn-filter"
        @click="onFilterButton"
      >
        {{ searchVisible ? "收起筛选" : "展开筛选" }}
        <i
          class="fa el-icon-arrow-down"
          :class="{ 'rotate-icon': isRotated, 'no-rotate-icon': !isRotated }"
        />
      </el-button>
      <div
        v-if="(formConf && formConf.isReport) || isDesign"
        class="dt-op-box"
        style="float: right; display: flex; margin-right: 0;align-items: center"
      >
        <div
          :class="['dt-op-box', isDesign ? 'none-event' : '']"
          style="margin-left: 10px;"
        >
          <div
            v-if="config ? config.showButtons === true : true"
            class="dt-btn-groups"
          >
            <template v-for="(item, index) in config.buttonItems">
              <el-button
                v-if="
                  !item.hidden &&
                    config.showButtonSize > index &&
                    checkBtnAuthority(item)
                "
                :key="index"
                :type="item.buttonStyle || ''"
                class="pms-button-primary"
                size="mini"
                :loading="toolbarLoading"
                @click.stop="handleClick(item.code)"
                >{{ item.name }}
              </el-button>
            </template>
            <el-dropdown
              v-if="config.buttonItems.length > config.showButtonSize"
              trigger="click"
              size="medium"
              @command="handleClick"
            >
              <el-button size="mini" type="default" style="margin-left: 5px;"
                ><i class="el-icon-more"
              /></el-button>
              <el-dropdown-menu slot="dropdown">
                <template v-for="(item, index) in config.buttonItems">
                  <el-dropdown-item
                    v-if="
                      !item.hidden &&
                        config.showButtonSize <= index &&
                        checkBtnAuthority(item)
                    "
                    :key="index"
                    :command="item.code"
                    :divided="item.divided === true"
                    >{{ item.name }}
                  </el-dropdown-item>
                </template>
                <!--<el-dropdown-item
                  v-if="showBiButton"
                  type="text"
                  circle
                  icon="el-icon-s-data"
                  class="icon-button"
                  command="BIFX"
                  style="border-top: 1px solid #eee;"
                  @click.stop="handleBIModal()"
                >
                  BI分析
                </el-dropdown-item>-->
                <el-dropdown-item
                  v-if="showConfigButton"
                  type="text"
                  circle
                  icon="el-icon-setting"
                  class="icon-button"
                  command="XSSZ"
                  @click.stop="handleSettings()"
                  >显示设置</el-dropdown-item
                >
                <el-dropdown-item
                  v-if="showQuestion && showHelpIcon"
                  type="text"
                  circle
                  icon="el-icon-question"
                  command="ZXBZ"
                  class="icon-button"
                  @click.stop="handleDocsClick()"
                  >在线帮助</el-dropdown-item
                >
              </el-dropdown-menu>
            </el-dropdown>
          </div>
        </div>
      </div>
    </div>
    <DocsView
      v-if="docsVisible && formCode"
      :visible.sync="docsVisible"
      :form-code="formCode"
      :is-form="true"
    />
    <!-- 筛选-弹框 -->
    <div
      v-show="searchVisible"
      ref="filterDialog"
      style="padding: 10px 0 0;position: absolute;"
      :style="{
        left: filterDialogLeft + 'px'
      }"
    >
      <div class="filter-dialog">
        <div class="filter-dialog-div">
          <EmSearchForm
            v-if="showSearchForm"
            ref="EmSearchForm"
            :form-code="formCode"
            :form-conf="formConf"
            :conf="config"
            :columns="columns"
            @search="handleSearchForm"
            @cancel="handleSearchCancel"
          />
        </div>
        <!--
      <div style="flex: 1;" @click="searchVisible = !searchVisible"></div>
      <div class="btn-operation">
        <el-button type="primary" size="small">查 询</el-button>
        <el-button size="small">重 置</el-button>
        <el-button size="small" @click="searchVisible = false">取 消</el-button>
      </div> -->
      </div>
    </div>
  </div>
</template>
<script>
import ToolbarConf from "@/utils/ToolbarConf";
import EMScript from "@/components/ui/comp/js/EMScript";
import { isObjectObject } from "@/utils";
import { getOperators, getSearchInputType } from "@/fx/Operation";
import { WorkflowCompleteStatus, AuditStatus } from "@/fx/data/Workflow";
import Format from "@/utils/Format";
import DateUtils from "@/fx/DateUtils";
import FormFieldApi from "@/api/metadata/FormFieldApi";
import DictApi from "@/api/system/DictApi";
import UserApi from "@/api/system/UserApi";
import OrganApi from "@/api/system/OrganApi";
import RoleApi from "@/api/system/RoleApi";
import QueryObjectApi from "@/api/object/QueryObjectApi";
import DocsApi from "@/api/admin/DocsApi";
import EmSearchForm from "./EmSearchForm";
import DocsView from "@/views/admin/docs/DocsView";
import FormAplApi from "@/api/metadata/FormAplApi";

export default {
  name: "EmTermBatch",
  components: {
    EmSearchForm,
    DocsView
  },
  mixins: [EMScript],
  props: {
    formCode: {
      type: String,
      default: ""
    },
    formConf: {
      type: Object,
      default: () => {}
    },
    conf: {
      type: Object,
      default: () => {}
    },
    columns: {
      type: Array,
      default: () => []
    },
    searchFields: {
      type: Array,
      default: () => []
    },
    isFinalForm: {
      type: Boolean,
      default: false
    },
    defaultSearchItems: {
      type: Array,
      default: () => []
    },
    isDesign: {
      type: Boolean,
      default: false
    },
    showHelpIcon: {
      type: Boolean,
      default: true
    },
    showConfigButton: {
      type: Boolean,
      default: false
    },
    showBiButton: {
      type: Boolean,
      default: false
    },
    authorities: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      searchField: null,
      searchOp: null,
      searchText: "",
      searchNumber: null,
      searchSelect: null,
      searchSelectList: [],
      searchDate: new Date(),
      dateRange: { key: "all", label: "全部", value: [] },
      searchDateRange: [],
      dateRangeOptions: DateUtils.getRangeOptions(),

      searchItems: [],
      optionList: [],
      statusList: [],

      // 审核状态
      auditStatus: [],
      workflowStatus: [],
      cacheFieldMap: new Map(),

      showQuestion: false,
      docsVisible: false,

      // 筛选弹框
      searchVisible: false,

      lockItems: [],
      isRotated: false,
      filterDialogLeft: 0
    };
  },
  computed: {
    config() {
      return this.conf || ToolbarConf;
    },
    operatorList() {
      const list = getOperators(
        this.searchField ? this.searchField.type : "ALL",
        this.searchField && this.searchField.multiple && true
      );
      // eslint-disable-next-line vue/no-side-effects-in-computed-properties
      this.searchOp = (list && list[0] && list[0].value) || "eq";
      return list;
    },
    isShowSearch() {
      return (
        this.searchOp &&
        this.searchOp !== "notnull" &&
        this.searchOp !== "isnull" &&
        this.searchOp !== "notzero" &&
        this.searchOp !== "zero"
      );
    },
    searchType() {
      if (this.searchField) {
        switch (this.searchField.type) {
          case "RADIO":
          case "CHECKBOX":
          case "SELECT":
          case "DICT":
          case "ENUMS":
            return this.searchField.isDict ? "select" : "status";
          default:
            return getSearchInputType(this.searchField.type);
        }
      }
      return "text";
    },
    isDateRange() {
      return this.searchOp === "between";
    },
    isMultiple() {
      return this.searchOp === "in" || this.searchOp === "notin";
    },
    termBatchStyle() {
      return "";
    },
    showSearchForm() {
      return (
        this.config.searchForm &&
        this.config.searchForm.visible &&
        this.config.searchForm.items.length > 0
      );
    },
    toolbarLoading() {
      return this.lockItems.find(button => button.loading === true) > -1;
    }
  },
  watch: {
    searchField: {
      handler(val) {
        this.optionList = [];
        this.statusList = [];
        this.searchSelect = null;
        this.searchSelectList = [];
        switch (this.searchType) {
          case "status":
            this.getStatusList();
            break;
          case "select":
            this.getOptionList();
            break;
          default:
            break;
        }
        this.$nextTick(() => {
          this.handleSearch(this.searchType);
        });
      }
    }
  },
  mounted() {
    this.onPageLoad();
    console.log("this.conf.quickSearch", this.conf);
    if (
      this.conf &&
      this.conf.quickSearch &&
      this.conf.quickSearch.visible === true
    ) {
      if (this.conf.quickSearch.showAuditFilter === true) {
        this.filterDialogLeft = this.filterDialogLeft - 175;
      }
      if (this.conf.quickSearch.showWorkflowFilter === true) {
        this.filterDialogLeft = this.filterDialogLeft - 160;
      }
    }
    console.log("this.filterDialogLeft", this.filterDialogLeft);
  },
  methods: {
    onPageLoad() {
      const vm = this;
      vm.dateRange = { key: "all", label: "全部", value: [] };
      vm.searchDateRange = [];
      vm.dateRangeOptions = DateUtils.getRangeOptions();
      vm.searchItems = this.getSearchItems();
      vm.showQuestion = false;
      DocsApi.hasDocs(vm.formCode).then(res => {
        vm.showQuestion = res.data.model || false;
      });
    },
    getSearchItems() {
      const vm = this;
      const list = [];
      let isWorkflow = false;
      if (vm.defaultSearchItems && vm.defaultSearchItems.length > 0) {
        return vm.defaultSearchItems;
      }
      if (vm.isFinalForm) {
        if (vm.formCode) {
          if (vm.columns && vm.columns.length > 0) {
            vm.columns.forEach(column => {
              list.push(column);
            });
          } else {
            FormFieldApi.getFieldList(vm.formCode, vm.searchFields).then(
              res => {
                (res.data.rows || []).forEach(e => {
                  if ((e.column_name || "").toUpperCase() === "WORKFLOW_ID") {
                    isWorkflow = true;
                  }
                  list.push({
                    ...e,
                    __path_name__: e.column_name || e.name,
                    __path_label__: e.label
                  });
                });
              }
            );
          }
        }
      } else {
        const columns = vm.columns || [];
        columns.forEach(column => {
          if (
            vm.isWorkflowStatusColumn(column) ||
            vm.isAuditStatusColumn(column)
          ) {
            isWorkflow = true;
          } else {
            list.push(
              Object.assign({}, column.__field__, {
                valueField: column.__config__.valueField,
                labelField: column.__config__.labelField,
                label: column.title
              })
            );
          }
        });
      }
      if (isWorkflow) {
        list.push({
          type: "WORKFLOW",
          name: "workflowStatus",
          label: "流程状态",
          __path_name__: "workflow_id.status",
          __path_label__: "流程状态"
        });
        list.push({
          type: "AUDITOR",
          name: "auditStatus",
          label: "审核状态",
          __path_name__: "auditorId",
          __path_label__: "审核状态"
        });
      }
      return list;
    },
    getOptionList() {
      const vm = this;
      vm.optionList = [];
      let assForm;
      vm.getFormField(vm.searchField).then(field => {
        switch (field.type) {
          case "RADIO":
          case "CHECKBOX":
          case "SELECT":
          case "DICT":
          case "ENUMS":
            vm.getDictList(field.dictKey, vm.optionList);
            break;
          case "BOOLEAN":
            vm.getStatusList();
            break;
          case "USER":
            // 用户
            UserApi.queryList().then(res => {
              const rows = res.data.rows || [];
              rows.forEach(e => {
                vm.optionList.push({
                  value: e.id,
                  label: e.realname
                });
              });
            });
            break;
          case "ROLE":
            RoleApi.queryList({ enabled: true }).then(res => {
              const rows = res.data.rows || [];
              rows.forEach(e => {
                vm.optionList.push({
                  value: e.id,
                  label: e.realname
                });
              });
            });
            // 角色
            break;
          case "ORGAN":
            OrganApi.queryList().then(res => {
              const rows = res.data.rows || [];
              rows.forEach(e => {
                vm.optionList.push({
                  value: e.id,
                  label: e.fullName
                });
              });
            });
            // 部门
            break;
          case "CUSTOMER":
          case "PROJECT":
          case "CONTRACT":
          case "CONTRACTSUB":
          case "POSITION":
          case "ACCOUNT":
          case "ASSOCIATION":
            // 表单数据 -- 本表里存在的数据 这里应该写一个特殊的查询接口
            assForm = field.associatedForm;
            if (assForm) {
              const page = {
                pagination: false,
                fetchFields: [],
                searchInfo: {
                  filters: [],
                  orders: []
                }
              };
              QueryObjectApi.queryList(assForm.code, page).then(res => {
                const rows = res.data.rows || [];
                rows.forEach(e => {
                  vm.optionList.push({
                    value: e[vm.searchField.valueField || "id"],
                    label: e[vm.searchField.labelField || "name"]
                  });
                });
              });
            }
            break;
        }
      });
    },
    getDictList(rootKey, optionList) {
      DictApi.listByKey(rootKey).then(res => {
        const rows = res.data.rows || [];
        rows.forEach(e => {
          optionList.push({
            value: e.id,
            label: e.label
          });
        });
      });
    },
    getStatusList() {
      this.statusList = [];
      switch (this.searchField.type) {
        case "WORKFLOW":
          this.statusList = WorkflowCompleteStatus;
          break;
        case "AUDITOR":
          this.statusList = AuditStatus;
          break;
        default:
          this.setFieldOptions(this.searchField.id, this.statusList);
          break;
      }
    },
    setFieldOptions(id, optionList) {
      this.getFormField(id).then(field => {
        const list = field.options ? JSON.parse(field.options) : [];
        optionList.push(...list);
      });
    },
    getFormField(idOrField) {
      return new Promise(resolve => {
        if (
          isObjectObject(idOrField) &&
          ((idOrField.id && idOrField.id.length !== 36) ||
            idOrField.isFinalizing)
        ) {
          resolve(idOrField);
        } else {
          let field = this.cacheFieldMap.get(idOrField);
          if (field) {
            resolve(field);
          } else {
            FormFieldApi.getById(this.searchField.id).then(res => {
              if (res.data.model) {
                field = res.data.model;
                this.cacheFieldMap.set(res.data.model.id, res.data.model);
                resolve(field);
              }
            });
          }
        }
      });
    },
    handleFieldChange() {
      // if (!this.isShowSearch) {
      //   this.handleSearch(this.searchType)
      // }
    },
    handleOpChange() {
      if (!this.isShowSearch) {
        this.handleSearch(this.searchType);
      }
    },
    handleAuditChange() {
      const status = this.auditStatus.length === 1 ? this.auditStatus[0] : null;
      this.$emit("change", "audit-status", {
        value: status
      });
    },
    handleWorkflowChange() {
      const status =
        this.workflowStatus.length === 1 ? this.workflowStatus[0] : null;
      this.$emit("change", "workflow-status", {
        value: status
      });
    },
    handleSearch(type) {
      const vm = this;
      type = type || vm.searchType;
      let searchData = null;
      if (vm.searchField != null && vm.searchField.__path_name__) {
        searchData = {
          event: "field-search",
          field: vm.searchField.__path_name__,
          op: vm.searchOp,
          type: vm.searchField.type
        };
        if (vm.searchField.type === "AUDITOR") {
          // todo: build data
          searchData.op = vm.searchSelect === true ? "notnull" : "isnull";
        } else if (vm.searchField.type === "WORKFLOW") {
          // todo: build data
          searchData.field = "workflow.status";
          searchData.value = ["COMPLETED"];
          searchData.op = vm.searchSelect === true ? "eq" : "ne";
        } else {
          switch (type) {
            case "date":
              searchData.value = vm.getSearchDateValue();
              if (vm.searchOp === "eq") {
                searchData.op = "between";
              }
              break;
            case "number":
              searchData.value = [vm.searchNumber || 0];
              break;
            case "select":
            case "status":
              if (vm.isMultiple) {
                searchData.value = vm.searchSelectList;
              } else {
                searchData.value = vm.searchSelect ? [vm.searchSelect] : [];
              }
              break;
            default:
            case "text":
              searchData.value = [vm.searchText || ""];
              break;
          }
        }
      } else {
        searchData = {
          event: "field-search",
          field: "*",
          op: vm.searchOp,
          value: [vm.searchText || ""]
        };
      }
      vm.$emit("change", "search", searchData);
    },
    getSearchDateValue() {
      switch (this.searchOp || "") {
        case "eq":
          if (this.searchDate) {
            return [
              Format.date(this.searchDate, "YYYY-MM-DD 00:00:00"),
              Format.date(this.searchDate, "YYYY-MM-DD 23:59:59")
            ];
          }
          return [];
        case "before":
          if (this.searchDate) {
            return [Format.date(this.searchDate, "YYYY-MM-DD 00:00:00")];
          }
          return [];
        case "after":
          if (this.searchDate) {
            return [Format.date(this.searchDate, "YYYY-MM-DD 23:59:59")];
          }
          return [];
        case "isnull":
        case "notnull":
          return [];
        case "between":
        default:
          if (
            this.searchDateRange.length === 2 &&
            this.searchDateRange[0] &&
            this.searchDateRange[1]
          ) {
            return [
              Format.date(this.searchDateRange[0], "YYYY-MM-DD 00:00:00"),
              Format.date(this.searchDateRange[1], "YYYY-MM-DD 23:59:59")
            ];
          } else {
            return [];
          }
      }
    },
    handleDateRangeChange() {
      this.searchDateRange = [...this.dateRange.value];
      if (this.dateRange.key !== "custom") {
        this.handleSearch("date");
      }
    },
    handleSearchForm(searchData) {
      this.$emit("change", "adv-search", searchData);
    },
    handleSearchCancel() {
      this.searchVisible = false;
      this.$emit("search-resize", this.searchVisible);
    },
    onFilterButton() {
      this.searchVisible = !this.searchVisible;
      this.isRotated = !this.isRotated;
      this.$emit("search-resize", this.searchVisible);
    },
    handleCommand(command) {
      this.$emit("click", command, {});
    },
    handleSettings() {
      // 设置表单样式
      this.$emit("click", "btn_configurable_default", true);
    },
    handleBIModal() {
      // 显示BI Modal
      this.$emit("click", "btn_bimodal_default", true);
    },
    handleDocsClick() {
      this.docsVisible = true;
    },
    isWorkflowStatusColumn(column) {
      return (
        column.__field__.type === "WORKFLOW" ||
        column.__field__.__path_name__ === "workflow.status" ||
        column.__field__.__path_name__ === "workflow_id.status"
      );
    },
    isAuditStatusColumn(column) {
      return column.dataKey && column.dataKey.endsWith("auditorId");
    },
    checkBtnAuthority(buttonItem) {
      if (this.isDesign) {
        return true;
      }
      let hasAuth = false;
      if (
        this.authorities &&
        this.authorities[0] &&
        this.authorities[0].children
      ) {
        this.authorities[0].children.forEach(item => {
          if (buttonItem.code === item.buttonCode) {
            hasAuth = item.authorized;
          }
        });
      } else {
        // 若无 authorities 默认有权限
        hasAuth = true;
      }
      return hasAuth;
    },
    handleClick(command) {
      if (command === "BIFX") {
        this.handleBIModal();
        return;
      } else if (command === "XSSZ") {
        this.handleSettings();
        return;
      } else if (command === "ZXBZ") {
        this.handleDocsClick();
        return;
      }

      const vm = this;
      vm.eventName = "click";
      vm.commandName = command;
      const btn = vm.config.buttonItems.find(e => e.code === command);
      vm.actionButton = btn;
      const codeId =
        (btn && btn.events && btn.events.execute && btn.events.execute.id) ||
        undefined;
      if (codeId) {
        FormAplApi.getById(codeId).then(res => {
          if (res.data.success) {
            const code = res.data.model.aplCode || undefined;
            if (code) {
              vm.executeScript(code);
            } else {
              vm.$message.error("你没有正确定义按钮执行代码");
            }
          } else {
            vm.$error(res.data.errorCode, res.data.errorMessage);
          }
        });
      } else {
        vm.nextEvent();
      }
    },
    nextEvent() {
      this.$emit(this.eventName, this.commandName, this.actionButton);
    }
  }
};
</script>
<style lang="scss">
.el-dialog {
  .my-tb-frame {
    .dt-term-item {
      // padding-top: 14px;
    }
  }
}

.my-tb-frame {
  .dt-term-batch {
    position: relative;
    font-size: 12px;
    color: #666;
    z-index: 500;
    min-height: 6px;
    height: 46px;
    padding-top: 8px;
    // background-color: #fff;

    .dt-term-item {
      // padding: 0 0 10px 0;
      // background-color: #fff;
      // line-height: 28px;
      min-height: 28px;
      position: relative;
      display: flex;
      align-items: center;
      // padding-bottom: 14px;
    }

    .el-button--mini {
      padding: 6px 15px;
      height: 30px;
    }

    .dt-btn-filter {
      margin-right: 0 12px;
      padding: 0;
      color: #666;
      .icon {
        margin-right: 4px;
        font-size: 14px;
      }
    }
    .dt-btn-filter:hover {
      color: #588bff;
    }

    .search-button {
      height: 30px;
      padding: 0 10px;
      // margin-top: 5px;
      border-top: 1px solid #dcdfe6;
      border-radius: 0;
      border-bottom: 1px solid #dcdfe6;
      border-right: 1px solid #dcdfe6;
      color: #9f9f9f;
      i {
        font-size: 16px;
        font-weight: 500;
      }
    }

    .dt-search-box {
      height: 30px;

      &.dt-term-search-box {
        min-width: 350px;
        display: flex;
      }

      .search-field-box {
        width: 120px;
        margin-right: 5px;
      }

      .search-op-box {
        margin-right: 5px;
        width: 100px;
      }

      .search-value-box {
        /*max-width: 70%;*/
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: flex-end;

        .search-value-input {
          flex: 1;

          .el-select__tags {
            flex-wrap: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }
        }

        .date-range-wrap {
          display: flex;

          .date-range {
            flex: 1;
            margin-left: 5px;
            width: 130px;
          }
        }
      }

      input.el-input__inner {
        height: 30px;
      }

      .el-input-group__prepend {
        input.el-input__inner {
          height: 28px;
        }
      }

      .el-input-group__append {
        padding: 0 10px 0 15px;
        background: #fff;

        button.el-button {
          border: 0;
          padding: 9px 10px 9px 10px;
        }
      }
    }
  }

  .status-filters {
    height: 31px;
    display: flex;
    align-items: center;
  }
  .status-filters + .status-filters {
    margin-left: 10px;
  }

  .dt-control-groups {
    height: 30px;

    .help-button {
      margin-left: 5px;
    }
  }
  .filter-dialog {
    display: flex;
    flex-direction: column;
    // height: calc(100vh - 115px);
    // position: absolute;
    z-index: 10;
    width: 100%;
    background: transparent;
    // border: 1px solid #e7e7eb;
    // box-shadow: 8px 8px 5px 2px rgba(0,0,0,0.3);

    .filter-dialog-div {
      min-height: 36px;
      // background: #fff;
      // box-shadow:
      //   0 -2px 2px rgba(255, 255, 255, 0.3), /* 上方阴影 */
      //   3px 0 3px rgba(144, 147, 153, 0.3), /* 右方阴影 */
      //   0 5px 5px rgba(181, 182, 185, 0.3), /* 下方阴影 */
      //   -3px 0 3px rgba(181, 182, 185, 0.3); /* 左方阴影 */
      // padding-top: 10px;
      // padding-bottom: 8px;
    }
    .btn-operation {
      display: flex;
      justify-content: center;
      margin-top: 50px;
    }
  }
  .el-dropdown {
    vertical-align: middle;
  }
  .filter-dialog-div .el-form {
    background: unset;
  }
}
</style>
<style>
.rotate-icon {
  display: inline-block;
  transition: transform 0.3s ease-in-out;
  transform: rotate(-180deg);
}
.no-rotate-icon {
  display: inline-block;
  transition: transform 0.3s ease-in-out;
  transform: rotate(0deg);
}
</style>
