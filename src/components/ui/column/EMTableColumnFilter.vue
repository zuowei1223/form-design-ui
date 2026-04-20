<template>
  <el-popover
    ref="popover"
    placement="bottom"
    width="340"
    trigger="click"
    popper-class="em-table-column-filter"
    @show="onShowPopover"
    @hide="onHidePopover"
  >
    <div class="filter-tab">
      <el-input
        ref="sInput"
        v-model="value"
        placeholder="请输入内容"
        clearable
        size="mini"
        prefix-icon="el-icon-search"
        class="filter-search-container"
      />
      <div class="filter-section-container filter-panel-result-list">
        <div class="filter-section-padding">
          <div class="select-filter-line">
            <el-checkbox
              v-model="selectAll"
              :label="true"
              class="value-filter-item"
              style="width: 100%;"
              @change="onChangeSelectAll"
            >全部 ({{ tableData.length }})
            </el-checkbox>
          </div>
          <div class="value-filter-item-list">
            <el-checkbox-group v-if="dataList.length > 0" v-model="selection">
              <el-checkbox
                v-for="(item, index) in dataList"
                :key="index"
                :label="item"
                class="value-filter-item"
                @change="onChangeSelectItem"
              >
                {{ transferValue(item) }}
              </el-checkbox>
            </el-checkbox-group>
          </div>
        </div>
      </div>
    </div>
    <div class="button-footer">
      <el-button type="text" size="mini" @click="doReset">重置</el-button>
      <el-button type="default" size="mini" @click="doCancel">取消</el-button>
      <el-button type="primary" size="mini" :disabled="!selectAll && selection.length === 0" @click="onConfirm">确定</el-button>
    </div>
    <div slot="reference" :class="['em-table-column-filter', showPopover ? 'is-popover' : '', hasFilter ? 'has-filter' : '']" @click.stop="onShowPopover">
      <i class="fa fa-filter" />
    </div>
  </el-popover>
</template>

<script>
import { nanoid } from "@/utils"
import { WorkflowStatus } from "@/fx/data/Workflow";

export default {
  name: "EMTableColumnFilter",
  props: {
    column: {
      type: Object,
      required: true
    },
    tableData: {
      type: Array,
      required: true
    },
    checkList: {
      type: Array,
      required: true
    },
    property: {
      type: String,
      required: true
    },
    filterInstance: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      componentId: nanoid(),

      hasFilter: false,
      showPopover: false,

      value: null,
      selectAll: true,
      selection: []
    }
  },
  computed: {
    dataList() {
      const value = (this.value || '').trim().toUpperCase()
      const allList = this.checkList || []
      if (value) {
        return allList.filter(x => {
          return x && ('' + x.valueKey).toUpperCase().indexOf(value) > -1
        })
      }
      return allList
    }
  },
  mounted() {
    this.filterInstance[this.componentId] = this
    this.selection = this.checkList ? [...this.checkList] : []
  },
  methods: {
    transferValue(item) {
      const that = this
      const field = that.column.__field__
      let rawValue = item.valueKey === 'null' || item.valueKey === 'undefined' ? '空白' : item.valueKey
      if (!field) {
        return rawValue === 'null' || rawValue === 'undefined' ? '空白' : rawValue
      }
      if (field.isWorkflowStatusColumn) {
        // 审批字段
        const status = WorkflowStatus.find(e => e.value === rawValue)
        rawValue = status && status.label || '草稿'
      } else {
        switch (field.type) {
          case "SELECT":
          case "RADIO":
          case "CHECKBOX":
          case "BOOLEAN":
            if (!field.isDict) {
              // 转label
              let options = []
              try {
                options = JSON.parse(field.options)
              } catch (e) {
                options = []
                if (field.type === 'BOOLEAN') {
                  options = [{ value: true, label: '是' }, { value: false, label: '否' }]
                }
              }
              const op = options.find(op => op.value === rawValue)
              rawValue = op ? op.label : '空白'
            }
            break
          default:
            rawValue = rawValue || '空白'
            break
        }
      }
      return `${rawValue} (${item.count || 0})`
    },
    onChangeSelectAll() {
      if (this.selectAll) {
        this.selection = this.checkList ? [...this.checkList] : []
      } else {
        this.selection = []
      }
    },
    onChangeSelectItem() {
      this.selectAll = this.dataList.length <= this.selection.length
    },
    onShowPopover() {
      const that = this
      that.showPopover = true
      that.$nextTick(() => {
        that.$refs.sInput.focus()
        if (that.selectAll) {
          that.selection = that.checkList ? [...that.checkList] : []
        }
        Object.values(that.filterInstance).forEach(comp => {
          if (comp.componentId !== that.componentId) {
            comp && comp.doClose && comp.doClose()
          }
        })
      })
    },
    onHidePopover() {
      this.showPopover = false
    },
    onConfirm() {
      this.hasFilter = !this.selectAll || (this.selectAll && this.value)
      if (this.selectAll) {
        this.selection = []
        this.selection = [...this.dataList]
      }
      this.$emit('change', this.column, this.selectAll, this.selection)
      this.doClose()
    },
    doCancel() {
      this.doClose()
    },
    doReset(disableEvent) {
      this.value = ''
      this.hasFilter = false
      this.selectAll = true
      this.selection = this.checkList ? [...this.checkList] : []
      if (disableEvent !== true) {
        this.$emit('change', this.column, this.selectAll, this.selection)
      }
      this.doClose()
    },
    doClose() {
      this.$refs.popover && this.$refs.popover.doClose()
    }
  }
}
</script>

<style lang="scss">
  .em-table-column-filter {
    width: 340px;
    padding: 24px;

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
        border: 1px solid #e0e0e0;
        border-radius: 4px;
        box-sizing: border-box;
        flex: 1 1;
        width: 100%;
      }

      .filter-section-padding {
        padding-left: 12px;
      }

      .select-filter-line {
        width: 100%;
        position: relative;
        display: flex;
        align-items: center;
        justify-content: flex-start;

        &:after {
          background-color: rgba(0, 0, 0, .04);
          bottom: 0;
          content: "";
          height: 1px;
          left: 0;
          position: absolute;
          right: 16px;
        }

        .value-filter-item {
          padding-bottom: 10px;
          padding-top: 10px;
        }
      }

      .value-filter-item-list {
        position: relative;
        height: 20vh;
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
      margin-top: 0;

      .popper__arrow {
        display: none;
      }

      .button-footer {
        margin-top: 24px;
        display: flex;
        align-items: flex-start;
        justify-content: flex-end;

        .el-button {
          flex: 1;
        }
      }
    }
  }

  .el-table {
    .el-table__header {
      .el-table__cell {
        background: #F7F7F7;

        .em-table-column-filter {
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
          .em-table-column-filter {
            display: block;
          }
        }
      }
    }
  }
</style>
