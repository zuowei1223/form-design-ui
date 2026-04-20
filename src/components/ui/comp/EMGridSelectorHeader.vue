<template>
  <div
    v-if="config && config.visible"
    v-bind="$attrs"
    class="dt-selector dt-term-batch clearfix"
    :style="termBatchStyle"
    v-on="$listeners"
  >
    <div class="dt-term-item clearfix">
      <div style="float: left; display: flex">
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
                placeholder="请选择"
                @change="handleSearch('date')"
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
                :multiple="isMultiple"
                class="search-value-input"
                size="mini"
                clearable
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
      </div>
      <div v-if="config.showButtons" class="dt-op-box" style="float: right;">
        <div class="dt-control-groups">
          <template v-for="(item, index) in config.buttonItems">
            <el-button
              v-if="!item.hidden"
              :key="index"
              type="text"
              circle
              :class="[
                'icon-button',
                conf.buttonStyle === 'icon' ? 'icon' : ''
              ]"
              size="mini"
              :icon="conf.buttonStyle === 'icon' ? item.icon : undefined"
              :title="item.name"
              @click="handleCommand(item.code, item)"
            >
              <span class="button-text">{{
                conf.buttonStyle === "text" ? item.name : ""
              }}</span>
            </el-button>
          </template>
          <template v-if="conf.buttonStyle === 'icon'">
            <el-button
              type="text"
              circle
              icon="el-icon-plus"
              :class="[
                'icon-button',
                conf.buttonStyle === 'icon' ? 'icon' : ''
              ]"
              @click="handleCommand('select')"
            />
            <el-button
              type="text"
              circle
              icon="el-icon-refresh"
              :class="[
                'icon-button',
                conf.buttonStyle === 'icon' ? 'icon' : ''
              ]"
              @click="handleCommand('refresh')"
            />
          </template>
          <template v-else>
            <el-button
              size="mini"
              type="default"
              @click="handleCommand('select')"
              >选择</el-button
            >
            <el-button
              size="mini"
              type="default"
              @click="handleCommand('refresh')"
              >刷新</el-button
            >
          </template>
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
import EMBaseGrid from "@/components/ui/comp/js/EMBaseGrid";

export default {
  name: "EMGridSelectorHeader",
  mixins: [EMBaseGrid],
  props: {
    formCode: {
      type: String,
      default: ""
    },
    conf: Object,
    columns: Array,
    isFinalForm: Boolean,
    searchFields: Array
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
      cacheFieldMap: new Map()
    };
  },
  computed: {
    config() {
      return this.conf || ToolbarConf;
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
      }
    }
  },
  mounted() {
    this.searchItems = this.getSearchItems();
  },
  methods: {
    getSearchItems() {
      const list = [];
      if (this.isFinalForm) {
        if (this.formCode) {
          FormFieldApi.getFieldList(this.formCode, this.searchFields).then(
            res => {
              (res.data.rows || []).forEach(e => {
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
          list.push(
            Object.assign({}, item.__field__, {
              valueField: item.__config__.valueField,
              labelField: item.__config__.labelField,
              label: item.title
            })
          );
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
    handleOpChange() {
      if (!this.isShowSearch) {
        this.handleSearch(this.searchType);
      }
    },
    handleSearch(type) {
      type = type || this.searchType;
      let searchData = null;
      if (this.searchField != null && this.searchField.__path_name__) {
        searchData = {
          field: this.searchField.__path_name__,
          op: this.searchOp
        };
        switch (type) {
          case "date":
            searchData.value = this.searchDateRange;
            break;
          case "number":
            searchData.value = [this.searchNumber || 0];
            break;
          case "select":
          case "status":
            if (this.isMultiple) {
              searchData.value = this.searchSelectList;
            } else {
              searchData.value = [this.searchSelect] || [];
            }
            break;
          default:
          case "text":
            searchData.value = [this.searchText || ""];
            break;
        }
      } else {
        searchData = {
          field: "*",
          op: this.searchOp,
          value: [this.searchText || ""]
        };
      }
      this.$emit("tb-change", "search", searchData);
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
      alert("开发中");
    }
  }
};
</script>
<style lang="scss">
.dt-selector.dt-term-batch {
  position: relative;
  font-size: 12px;
  color: #666;
  z-index: 500;
  min-height: 6px;
  background-color: #fff;

  .dt-term-item {
    padding: 5px 10px;
    background-color: #fff;
    line-height: 28px;
    min-height: 28px;
    position: relative;
  }

  .el-button--mini {
    padding: 6px 15px;
    height: 30px;
  }

  .dt-btn-filter {
    margin-right: 8px;
    padding: 3px 15px;

    .icon {
      margin-right: 4px;
      font-size: 14px;
    }
  }

  .dt-search-box {
    height: 30px;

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

  .dt-op-box {
    .icon-button.icon {
      margin-left: 0;
      padding: 5px 10px;

      i {
        font-size: 16px;
        font-weight: 500;
      }
    }
  }
}
</style>
