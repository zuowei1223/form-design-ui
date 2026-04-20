<template>
  <el-dialog
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    :show-close="false"
    :fullscreen="true"
    width="100%"
    height="100%"
    top="0"
    :custom-class="'engine-emcore-dialog custom-button-modal'"
    v-bind="$attrs"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="dialog-header">
      <div class="header-title">设置自定义按钮</div>
      <div class="header-button-group">
        <el-button type="primary" :loading="loading" @click="onSave()">保存</el-button>
        <el-button type="default" :disabled="loading" @click="onClose()">取消</el-button>
      </div>
    </div>
    <div class="fm-body-wrapper">
      <div v-if="isLoaded" class="fx-body-inner" style="padding: 20px 40px; background: #fff;">
        <el-form
          ref="elForm"
          :model="button"
          :rules="rules"
          size="mini"
          label-width="120px"
          label-position="left"
        >
          <template>
            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="编码" prop="code" :rules="[{ required: true, message: '编码必填', trigger: 'blur' }]">
                  <el-input v-model="button.code" :disabled="!button.isCustom" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="标题" prop="name" :rules="[{ required: true, message: '显示名称', trigger: 'blur' }]">
                  <el-input v-model="button.name" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item v-if="button.isOcr" label="OCR接口类型" prop="ocrType" :rules="[{ required: true, message: 'OCR接口类型', trigger: 'blur' }]">
                  <el-select v-model="button.ocrType" size="mini" filterable style="width: 100%;">
                    <el-option v-for="op in OCRTypeList" :key="op.value" :value="op.value" :label="op.label" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="移动端隐藏" prop="hideOnMobile">
                  <el-switch v-model="button.hideOnMobile" size="mini" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="提交锁定按钮" prop="hasLoading">
                  <el-switch v-model="button.hasLoading" size="mini" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="图标" prop="icon">
                  <el-button type="default" size="mini" plain style="padding: 5px 20px; border: none;" @click="() => {this.iconVisible = true}">
                    <i :class="button.icon || 'el-icon-folder'" style="font-size: 24px;" />
                  </el-button>
                  <IconPicker v-if="iconVisible" :icon="button.icon" :visible.sync="iconVisible" icon-type="el-icon" @change="(icon) => {this.button.icon = icon}" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="说明" prop="comments">
                  <el-input v-model="button.comments" type="textarea" resize="none" />
                </el-form-item>
              </el-col>
            </el-row>
          </template>
          <template v-if="isDetailGrid">
            <div style="padding: 10px 0 5px 0; margin-bottom: 5px; border-bottom: #e7e7e7 1px dashed;" />
            <el-form-item label="对话框取值" prop="pickDialog">
              <el-switch v-model="button.pickDialog" @change="onChangePickDialog" />
            </el-form-item>
            <el-form-item v-if="button.pickDialog" label="绑定对话框" prop="dialogId">
              <el-select v-model="button.pickDialogProps.dialogId" clearable @change="changeBindDialog">
                <el-option
                  v-for="item in dialogList"
                  :key="item.__config__.componentId"
                  :value="item.__config__.componentId"
                  :label="item.__config__.label"
                />
              </el-select>
              <span style="padding: 0 10px;">=></span>
              <el-input
                :value="activeData.__associate_form__ && activeData.__associate_form__.form.name"
                size="mini"
                disabled
                style="width: 200px;"
              />
            </el-form-item>
            <el-card v-if="button.pickDialog && button.pickDialogProps.dialogId">
              <div slot="header" style="display: flex; align-items: center; justify-content: space-between;">
                <!--<el-button v-if="button.bindDialog" size="mini" type="text" style="padding-left: 0" @click="showDetail"></el-button>-->
                <span>设置取值详细规则</span>
                <el-button type="text" size="mini" @click="handleAddField">添加字段</el-button>
              </div>
              <div v-if="button.pickDialogProps && button.pickDialogProps.items">
                <el-table
                  ref="MainTable"
                  :data="button.pickDialogProps.items"
                  size="mini"
                  class="nowrap"
                  border
                  :span-method="mergeCellSpan"
                >
                  <el-table-column type="index" width="45" label="No" align="center" header-align="center" />
                  <el-table-column :label="'赋值对象: ' + button.pickDialogProps.targetFormName + '(' + button.pickDialogProps.targetFormCode + ')'">
                    <el-table-column prop="dataKey" label="字段target名称" align="left" header-align="center">
                      <template slot-scope="scope">{{ getGridColumnByKey(scope, 'dataKey') }}</template>
                    </el-table-column>
                    <el-table-column prop="labelKey" label="中文名称" align="left" header-align="center">
                      <template slot-scope="scope">{{ getGridColumnByKey(scope, 'labelKey') }}</template>
                    </el-table-column>
                    <el-table-column prop="dataType" label="类型" align="center" header-align="center">
                      <template slot-scope="scope">{{ getGridColumnByKey(scope, 'dataType') }}</template>
                    </el-table-column>
                  </el-table-column>
                  <el-table-column prop="op" label="操作" width="90" align="center" header-align="center">
                    <template slot-scope="scope">
                      <el-select v-model="scope.row.op" size="mini" @change="onChangOp(scope.row)">
                        <el-option value="eq" label="=" />
                        <el-option value="static" label="常量">常量</el-option>
                        <el-option value="variable" label="变量" disabled>系统变量</el-option>
                        <el-option value="entity" label="字段" disabled>主表字段</el-option>
                        <el-option value="formula" label="计算公式" disabled>公式</el-option>
                      </el-select>
                    </template>
                  </el-table-column>
                  <el-table-column :label="'源对象: ' + button.pickDialogProps.sourceFormName + '(' + button.pickDialogProps.sourceFormCode + ')'">
                    <el-table-column prop="source_path_label" label="字段名称" align="center">
                      <slot slot-scope="scope">
                        <div v-if="scope.row.op === 'eq'" class="label-cell">
                          <span class="label-cell-text">{{ scope.row.source_path_label || '--' }}</span>
                          <span class="label-cell-edit-icon">
                            <el-button type="text" size="mini" icon="el-icon-edit" @click="handleChangeField(scope)" />
                          </span>
                        </div>
                        <div v-if="scope.row.op === 'static'" class="cell-input-static">
                          <el-input v-model="scope.row.defaultValue" size="mini" placeholder="请输入默认值" />
                        </div>
                        <div v-if="scope.row.op === 'variable'" class="cell-input-static">
                          <el-select v-model="scope.row.variableName" size="mini" style="width: 100%;" />
                        </div>
                        <div v-if="scope.row.op === 'entity'" class="cell-input-static">
                          <el-select v-model="scope.row.entityFieldName" size="mini" style="width: 100%;" />
                        </div>
                      </slot>
                    </el-table-column>
                    <el-table-column prop="source_path_name" label="中文名称" align="center" />
                    <el-table-column prop="source_field_type" label="类型" align="center" header-align="center" />
                  </el-table-column>
                  <el-table-column label="" width="70" align="center" header-align="center">
                    <template slot-scope="scope">
                      <el-button type="text" size="mini" style="margin-left: 5px;" @click.stop="onRemoveField(scope.row)">删除</el-button>
                    </template>
                  </el-table-column>
                </el-table>
              </div>
            </el-card>
          </template>
          <div style="padding: 10px 0 5px 0; margin-bottom: 5px; border-bottom: #e7e7e7 1px dashed;" />
          <el-card>
            <div slot="header">执行自定义脚本</div>
            <el-form-item v-if="!disableBefore" label="执行前处理" prop="events[before]" class="event-row">
              <el-input v-show="false" v-model="button.events.before.name" />
              <el-button type="text" @click="onSelectFunction('before')">{{ getActionName(button.events.before) }}</el-button>
              <el-button
                v-if="!!button.events.before.name"
                type="text"
                size="mini"
                class="delete-events"
                @click="onDeleteEvent('before')"
              >
                <i class="el-icon-delete" />
              </el-button>
            </el-form-item>
            <el-form-item v-if="!button.isOcr" label="执行步骤" prop="events[execute][name]" class="event-row">
              <el-input v-show="false" v-model="button.events.execute.name" />
              <el-button type="text" @click="onSelectFunction('execute')">{{ getActionName(button.events.execute) }}</el-button>
              <el-button
                v-if="!!button.events.execute.name"
                type="text"
                size="mini"
                class="delete-events"
                @click="onDeleteEvent('execute')"
              >
                <i class="el-icon-delete" />
              </el-button>
            </el-form-item>
            <el-form-item v-if="!disableAfter" label="执行成功后处理" prop="events[after][name]" class="event-row">
              <el-input v-show="false" v-model="button.events.after.name" />
              <el-button type="text" @click="onSelectFunction('after')">{{ getActionName(button.events.after) }}</el-button>
              <el-button
                v-if="!!button.events.after.name"
                type="text"
                size="mini"
                class="delete-events"
                @click="onDeleteEvent('after')"
              >
                <i class="el-icon-delete" />
              </el-button>
            </el-form-item>
            <el-form-item v-if="!disableJump" label="跳转页面" prop="events[jump]" class="event-row">
              <el-input v-show="false" v-model="button.events.jump.name" />
              <el-button type="text" @click="onSelectFunction('jump')">{{ getActionName(button.events.jump) }}</el-button>
              <el-button
                v-if="!!button.events.jump.name"
                type="text"
                size="mini"
                class="delete-events"
                @click="onDeleteEvent('jump')"
              >
                <i class="el-icon-delete" />
              </el-button>
            </el-form-item>
          </el-card>
        </el-form>
      </div>
      <AplListModal v-if="aplListModal" :visible.sync="aplListModal" :form-id="button.form.id" :button="button" name-space="UI" @select="onSelect" />
      <AplAdd v-if="addAplModal" :visible.sync="addAplModal" :is-edit="true" :data-id="currentEvent.id" @change="onChangeApl" />
      <div class="clearfix" />
    </div>
    <EmFormField
      v-if="fieldVisible===true && button.pickDialogProps && button.pickDialogProps.sourceFormCode"
      :visible.sync="fieldVisible"
      :multiple="false"
      :max-level="2"
      :form-code="button.pickDialogProps.sourceFormCode"
      @change="onChangeField"
    />
    <EmFormField
      v-if="addFieldVisible===true && button.pickDialogProps && button.pickDialogProps.targetFormCode"
      :visible.sync="addFieldVisible"
      :multiple="true"
      :is-leaf="false"
      :is-report="false"
      :form-code="button.pickDialogProps.targetFormCode"
      :columns="activeData.__config__.children"
      @change="onAddField"
    />
  </el-dialog>
