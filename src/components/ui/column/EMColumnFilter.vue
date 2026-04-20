<template>
  <el-popover
    v-if="isSelect"
    ref="popover"
    placement="bottom-start"
    width="240"
    trigger="click"
    popper-class="em-column-filter is-select"
    @show="onShowPopover"
    @hide="onHidePopover"
  >
    <div class="select-filter-line" style="padding: 10px 10px 0 15px;">
      <el-checkbox
        v-model="selectAll"
        :label="true"
        :indeterminate="isIndeterminate"
        class="value-filter-item"
        style="width: 100%;"
        @change="onChangeSelectAll"
      >全选
      </el-checkbox>
    </div>
    <el-scrollbar style="max-height: 60vh;" wrap-style="max-height: 50vh;">
      <div class="filter-tab">
        <div class="filter-section-container filter-panel-result-list">
          <div class="filter-section-padding">
            <div class="value-filter-item-list">
              <el-checkbox-group v-model="selection" v-loading="dataStore.loading">
                <el-checkbox
                  v-for="(item, index) in dataStore.data"
                  :key="index"
                  :label="item"
                  class="value-filter-item"
                  @change="onChangeSelectItem"
                >
                  {{ item.label }}
                </el-checkbox>
              </el-checkbox-group>
            </div>
          </div>
        </div>
      </div>
    </el-scrollbar>
    <div class="button-footer" style="margin: 5px 10px 10px 10px;">
      <el-button type="text" size="mini" @click="onResetSelect()">重置</el-button>
      <el-button type="primary" size="mini" @click="onConfirmSelect()">确定</el-button>
    </div>
    <div
      slot="reference"
      :class="['column-filter-button', showPopover ? 'is-popover' : '', hasFilter ? 'has-filter' : '']"
      @click.stop="onShowPopover"
    >
      <i class="fa fa-filter" />
    </div>
  </el-popover>
  <el-popover
    v-else-if="isDate"
    ref="popover"
    placement="bottom-start"
    width="240"
    trigger="click"
    popper-class="em-column-filter is-date"
    @show="onShowPopover"
    @hide="onHidePopover"
  >
    <el-scrollbar style="max-height: 60vh;" wrap-style="max-height: 60vh;">
      <el-radio-group
        v-for="(group, gIndex) in dateFilterList"
        :key="'group-' + gIndex"
        v-model="dateFilter.dateType"
        class="date-group"
        @change="onConfirmDateType"
      >
        <el-radio-button
          v-for="(op) in group.items"
          :key="op.key"
          :label="op"
        >{{ op.title }}
        </el-radio-button>
      </el-radio-group>
      <el-popover
        ref="datepicker"
        placement="right-start"
        width="250"
        trigger="hover"
        popper-class="custom-date-picker"
        @show="onShowPopover"
        @hide="onHidePopover"
      >
        <div class="picker-form-wrap">
          <label class="picker-label">开始日期：</label>
          <el-date-picker
            v-model="dateFilter.startDate"
            size="mini"
            clearable
            :append-to-body="false"
            :picker-options="startDateOptions"
          />
          <label class="picker-label">截至日期：</label>
          <el-date-picker
            v-model="dateFilter.endDate"
            size="mini"
            clearable
            :append-to-body="false"
            :picker-options="endDateOptions"
          />
          <el-button
            type="primary"
            size="mini"
            style="width: 220px; margin-top: 15px;"
            @click.stop="onConfirmCustomDate"
          >确定
          </el-button>
        </div>
        <div slot="reference" class="custom-date-wrap">
          <div
            :class="['date-picker', dateFilter.dateType === 'custom' ? 'is-active' : '' ]"
            @click="onConfirmDateType('custom')"
          >
            <span class="picker__inner">选择日期</span>
            <i class="el-icon-arrow-right arrow" />
          </div>
        </div>
      </el-popover>
      <el-radio-group v-model="dateFilter.dateType" class="date-group" @change="onConfirmDateType('all')">
        <el-radio-button label="all">全部</el-radio-button>
      </el-radio-group>
    </el-scrollbar>
    <div
      slot="reference"
      :class="['column-filter-button', showPopover ? 'is-popover' : '', hasFilter ? 'has-filter' : '']"
      @click.stop="onShowPopover"
    >
      <i class="fa fa-filter" />
    </div>
  </el-popover>
  <el-popover
    v-else-if="isNumber"
    ref="popover"
    placement="bottom-start"
    width="240"
    trigger="click"
    popper-class="em-column-filter is-number"
    @show="onShowPopover"
    @hide="onHidePopover"
  >
    <div class="filter-tab">
      <el-input
        ref="nStartInput"
        v-model="numberFilter.start"
        type="number"
        clearable
        placeholder="大于"
        size="mini"
        prefix-icon="el-icon-arrow-right"
        class="filter-search-container"
      />
      <el-input
        ref="nEndInput"
        v-model="numberFilter.end"
        type="number"
        clearable
        placeholder="小于"
        size="mini"
        prefix-icon="el-icon-arrow-left"
        class="filter-search-container"
      />
      <el-input
        ref="nEndInput"
        v-model="numberFilter.equal"
        type="number"
        clearable
        placeholder="等于"
        size="mini"
        class="filter-search-container"
      >
        <span slot="prefix" class="el-input__icon" style="padding-left: 8px;">=</span>
      </el-input>
    </div>
    <div class="button-footer">
      <el-button type="text" size="mini" @click="doReset('number')">重置</el-button>
      <el-button type="primary" size="mini" @click="onConfirmNumber()">确定</el-button>
    </div>
    <div
      slot="reference"
      :class="['column-filter-button', showPopover ? 'is-popover' : '', hasFilter ? 'has-filter' : '']"
      @click.stop="onShowPopover"
    >
      <i class="fa fa-filter" />
    </div>
  </el-popover>
  <el-popover
    v-else
    ref="popover"
    placement="bottom-start"
    width="240"
    trigger="click"
    popper-class="em-column-filter"
    @show="onShowPopover"
    @hide="onHidePopover"
  >
    <div class="filter-tab">
      <el-input
        ref="sInput"
        v-model="search"
        placeholder="请输入内容"
        size="mini"
        clearable
        prefix-icon="el-icon-search"
        class="filter-search-container"
        @clear="doReset('string')"
      />
    </div>
    <div class="button-footer">
      <el-button type="text" size="mini" @click="doReset('string')">重置</el-button>
      <el-button type="primary" size="mini" @click="onConfirmString()">确定</el-button>
    </div>
    <div
      slot="reference"
      :class="['column-filter-button', showPopover ? 'is-popover' : '', hasFilter ? 'has-filter' : '']"
      @click.stop="onShowPopover"
    >
      <i class="fa fa-filter" />
    </div>
  </el-popover>
