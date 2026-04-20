<template>
  <div v-if="config && config.visible" class="em-table-header">
    <div class="dt-caption clearfix">
      <div v-if="config.showTitle === true" class="dt-title line">
        {{ title }}
      </div>
      <!--<el-dropdown v-if="conf.showScenes===true" trigger="click" size="medium" placement="bottom-start" @command="handleCommand">
        <el-button type="text" plain :border="false" size="mini" class="dt-term-item">
          全部<i class="el-icon-arrow-down el-icon&#45;&#45;right" />
        </el-button>
        <el-dropdown-menu slot="dropdown" class="dt-term-menu">
          <el-dropdown-item command="all">全部</el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>-->
      <div
        v-if="config ? config.showSearch === true : true"
        class="dt-search-box dt-term-search-box"
      >
        <el-select
          v-model="searchField"
          :default-first-option="true"
          value-key="__path_name__"
          size="mini"
          filterable
          clearable
          class="search-field-box"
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
          v-show="!!searchField"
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
            clearable
            placeholder="请输入关键字，多个关键字以空格分开"
            class="search-value-input"
            style="min-width: 260px;"
            @keypress.enter.native="handleSearch('text')"
          />
          <el-input
            v-else-if="searchType === 'number'"
            v-model="searchNumber"
            type="number"
            size="mini"
            clearable
            placeholder="请输入关键字"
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
          <el-button
            type="text"
            circle
            icon="el-icon-search"
            class="search-button icon-button"
            @click="handleSearch()"
          />
        </div>
      </div>
      <div v-if="config.showButtons" class="dt-header-box">
        <div class="dt-header-control-groups">
          <template>
            <template v-for="(item, index) in config.buttonItems">
              <el-button
                v-if="showButton(item) && checkBtnAuthority(item)"
                :key="index"
                :ref="'Ref_' + item.code"
                type="text"
                circle
                class="icon-button"
                size="mini"
                :title="item.name"
                @click.stop="handleClick(item.code, item)"
              >
                <span v-if="conf.buttonStyle === 'text'" class="button-text">{{
                  conf.buttonStyle === "text" ? item.name : ""
                }}</span>
                <i v-else :class="[item.icon || 'el-icon-edit']" />
              </el-button>
            </template>
          </template>
          <el-button
            v-if="!isEdit && false"
            type="text"
            circle
            title="设置"
            icon="el-icon-setting"
            class="icon-button"
            @click="handleSettings()"
          />
          <el-button
            v-if="!isEdit"
            type="text"
            circle
            title="刷新"
            icon="el-icon-refresh"
            class="icon-button"
            @click="handleCommand('refresh')"
          />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import ToolbarConf from "@/utils/ToolbarConf";
import { getOperators, getSearchInputType } from "@/fx/Operation";
import { WorkflowStatus, AuditStatus } from "@/fx/data/Workflow";
import DateUtils from "@/fx/DateUtils";
import FormFieldApi from "@/api/metadata/FormFieldApi";
import DictApi from "@/api/system/DictApi";
import UserApi from "@/api/system/UserApi";
import OrganApi from "@/api/system/OrganApi";
import RoleApi from "@/api/system/RoleApi";
import QueryObjectApi from "@/api/object/QueryObjectApi";