</template>
<script>
import IconPicker from "@/views/components/IconPicker";
import EmFormField from "@/views/components/EmFormField";
import AplListModal from "@/views/admin/apl/AplListModal";
import AplAdd from "@/views/admin/apl/AplAdd";
import { OCRTypeList } from "@/utils/OCRType";
import { isObject } from "@/utils"
import { createGridColumn } from "@/components/SFormDesign/config/form/Grid";

const defaultProps = {
  dialogId: null,
  targetFormId: null,
  targetFormCode: '',
  targetFormName: '',
  sourceFormId: '',
  sourceFormCode: '',
  sourceFormName: '',
  items: []
}

export default {
  name: 'CustomButtonModal',
  components: {
    IconPicker,
    EmFormField,
    AplListModal,
    AplAdd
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
    entity: {
      type: Object,
      default: null
    },
    activeData: {
      type: Object,
      default: null
    },
    formCode: {
      type: String,
      required: true
    },
    button: {
      type: Object,
      required: true
    },
    disableBefore: {
      type: Boolean,
      default: false
    },
    disableAfter: {
      type: Boolean,
      default: false
    },
    disableJump: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      isLoaded: false,
      loading: false,
      rules: {},
      iconVisible: false,
      aplListModal: false,
      addAplModal: false,
      currentEvent: null,

      OCRTypeList,

      isDetailGrid: false,
      dialogList: [],
      fieldVisible: false,
      addFieldVisible: false
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const vm = this
      if (vm.activeData && vm.activeData.__config__.tagKey === 'grid-detail') {
        vm.isDetailGrid = true
        // 对话框
        vm.dialogList = vm.drawingList.filter(e => e.__config__.tagKey === 'dialog')
        if (vm.button.pickDialog === undefined) {
          vm.$set(vm.button, 'pickDialog', false)
        }
        vm.initDialogProps()
        if (vm.button.pickDialogProps && vm.button.pickDialogProps.items.length > 0) {
          // filter
          const columns = vm.activeData.__config__.children
          vm.button.pickDialogProps.items = vm.button.pickDialogProps.items
            .filter(e => columns.findIndex(column => column.__field__.__path_name__ === e.field_key) > -1)
        } else {
          vm.button.pickDialogProps.items = []
        }
        vm.activeData.__config__.children.forEach(column => {
          let findColumn = vm.button.pickDialogProps.items.find(e => e.field_key === column.__field__.__path_name__)
          if (!findColumn) {
            // 找到了
            findColumn = {
              field_key: column.__field__.__path_name__,
              op: 'eq',
              source_field_id: null,
              source_path_label: null,
              source_path_name: null,
              source_field_type: null
            }
            vm.button.pickDialogProps.items.push(findColumn)
          }
        })
      }
      if (!vm.disableBefore) {
        vm.button.events.before = vm.button.events.before || {
          id: null,
          name: '',
          code: ''
        }
      }
      if (!vm.disableAfter) {
        vm.button.events.after = vm.button.events.after || {
          id: null,
          name: '',
          code: ''
        }
      }
      if (!vm.disableJump) {
        vm.button.events.jump = vm.button.events.jump || {
          id: null,
          name: '',
          code: ''
        }
      }
      vm.$nextTick(() => {
        vm.isLoaded = true
      })
    },
    initDialogProps() {
      const vm = this
      const target = vm.activeData.__associate_form__.form || {}
      if (!isObject(vm.button.pickDialogProps)) {
        const pickDialogProps = Object.assign({}, defaultProps, {
          targetFormCode: target.code,
          targetFormName: target.name,
          targetFormId: target.id })
        vm.$set(vm.button, 'pickDialogProps', pickDialogProps)
      }
    },
    onChangePickDialog() {
      const vm = this
      if (vm.button.pickDialog) {
        vm.initDialogProps()
      }
    },
    changeBindDialog(val) {
      // 改变了绑定对象
      const vm = this
      vm.initDialogProps()
      const bindDialog = vm.dialogList.find(e => e.__config__.componentId === val)
      if (bindDialog) {
        const selector = bindDialog.__config__.children.find(e => e.__config__.tagKey === 'grid-selector')
        if (selector && selector.__associate_form__ && selector.__associate_form__.form) {
          const { id, code, name } = selector.__associate_form__.form
          Object.assign(vm.button.pickDialogProps, {
            sourceFormId: id,
            sourceFormCode: code,
            sourceFormName: name
          })
        }
      }
    },
    onSelectFunction(command) {
      this.currentEvent = this.button.events[command]
      this.command = command
      if (this.currentEvent.name) {
        // 编辑
        this.addAplModal = true
      } else {
        // 新增
        this.aplListModal = true
      }
    },
    getActionName(event) {
      if (event && event.code) {
        return `执行函数代码：${event.code}();`
      }
      return "添加执行函数代码"
    },
    onSelect(aplObject) {
      this.$set(this.button.events, this.command, {
        id: aplObject.id,
        name: aplObject.name,
        code: aplObject.code
      })
    },
    onChangeApl(aplObject) {
      if (aplObject) {
        this.$set(this.button.events, this.command, {
          id: aplObject.id,
          name: aplObject.name,
          code: aplObject.code
        })
      }
    },
    onDeleteEvent(command) {
      this.$set(this.button.events, command, {})
    },
    onSave() {
      const that = this
      that.$refs.elForm.validate(valid => {
        if (valid) {
          that.$emit('change', that.button)
          that.onClose()
        }
      })
    },
    onClose() {
      this.$emit('update:visible', false)
    },
    onChangOp(row) {
      // todo
      switch (row.op) {
        case 'eq':
          // default
          break
        case 'static':
        case 'variable':
        case 'entity':
        case 'formula':
          // 合并单元格
          break
      }
    },
    handleAddField() {
      this.addFieldVisible = true
    },
    onAddField(selection) {
      // 添加字段到赋值列表中
      const vm = this
      const conf = vm.activeData.__config__
      selection.forEach((field) => {
        const index = conf.children.findIndex((item) => item.__field__ && item.__field__.__path_name__ === field.__path_name__)
        if (index === -1) {
          // Column列表中不存在的字段，添加并赋予隐藏字段属性
          const column = createGridColumn(vm.formConf, vm.activeData, field)
          column.hidden = true
          column.hideMobile = true
          conf.children.push(column)
          let findColumn = vm.button.pickDialogProps.items.find(e => e.field_key === column.__field__.__path_name__)
          if (!findColumn) {
            // 找到了
            findColumn = {
              field_key: column.__field__.__path_name__,
              op: 'eq',
              defaultValue: null,
              variableName: null,
              entityFieldName: null,
              source_field_id: null,
              source_path_label: null,
              source_path_name: null,
              source_field_type: null
            }
            vm.button.pickDialogProps.items.push(findColumn)
          }
        }
      })
    },
    onRemoveField(row) {
      const items = this.button.pickDialogProps.items || []
      const findIndex = items.findIndex(item => item.field_key === row.field_key)
      if (findIndex > -1) {
        items.splice(findIndex, 1)
      }
    },
    handleChangeField(scope) {
      this.editScope = scope
      this.fieldVisible = true
    },
    onChangeField(rows) {
      const data = rows && rows[0] ? rows[0] : null
      if (data) {
        this.$set(this.editScope.row, 'source_path_label', data.__path_label__)
        this.$set(this.editScope.row, 'source_path_name', data.__path_name__)
        this.$set(this.editScope.row, 'source_field_type', data.type)
        this.$set(this.editScope.row, 'source_field_id', data.id)
      }
    },
    getGridColumnByKey(scope, key) {
      const vm = this
      const findColumn = vm.activeData.__config__.children.find(column => column.__field__.__path_name__ === scope.row.field_key)
      if (findColumn && findColumn.__field__) {
        if (key === 'dataKey') {
          return findColumn.__field__.__path_name__
        } else if (key === 'labelKey') {
          const label = findColumn.title
          if (label !== findColumn.__field__.__path_label__) {
            return `${label}：(${findColumn.__field__.__path_label__})`
          }
          return findColumn.__field__.__path_label__
        } else if (key === 'dataType') {
          return findColumn.__field__.type
        }
      }
      return '--'
    },
    mergeCellSpan({ row, column, rowIndex, columnIndex }) {
      if (columnIndex >= 5 && columnIndex < 8) {
        if (row.op !== 'eq') {
          if (columnIndex === 5) {
            return {
              rowspan: 1,
              colspan: 3
            }
          } else {
            return {
              rowspan: 0,
              colspan: 0
            }
          }
        }
      }
    }
  }
}
</script>
<style lang="scss">
  .custom-button-modal {
    .fm-body-wrapper {
      height: calc(100vh - 50px);
      overflow-y: auto;
    }

    .el-card__header {
      padding: 10px;

      .el-button--text {
        padding: 0 5px;
      }
    }

    .el-card__body {
      padding: 10px;
    }

    .event-row {
      &:hover {
        .delete-events {
          display: inline;
        }
      }

      .delete-events {
        margin-left: 20px;
        display: none;

        i {
          color: #777;
          font-size: 14px;
        }
      }
    }
    .el-table--mini {
      .el-table__cell {
        height: auto;
      }
    }
  }
</style>