</template>

<script>
import { nanoid } from "@/utils"
import { getDefaultPage } from "@/utils/Pagination";
import { WorkflowStatus, AuditStatus } from "@/fx/data/Workflow"
import DateUtils from "@/fx/DateUtils";
import FormFieldApi from "@/api/metadata/FormFieldApi";
import DictApi from "@/api/system/DictApi";
import QueryObjectApi from "@/api/object/QueryObjectApi";

const NUMBERS = ['INTEGER', 'DECIMAL', 'NUMBER', 'PRICE', 'CURRENCY', 'PERCENTAGE']

const SELECTS = ['SELECT', 'RADIO', 'CHECKBOX', 'ENUMS', 'DICT']

export default {
  name: "EMColumnFilter",
  props: {
    formCode: {
      type: String,
      required: true
    },
    formConf: {
      type: Object,
      required: true
    },
    column: {
      type: Object,
      required: true
    },
    property: {
      type: String,
      required: true
    },
    filterInstance: {
      type: Object,
      required: true
    },
    page: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      componentId: nanoid(),

      hasFilter: false,
      showPopover: false,

      // 字符型
      search: '',
      // 下拉选择
      dataStore: {
        loading: false,
        data: []
      },
      isIndeterminate: false,
      selectAll: false,
      selection: [],
      // 数字类型
      numberFilter: {
        start: '',
        end: '',
        equal: ''
      },
      // 日期类型
      dateFilterList: [],
      dateFilter: {
        dateType: '',
        startDate: null,
        endDate: null
      },
      startDateOptions: {
        disabledDate: (date) => {
          return date && this.dateFilter.endDate && date > this.dateFilter.endDate && true
        }
      },
      endDateOptions: {
        disabledDate: (date) => {
          return date && this.dateFilter.startDate && date < this.dateFilter.startDate && true
        }
      }
    }
  },
  computed: {
    isDate() {
      return this.column.__field__.type === 'DATETIME'
    },
    isNumber() {
      return NUMBERS.indexOf(this.column.__field__.type) >= 0
    },
    isSelect() {
      const field = this.column.__field__
      let result = SELECTS.indexOf(field.type) >= 0
      if (!result) {
        if (this.isWorkflowStatusColumn(this.column)) {
          return true
        }
        if (this.isAuditStatusColumn(this.column)) {
          return true
        }
        if (field.formCode && field.formCode !== this.formConf.formCode) {
          // 关联字段
          switch (field.formCode) {
            case "ProjectCatalog": // 项目类型
            case "ProjectPhase": // 项目阶段
            case "ContractCatalog": // 合同类型
            case "InvoiceCatalog": // 发票类型
              result = true
              break
            default:
              break
          }
        }
      }
      return result
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const vm = this
      vm.filterInstance[vm.componentId] = vm
      // 日期类型
      if (vm.isDate) {
        let nowGroup
        DateUtils.getRangeOptions().forEach((op, index) => {
          if (index % 3 === 0) {
            nowGroup = {
              group: op.group,
              items: []
            }
            vm.dateFilterList.push(nowGroup)
          }
          nowGroup.items.push(op)
        })
      }
      if (this.isSelect) {
        vm.dataStore.loading = true
        vm.dataStore.data = []
        const field = this.column.__field__
        // 下拉类型
        if (SELECTS.indexOf(field.type) >= 0) {
          // 下拉框
          if (field.isDict) {
            DictApi.listByKey(field.dictKey).then(res => {
              vm.dataStore.loading = false
              vm.dataStore.data = res.data.rows || []
              vm.dataStore.data.forEach(item => { item.value = item.label })
            })
          } else {
            // 下拉字段
            FormFieldApi.getById(field.id, null).then(res => {
              vm.dataStore.loading = false
              if (res.data.success) {
                const field = res.data.model
                if (field.options) {
                  try {
                    vm.dataStore.data = JSON.parse(field.options)
                  } catch (e) {
                    vm.dataStore.data = vm.activeData.__slot__.options || []
                  }
                }
              }
            })
          }
        } else if (vm.isWorkflowStatusColumn(vm.column)) {
          // 流程
          vm.dataStore.loading = false
          vm.dataStore.data = WorkflowStatus
        } else if (vm.isAuditStatusColumn(vm.column)) {
          // 审核
          vm.dataStore.loading = false
          vm.dataStore.data = AuditStatus
        } else {
          // 单据
          switch (field.formCode) {
            case "ProjectCatalog": // 项目类型
            case "ProjectPhase": // 项目阶段
            case "ContractCatalog": // 合同类型
            case "InvoiceCatalog": // 发票类型
            default:
              vm.getColumnOptionRemote(field.formCode, vm.column)
              break
          }
        }
      }
    },
    getColumnOptionRemote(formCode, column) {
      const vm = this
      vm.dataStore.data = []
      const page = getDefaultPage()
      page.formCode = vm.formCode
      page.fieldKey = column.dataKey
      // 默认不分页
      page.pagination = false
      QueryObjectApi.queryByFieldValueList(page).then(res => {
        vm.dataStore.data = res.data.rows || []
        vm.dataStore.loading = false
      })
    },
    onChangeSelectAll() {
      this.isIndeterminate = false
      if (this.selectAll) {
        this.selection = this.dataStore.data ? [...this.dataStore.data] : []
      } else {
        this.selection = []
      }
    },
    onChangeSelectItem() {
      this.selectAll = this.dataStore.data.length === this.selection.length
      this.isIndeterminate = this.selection.length > 0 && this.selection.length < this.dataStore.data.length
    },
    onConfirmSelect() {
      const vm = this
      const data = {
        event: 'column-filter',
        field: vm.column.dataKey,
        op: 'in',
        value: vm.selection.map(item => item.value)
      }
      vm.hasFilter = vm.selectAll || vm.selection.length > 0
      vm.doConfirmFilter(data)
    },
    onResetSelect() {
      const vm = this
      vm.isIndeterminate = false
      vm.selectAll = false
      vm.selection = []
      vm.doCancelFilter()
    },

    // 日期类型过滤
    onConfirmDateType(val) {
      const vm = this
      vm.dateFilter.dateType = val
      if (vm.dateFilter.dateType !== 'custom') {
        // 执行查询
        if (vm.dateFilter.dateType === 'all') {
          // clear change
          vm.hasFilter = false
          vm.doCancelFilter()
        } else {
          vm.hasFilter = true
          const data = {
            event: 'column-filter',
            field: vm.column.dataKey,
            op: 'between',
            value: vm.dateFilter.dateType.value.map(value => window.moment(value).format("YYYY-MM-DD HH:mm:ss"))
          }
          vm.doConfirmFilter(data)
        }
      }
    },
    onConfirmCustomDate() {
      const vm = this
      vm.dateFilter.dateType = 'custom'
      vm.hasFilter = (vm.dateFilter.startDate || vm.dateFilter.endDate) && true
      // 执行查询
      const startDate = vm.dateFilter.startDate ? window.moment(vm.dateFilter.startDate).format("YYYY-MM-DD HH:mm:ss") : "2001-01-01 00:00:00"
      const endDate = vm.dateFilter.endDate ? window.moment(vm.dateFilter.endDate).format("YYYY-MM-DD") + " 23:59:59" : "2049-12-31 23:59:59"
      const data = {
        event: 'column-filter',
        field: vm.column.dataKey,
        op: 'between',
        value: [startDate, endDate]
      }
      vm.doConfirmFilter(data)
    },
    // 数字型
    onConfirmNumber() {
      const vm = this
      const data = []
      vm.hasFilter = (vm.numberFilter.start || vm.numberFilter.end || vm.numberFilter.equal) && true
      if (vm.numberFilter.start) {
        data.push({
          event: 'column-filter',
          field: vm.column.dataKey,
          op: 'gt',
          value: [vm.numberFilter.start]
        })
      }
      if (vm.numberFilter.end) {
        data.push({
          event: 'column-filter',
          field: vm.column.dataKey,
          op: 'lt',
          value: [vm.numberFilter.end]
        })
      }
      if (vm.numberFilter.equal) {
        data.push({
          event: 'column-filter',
          field: vm.column.dataKey,
          op: 'eq',
          value: [vm.numberFilter.equal]
        })
      }
      vm.doConfirmFilter(data)
    },
    // 字符串
    onConfirmString() {
      const vm = this
      const data = {
        event: 'column-filter',
        field: vm.column.dataKey,
        op: '',
        value: []
      }
      vm.hasFilter = vm.search && true
      data.op = 'like'
      data.value = [vm.search || '']
      vm.doConfirmFilter(data)
    },
    doReset(type) {
      const vm = this
      vm.hasFilter = false
      switch (type) {
        case 'number':
          vm.numberFilter.start = null
          vm.numberFilter.end = null
          vm.numberFilter.equal = null
          vm.doCancelFilter()
          break
        case 'string':
          vm.search = ''
          vm.doCancelFilter()
          break
        default:
          break
      }
    },
    doConfirmFilter(data) {
      const vm = this
      data = Array.isArray(data) ? data : [data]
      // 移除现有条件，添加新条件
      vm.page.searchInfo.colFilters = vm.page.searchInfo.colFilters || []
      vm.page.searchInfo.colFilters = vm.page.searchInfo.colFilters.filter(item => item.field !== vm.column.dataKey && item.event === 'column-filter')
      vm.page.searchInfo.colFilters.push(...data)
      vm.$emit('filter', this.column, data)
      this.doClose()
    },
    doCancelFilter() {
      const vm = this
      vm.hasFilter = false
      // 移除现有条件
      vm.page.searchInfo.colFilters = vm.page.searchInfo.colFilters || []
      vm.page.searchInfo.colFilters = vm.page.searchInfo.colFilters.filter(item => item.field !== vm.column.dataKey)
      this.$emit('filter', this.column, [])
      this.doClose()
    },
    onShowPopover() {
      const vm = this
      vm.showPopover = true
      vm.$refs.sInput && vm.$refs.sInput.focus()
      Object.values(vm.filterInstance).forEach(comp => {
        if (comp.componentId !== vm.componentId) {
          comp && comp.doClose && comp.doClose()
        }
      })
    },
    onHidePopover() {
      this.showPopover = false
    },
    doCancel() {
      this.doClose()
    },
    doClose() {
      this.$refs.datepicker && this.$refs.datepicker.doClose()
      this.$refs.popover && this.$refs.popover.doClose()
    },
    isWorkflowStatusColumn(column) {
      return column.__field__.type === 'WORKFLOW' || column.__field__.__path_name__ === 'workflow.status' || column.__field__.__path_name__ === 'workflow_id.status'
    },
    isAuditStatusColumn(column) {
      return column.dataKey && column.dataKey.endsWith('auditorId')
    }
  }
}
</script>

