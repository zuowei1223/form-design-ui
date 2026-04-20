<template>
  <div v-bind="$attrs" class="lc-field lc-accordion-field" v-on="$listeners">
    <div class="lc-field-head">
      显示详情（属性：descriptions）
      <div v-if="activeData.showDescription" style="right: 16px; top: 6px; transform: none; position: absolute;">
        <el-button size="mini" type="text" @click="handleColumnCommand">设置详情字段</el-button>
      </div>
    </div>
    <div class="lc-field-body">
      <div id="@design-mobile-showDescriptions" class="lc-field lc-inline-field">
        <div class="lc-field-head">显示详情</div>
        <div class="lc-field-body">
          <el-switch v-model="activeData.showDescription" />
        </div>
      </div>
      <template v-if="activeData.showDescription">
        <div id="@design-mobileGrid-titleStyle" class="lc-field lc-inline-field">
          <div class="lc-field-head">详情显示类型</div>
          <div class="lc-field-body">
            <el-radio-group v-model="activeData.descriptionStyle" class="ve-choice-control ve-compact">
              <el-radio-button label="text" class="ve-option">文本</el-radio-button>
              <el-radio-button label="tag" class="ve-option">标签</el-radio-button>
            </el-radio-group>
          </div>
        </div>
        <template v-if="activeData.descriptionStyle==='text'">
          <div id="@design-mobileGrid-titleSplit" class="lc-field lc-inline-field">
            <div class="lc-field-head">分隔符</div>
            <div class="lc-field-body">
              <el-select v-model="activeData.descriptionSplit" placeholder="请选择" size="mini" style="width: 100%;">
                <el-option label="无" value="" />
                <el-option label="空格" value=" " />
                <el-option label="/ 斜杆" value="/" />
                <el-option label="自定义" value="custom" />
              </el-select>
            </div>
          </div>
          <div v-if="activeData.descriptionSplit==='custom'" id="@design-mobileGrid-titleSplitText" class="lc-field lc-inline-field">
            <div class="lc-field-head">分隔符</div>
            <div class="lc-field-body">
              <el-input v-model="activeData.descriptionSplitText" placeholder="请输入分割符" size="mini" />
            </div>
          </div>
        </template>
        <div class="lc-setter-mixed">
          <div class="vs-list">
            <draggable class="ve-sortable vs-list-box" group="SGridColumnsGroup" :animation="340" :list="activeData.__config__.children">
              <div v-for="column in activeData.__config__.children" v-if="column.isGridDescription" :key="column.__config__.componentId" class="ve-sortable-card">
                <el-popover
                  v-model="popupList[column.__config__.componentId]"
                  placement="left-start"
                  width="320"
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
                    :is-mobile="true"
                  />
                  <div slot="reference" class="vs-listitem" @click="disableClick($event)">
                    <div draggable="true" class="ve-icon-button ve-icon-button-default vs-listitem-handler" @click="disableClick($event)">
                      <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                    </div>
                    <div class="vs-listitem-body" style="margin-right: 45px;">
                      <ul class="vs-list-title">
                        <li class="vs-text-control" style="width: 50%;">
                          <div class="engine-field-body">
                            <div class="ve-text-control">
                              <input
                                v-model="column.title"
                                class="ve-input"
                                placeholder="请输入"
                                type="text"
                                :readonly="true"
                                @click="disableClick($event)"
                              >
                            </div>
                          </div>
                          <div class="engine-field-foot" />
                        </li>
                        <li class="vs-text-control" style="width: 50%;">
                          <div class="engine-field-body">
                            <div class="ve-text-control">
                              <input v-model="column.dataKey" class="ve-input" type="text" :readonly="true" @click="disableClick($event)">
                            </div>
                          </div>
                          <div class="engine-field-foot" />
                        </li>
                      </ul>
                    </div>
                    <div class="vs-listitem-actions">
                      <div class="ve-icon-button ve-icon-button-default vs-action-edit" title="编辑" @click="closePopup(column)">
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
          <EmFormField
            v-if="fieldVisible===true"
            :visible.sync="fieldVisible"
            :multiple="true"
            :is-leaf="false"
            :is-report="formConf.isReport"
            :form-code="activeData.__associate_form__.form.code"
            :columns="[]"
            @change="handleChangeField"
          />
        </div>
      </template>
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

export default {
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
      popupList: {},
      fieldVisible: false,
      fieldList: []
    }
  },
  mounted() {
  },
  methods: {
    handleChangeField(selected) {
      // 将选择的字段加到Grid Column
      const conf = this.activeData.__config__
      selected.forEach((field) => {
        const index = conf.children.findIndex((item) => item.__field__ && item.__field__.__path_name__ === field.__path_name__)
        if (index === -1) {
          const column = createGridColumn(this.formConf, this.activeData, field)
          column.isGridDescription = true
          conf.children.push(column)
        }
      })
    },
    handleSelectReportField(selected) {
      // 将选择的字段加到Grid Column
      const conf = this.activeData.__config__
      selected.forEach((field) => {
        const index = conf.children.findIndex((item) => item.__field__ && item.__field__.__path_name__ === field.__path_name__)
        if (index === -1) {
          conf.children.push(createGridColumn(this.formConf, this.activeData, field))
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
    disableClick($event) {
      $event.stopPropagation();
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
<style lang="less">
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
