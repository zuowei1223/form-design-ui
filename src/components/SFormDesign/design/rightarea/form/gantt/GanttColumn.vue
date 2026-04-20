<template>
  <div class="lc-field lc-accordion-field" v-bind="$attrs" v-on="$listeners" @click="toggleClass($event, 'lc-field-is-collapsed')">
    <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
      数据列（属性：columns)
      <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
    </div>
    <div v-if="isLoaded" class="lc-field-body">
      <div class="lc-setter-mixed">
        <div class="vs-list">
          <ul class="vs-list-title" style="padding-left: 21px; padding-right: 45px;">
            <li class="vs-title-li" style="width: 50%;">标题</li>
            <li class="vs-title-li" style="width: 50%;">数据字段</li>
          </ul>
          <draggable class="ve-sortable vs-list-box" group="SGridColumnsGroup" :animation="340" :list="activeData.__config__.columns">
            <div v-for="(column, index) in activeData.__config__.columns" :key="column.componentId" class="ve-sortable-card">
              <el-popover
                placement="left-start"
                width="320"
                trigger="click"
                popper-class="ve-popup ve-align-left ve-visible-normal ve-column-popover"
              >
                <div class="engine-drawer-title">{{ column.title }}</div>
                <GanttColumnDetail
                  :form-conf="formConf"
                  :entity="entity"
                  :active-data="activeData"
                  :drawing-list="drawingList"
                  :form="form"
                  :column="column"
                  :field-list="fieldList"
                />
                <div slot="reference" class="vs-listitem">
                  <div draggable="true" class="ve-icon-button ve-icon-button-default vs-listitem-handler" @click.stop>
                    <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                  </div>
                  <div class="vs-listitem-body" style="width: calc(100% - 30px);" @click.stop>
                    <ul class="vs-list-title">
                      <li class="vs-text-control" style="width: 100%;">
                        <div class="engine-field-body">
                          <el-checkbox v-model="column.isShow" size="mini" :label="true">显示</el-checkbox>
                          <el-checkbox v-if="activeData.editable && column.editable !== undefined" v-model="column.editable" size="mini" :label="true">编辑</el-checkbox>
                        </div>
                        <div class="engine-field-foot" />
                      </li>
                      <li class="vs-text-control" style="width: 50%;">
                        <div class="engine-field-body">
                          <el-input v-model="column.text" size="mini" placeholder="请输入" />
                        </div>
                        <div class="engine-field-foot" />
                      </li>
                      <li class="vs-text-control" style="width: 50%;">
                        <div class="engine-field-body">
                          <el-input :value="column.field" size="mini" placeholder="无" readonly />
                        </div>
                        <div class="engine-field-foot" />
                      </li>
                    </ul>
                  </div>
                  <div class="vs-listitem-actions">
                    <div class="ve-icon-button ve-icon-button-default vs-action-edit" title="编辑">
                      <svg-icon class-name="ve-svgicon" icon-class="vs-action-edit" />
                    </div>
                    <div class="ve-icon-button ve-icon-button-default vs-action-edit" title="删除" style="padding: 0 4px;" @click.stop="onDeleteItem(column, index)">
                      <svg-icon class-name="ve-svgicon" icon-class="vs-action-delete" />
                    </div>
                  </div>
                </div>
              </el-popover>
            </div>
          </draggable>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import draggable from "vuedraggable";
import { deepClone, toggleClass } from "@/utils";
import { GanttColumnList } from "./Columns";
import GanttColumnDetail from "./GanttColumnDetail";

export default {
  components: {
    draggable,
    GanttColumnDetail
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
    },
    form: {
      required: true,
      type: Object
    }
  },
  data() {
    return {
      isLoaded: false,
      popupList: {},

      fieldList: []
    }
  },
  mounted() {
    // const that = this
    this.onLoadPage()
  },
  methods: {
    onLoadPage() {
      const vm = this
      const columns = vm.activeData.__config__.columns || []
      GanttColumnList.map((gColumn, index) => {
        const columnDef = columns.find(column => {
          if (column.key !== undefined) {
            return column.key === gColumn.key
          } else {
            const key1 = column.type + (column.field || '')
            const key2 = gColumn.type + (gColumn.field || '')
            return key1 === key2
          }
        })
        if (!columnDef) {
          const column = deepClone(gColumn)
          column.componentId = 'gc-' + column.field + '-' + index
          columns.push(column)
        }
      })
      vm.$set(vm.activeData.__config__, 'columns', columns)
      vm.isLoaded = true
    },
    onDeleteItem(item, index) {
      this.activeData.__config__.columns.splice(index, 1)
    },
    closePopup(column) {
      this.popupList[column.componentId] = false
    },
    disableClick($event) {
      $event.stopPropagation();
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>

<style lang="scss">
  .ve-column-popover {
    height: calc(100% - 48px);
    top: 48px;

    .engine-drawer-title {
      font-size: 12px;
      height: 36px;
      line-height: 36px;
      padding: 0 6px;
      box-sizing: border-box;
    }

    .engine-drawer-content-scroll {
      height: calc(100% - 36px);
    }

    .grid-column-detail-content {
      .engine-field-head {
        width: 55px;
      }

      .engine-field-body {
        margin: 0 5px;
      }
    }
  }

  .input-with-select {
    .el-input-group__prepend {
      background-color: #fff;
    }

    .el-select .el-input {
      width: 50px;
    }
  }
</style>
