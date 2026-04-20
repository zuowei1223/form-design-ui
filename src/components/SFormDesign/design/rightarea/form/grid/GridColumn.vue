<template>
  <div class="lc-field lc-accordion-field" v-bind="$attrs" v-on="$listeners" @click="toggleClass($event, 'lc-field-is-collapsed')">
    <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
      数据列（属性：columns)
    </div>
    <div v-if="isLoaded" class="lc-field-body">
      <div class="lc-setter-mixed">
        <div class="vs-list">
          <ul class="vs-list-title" style="padding-left: 21px; padding-right: 45px;">
            <li class="vs-title-li" style="width: 50%;">标题</li>
            <li class="vs-title-li" style="width: 50%;">数据字段</li>
          </ul>
          <draggable class="ve-sortable vs-list-box" group="SGridColumnsGroup" :animation="340" :list="activeData.__config__.children">
            <div v-for="column in activeData.__config__.children" :key="column.__config__.componentId" class="ve-sortable-card">
              <el-popover
                v-model="popupList[column.__config__.componentId]"
                placement="left-start"
                width="400"
                trigger="click"
                popper-class="ve-popup ve-align-left ve-visible-normal ve-column-popover"
              >
                <div class="engine-drawer-title">{{ column.title }}</div>
                <GridColumnDetail
                  :form-conf="formConf"
                  :entity="entity"
                  :active-data="activeData"
                  :drawing-list="drawingList"
                  :form="form"
                  :column="column"
                  :field-list="fieldList"
                  :link-form-list="linkFormList"
                  :link-field-list="linkFieldList"
                />
                <div slot="reference" class="vs-listitem" @click.stop>
                  <div draggable="true" class="ve-icon-button ve-icon-button-default vs-listitem-handler">
                    <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                  </div>
                  <div class="vs-listitem-body" style="margin-right: 60px;">
                    <ul class="vs-list-title">
                      <li class="vs-text-control" style="width: 50%;">
                        <div class="engine-field-body">
                          <el-input v-model="column.title" size="mini" placeholder="请输入" @click.native.stop />
                        </div>
                        <div class="engine-field-foot" />
                      </li>
                      <li class="vs-text-control" style="width: 50%;">
                        <div class="engine-field-body">
                          <el-input v-model="column.dataKey" size="mini" :readonly="true" @click.native.stop />
                        </div>
                        <div class="engine-field-foot" />
                      </li>
                    </ul>
                  </div>
                  <div class="vs-listitem-actions" style="display: flex; width: 55px;">
                    <div class="ve-icon-button ve-icon-button-default vs-action-edit" title="编辑" style="flex: 1;" @click="closePopup(column)">
                      <svg-icon class-name="ve-svgicon" icon-class="vs-action-edit" />
                    </div>
                    <div class="ve-icon-button ve-icon-button-default vs-action-remove" title="删除" @click="removeColumn($event, column)">
                      <svg-icon class-name="ve-svgicon" icon-class="vs-action-delete" />
                    </div>
                  </div>
                </div>
              </el-popover>
            </div>
          </draggable>
        </div>
        <div style="right: 16px; top: 6px; transform: none; position: absolute;">
          <el-button size="mini" type="text" @click="handleColumnCommand">设置列表字段</el-button>
        </div>
        <template v-if="formConf.isReport">
          <EMReportFieldModal
            v-if="fieldVisible===true"
            :visible.sync="fieldVisible"
            :entity="entity"
            :form-list="linkFormList"
            :all-field-list="entity.allFieldList"
            @select="handleSelectReportField"
          />
        </template>
        <template v-else>
          <EmFormField
            v-if="fieldVisible===true"
            :visible.sync="fieldVisible"
            :multiple="true"
            :is-leaf="false"
            :is-report="formConf.isReport"
            :form-code="activeData.__associate_form__.form.code"
            :columns="activeData.__config__.children"
            @change="handleChangeField"
          />
        </template>
      </div>
    </div>
  </div>
</template>

<script>
import draggable from "vuedraggable";
import { toggleClass } from "@/utils";
import { createGridColumn } from "@/components/SFormDesign/config/form/Grid";
import GridColumnDetail from "./GridColumnDetail";
import EmFormField from "@/views/components/EmFormField";
import { FormFieldApi } from "@/api/metadata/FormFieldApi";
import FormDefinitionApi from "@/api/metadata/FormDefinitionApi";

export default {
  name: 'GridColumn',
  components: {
    draggable,
    GridColumnDetail,
    EmFormField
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
      fieldVisible: false,
      fieldList: [],
      linkFormList: [],
      linkFieldList: []
    }
  },
  mounted() {
    const that = this
    const columns = that.entity.allFieldList || []
    // 取得linkForm linkField数据
    that.linkFormList = []
    that.linkFieldList = []
    FormDefinitionApi.queryList({}, { enabled: true }).then(res => {
      this.linkFormList = res.data.rows || []
      columns.forEach(x => {
        that.linkFieldList.push(x)
      })
      that.isLoaded = true
    })
  },
  methods: {
    handleChangeField(selection) {
      // 将选择的字段加到Grid Column
      const vm = this
      const conf = vm.activeData.__config__
      selection.forEach((field) => {
        const index = conf.children.findIndex((item) => item.__field__ && item.__field__.__path_name__ === field.__path_name__)
        if (index === -1) {
          const column = createGridColumn(vm.formConf, vm.activeData, field)
          conf.children.push(column)
          if (vm.isGanttTag()) {
            if (field.type === 'WBSCODE') {
              column.ganttColumnType = 'wbs'
            } else if (field.name === 'name') {
              column.ganttColumnType = 'name'
            }
          }
        }
      })
    },
    handleSelectReportField(selected) {
      // 将选择的字段加到Grid Column
      const conf = this.activeData.__config__
      selected.forEach((field) => {
        const index = conf.children.findIndex((item) => item.__field__ && item.__field__.__path_name__ === field.__path_name__)
        if (index === -1) {
          const column = createGridColumn(this.formConf, this.activeData, field)
          conf.children.push(column)
        }
      })
    },
    handleColumnCommand() {
      this.fieldVisible = true
    },
    removeColumn($event, column) {
      $event.stopPropagation();
      const conf = this.activeData.__config__
      const index = conf.children.findIndex(item => item.__config__.componentId === column.__config__.componentId)
      if (index > -1) {
        conf.children.splice(index, 1)
      }
    },
    closePopup(column) {
      this.getFieldList(column)
      this.activeData.__config__.children.forEach(e => {
        if (e.__config__.componentId !== column.__config__.componentId) {
          this.popupList[e.__config__.componentId] = false
        }
      })
    },
    getFieldList(column) {
      // 查找关联表的字段
      const formId = column.canEdit && column.__field__.associatedForm && column.__field__.associatedForm.id
      if (formId) {
        new FormFieldApi(null).getFieldTree(formId, 3).then(res => {
          this.fieldList = this.getTreeList(res.data.children || [])
        })
      }
    },
    getTreeList(list, parent) {
      list.forEach(item => {
        const path_name = parent ? `${parent.__path_name__}.${item.column_name}` : item.column_name
        const path_label = parent ? `${parent.__path_label__}->${item.label}` : item.label
        Object.assign(item, {
          __path_name__: path_name,
          __path_label__: path_label
        })
        if (item.children && item.children.length > 0) {
          this.getTreeList(item.children, item)
        }
      })
      return list
    },
    isGanttTag() {
      return this.activeData.__config__.tagKey === 'gantt'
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