<style lang="scss">
  .em-column-filter {
    padding: 16px;

    &.is-date {
      padding: 0;
      margin: 5px 0;

      .date-group {
        margin: 10px;
        width: 220px;
        display: flex;
        line-height: 1;
        vertical-align: middle;

        .el-radio-button {
          flex: 1;

          .el-radio-button__inner {
            width: 100%;

            &:hover {
              color: #FFFFFF;
              background-color: #1890ff;
              border-color: #1890ff;
              box-shadow: -1px 0 0 0 #1890ff;
            }
          }
        }
      }

      .custom-date-wrap {
        margin: 10px;
        width: 220px;
        display: flex;
        flex-direction: column;
        line-height: 1;
        vertical-align: middle;

        .date-picker {
          width: 100%;
          line-height: 1;
          white-space: nowrap;
          vertical-align: middle;
          background: #FFFFFF;
          border: 1px solid #DCDFE6;
          border-radius: 4px;
          font-weight: 400;
          display: flex;
          align-items: center;
          cursor: pointer;

          &:hover,
          &.is-active {
            color: #FFFFFF;
            background-color: #1890ff;
            border-color: #1890ff;
            box-shadow: -1px 0 0 0 #1890ff;
          }

          .picker__inner {
            line-height: 1;
            padding: 9px 15px;
            font-size: 12px;
            flex: 1;
          }

          .arrow {
            width: 20px;
            font-size: 16px;
            line-height: 1;
          }
        }
      }
    }

    &.is-select {
      padding: 0;

      .filter-tab {
        padding: 10px;
      }

      .select-filter-line {
        width: 100%;
        position: relative;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        padding-left: 15px;

        &:after {
          background-color: rgba(0, 0, 0, .04);
          bottom: 0;
          content: "";
          height: 1px;
          left: 10px;
          position: absolute;
          right: 16px;
        }

        .value-filter-item {
          padding-bottom: 10px;
          padding-top: 10px;
        }
      }
    }

    .filter-tab {
      display: flex;
      flex-flow: column nowrap;
      overflow: hidden;
      width: 100%;

      .filter-search-container {
        align-items: center;
        border-radius: 2px;
        box-sizing: border-box;
        margin-bottom: 8px;
      }

      .filter-section-container {
        overflow: hidden;
        padding-right: 0;
        flex: 1 1;
        width: 100%;
      }

      .filter-section-padding {
        padding-left: 5px;
      }

      .value-filter-item-list {
        position: relative;
        width: 100%;
        will-change: transform;
        direction: ltr;
        display: flex;
        flex-flow: column nowrap;
        overflow: auto;
      }

      .value-filter-item {
        line-height: 20px;
        padding: 6px 16px 6px 0;
        display: flex;
        align-items: center;
        justify-content: flex-start;
      }
    }

    &.el-popper[x-placement^=bottom] {
      margin-top: 2px;

      .popper__arrow {
        /*display: none;*/
      }

      .button-footer {
        margin-top: 10px;
        display: flex;
        align-items: flex-start;
        justify-content: flex-end;

        .el-button {
          flex: 1;
        }
      }
    }
  }

  .custom-date-picker {
    .picker-form-wrap {
      display: flex;
      flex-direction: column;
      padding: 0 5px 5px 5px;

      label {
        padding: 8px 0 4px 0;
      }
    }
  }

  .el-table {
    .el-table__header {
      .el-table__cell {
        background: #F7F7F7;

        .column-filter-button {
          display: none;
          position: absolute;
          height: 100%;
          top: 0;
          right: 4px;
          padding: 0 8px;
          opacity: 1;
          z-index: 1;
          background: #F7F7F7;
          border-left: #e9e9e9 1px solid;

          &.has-filter {
            display: block;
            color: #1890ff;
          }

          &.is-popover {
            display: block;
          }
        }

        &:hover {
          .column-filter-button {
            display: block;
          }
        }
      }
    }
  }
</style>