export default {
  name: "EMTableHeader",
  props: {
    isEdit: {
      type: Boolean,
      default: false
    },
    isWorkflowPage: {
      type: Boolean,
      default: false
    },
    formCode: {
      type: String,
      default: ""
    },
    title: {
      type: String,
      default: ""
    },
    conf: {
      type: Object,
      default: () => {}
    },
    columns: {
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
      dateRange: DateUtils.getDateRange("to_month"),
      searchDateRange: DateUtils.getDateRangeValue("to_month"),
      dateRangeOptions: DateUtils.getRangeOptions(),

      searchItems: [],
      optionList: [],
      statusList: [],
      cacheFieldMap: new Map(),

      btnAuthorities: [],

      hasOCRService: false
    };
  },
  computed: {
    config() {
      return Object.assign({}, ToolbarConf, this.conf);
    },
    operatorList() {
      const list = getOperators(
        this.searchField ? this.searchField.type : "ALL"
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
    const vm = this;
    vm.dateRange = DateUtils.getDateRange("to_month");
    vm.searchDateRange = DateUtils.getDateRangeValue("to_month");
    vm.dateRangeOptions = DateUtils.getRangeOptions();
    vm.searchItems = vm.getSearchItems();
    vm.hasOCRService = vm.$store.state.app.hasOCRService;
    vm.getBtnAuthorities();
  },
  methods: {
    getSearchItems() {
      const list = [];
      let isWorkflow = false;
      if (this.isFinalForm) {
        if (this.formCode) {
          FormFieldApi.getFieldList(this.formCode, this.searchFields).then(
            res => {
              (res.data.rows || []).forEach(e => {
                if ((e.column_name || "").toUpperCase() === "WORKFLOW_ID") {
                  isWorkflow = true;
                }
                list.push({
                  ...e,
                  __path_name__: e.name,
                  __path_label__: e.label
                });
              });
            }
          );
        }
      } else {
        const columns = this.columns || [];
        columns.forEach(item => {
          const dataKey = (item.dataKey || "").toUpperCase();
          switch (dataKey) {
            case "WORKFLOW_ID":
            case "AUDITORID":
              isWorkflow = true;
              break;
            default:
              list.push(
                Object.assign({}, item.__field__, {
                  valueField: item.__config__.valueField,
                  labelField: item.__config__.labelField,
                  label: item.title
                })
              );
              break;
          }
        });
      }
      if (isWorkflow) {
        list.push({
          type: "WORKFLOW",
          name: "workflowStatus",
          label: "流程状态",
          __path_name__: "workflowStatus",
          __path_label__: "流程状态"
        });
        list.push({
          type: "AUDITOR",
          name: "auditStatus",
          label: "审核状态",
          __path_name__: "auditStatus",
          __path_label__: "审核状态"
        });
      }
      return list;
    },
    getOptionList() {
      this.optionList = [];
      let assForm;
      this.getFormField(this.searchField.id).then(field => {
        switch (field.type) {
          case "RADIO":
          case "CHECKBOX":
          case "SELECT":
          case "DICT":
          case "ENUMS":
            this.getDictList(field.dictKey, this.optionList);
            break;
          case "BOOLEAN":
            this.getStatusList();
            break;
          case "USER":
            // 用户
            UserApi.queryList().then(res => {
              const rows = res.data.rows || [];
              rows.forEach(e => {
                this.optionList.push({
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
                this.optionList.push({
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
                this.optionList.push({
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
                  this.optionList.push({
                    value: e[this.searchField.valueField || "id"],
                    label: e[this.searchField.labelField || "name"]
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
          this.statusList = WorkflowStatus;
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
    getFormField(id) {
      return new Promise(resolve => {
        let field = this.cacheFieldMap.get(id);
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
    handleSearch(arg) {
      const vm = this;
      const type = arg || vm.searchType;
      let searchData = null;
      if (vm.searchField != null && vm.searchField.__path_name__) {
        searchData = {
          field: vm.searchField.__path_name__,
          op: vm.searchOp
        };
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
              searchData.value = [vm.searchSelect] || [];
            }
            break;
          case "text":
          default:
            searchData.value = [vm.searchText || ""];
            break;
        }
      } else {
        searchData = {
          field: "*",
          op: vm.searchOp,
          value: [vm.searchText || ""]
        };
      }
      vm.$emit("search", searchData);
    },
    getSearchDateValue() {
      const begin = this.searchDate;
      switch (this.searchOp || "") {
        case "eq":
          if (begin) {
            return [
              window
                .moment(begin)
                .startOf("days")
                .toDate(),
              window
                .moment(begin)
                .endOf("days")
                .toDate()
            ];
          } else {
            return [];
          }
        case "before":
          return [
            window
              .moment(begin)
              .startOf("days")
              .toDate()
          ];
        case "after":
          return [
            window
              .moment(begin)
              .endOf("days")
              .toDate()
          ];
        case "isnull":
        case "notnull":
          return [];
        case "between":
        default:
          if (this.searchDateRange.length === 2 && this.searchDateRange[1]) {
            return [
              window
                .moment(this.searchDateRange[0])
                .startOf("days")
                .toDate(),
              window
                .moment(this.searchDateRange[1])
                .endOf("days")
                .toDate()
            ];
          } else {
            return [];
          }
      }
    },
    handleDateRangeChange() {
      if (this.dateRange && this.dateRange.value.length === 2) {
        this.searchDateRange = [...this.dateRange.value];
      }
      if (this.dateRange !== "custom") {
        this.handleSearch("date");
      }
    },
    handleCommand(command) {
      this.$emit("tb-click", command);
    },
    handleSettings() {
      // 设置表单样式
      alert("设置列表显示");
    },
    handleClick(command, item) {
      this.$emit("tb-click", command, item);
    },
    showButton(button) {
      return (
        !button.hidden &&
        (!button.isOcr || (button.isOcr && this.hasOCRService))
      );
    },
    getBtnAuthorities() {
      const that = this;
      if (
        that.config.showButtons &&
        that.config.buttonItems &&
        that.config.buttonItems.length > 0
      ) {
        RoleApi.queryFormBtnAuthority(that.formCode).then(res => {
          that.btnAuthorities = res.data.rows || [];
        });
      }
    },
    checkBtnAuthority(buttonItem) {
      if (buttonItem.isPermButton) {
        let hasAuth = false;
        this.btnAuthorities.forEach(item => {
          if (buttonItem.code === item.buttonCode) {
            hasAuth = item.authorized;
          }
        });
        return hasAuth;
      } else {
        return true;
      }
    },
    handelButtonAction(btnCode) {
      const vm = this;
      const btn = vm.config.buttonItems.find(btn => btn.code === btnCode);
      if (btn) {
        vm.handleClick(btn.code, btn);
      }
    }
  }
};
</script>
<style lang="less">
.em-table-header {
  .dt-caption {
    height: 40px;
    background: #f4f8fe;
    position: relative;
    z-index: 600;
    display: flex;
    border: 1px solid #dfe6ec;
    border-bottom: none;

    .dt-title {
      padding: 4px 16px 4px 5px;
      margin: 0 8px 0 0;
      font-size: 13px;
      line-height: 30px;
      position: relative;
      color: #181c25;

      &.line:after {
        content: "";
        display: block;
        width: 1px;
        height: 16px;
        background-color: #dee1e6;
        position: absolute;
        right: 0;
        top: 13px;
      }
    }

    .dt-term-item {
      position: relative;
      height: 100%;
      font-size: 14px;
      padding: 0;
    }
  }

  .dt-term-menu {
    width: 200px;
  }

  .dt-header-box {
    flex: 1;
    position: relative;
    height: 100%;
    margin-right: 10px;
    text-align: right;
    margin-top: 0;

    .dt-btn-groups {
      font-size: 13px;

      .el-button + .el-button {
        margin-left: 6px;
      }
    }

    .dt-header-control-groups {
      height: 100%;
      position: relative;
      display: flex;
      flex-direction: row;
      justify-content: flex-end;

      .icon-button {
        height: 100%;
        font-size: 18px;
        padding: 0;
      }

      .button-text {
        font-size: 14px;
      }
    }
  }

  .my-tb-info {
    height: 44px;
    line-height: 44px;
    padding: 0 20px;
    background-color: #f0f2f5;
    color: #999;
  }

  .dt-search-box {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 40px;
    padding-left: 10px;

    .date-range-wrap {
      display: flex;
      align-items: center;
    }

    &.dt-term-search-box {
      display: flex;
    }

    .search-button {
      height: 30px;
      padding: 0 10px;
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

    .search-field-box {
      width: 120px;
      margin-right: 5px;
    }

    .search-op-box {
      margin-right: 5px;
      width: 100px;
    }

    .search-value-box {
      min-width: 280px;
      max-width: 70%;
      flex: 1;
      display: flex;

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
</style>
