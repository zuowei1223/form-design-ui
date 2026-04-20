<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    top="0"
    width="80%"
    custom-class="fx-dialog"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="el-dialog__title">项目菜单设置</div>
    <div class="fx-body-wrap">
      <div v-if="isLoaded" class="fx-body-inner" style="padding: 5px 10px;">
        <el-form
          v-if="menuData"
          ref="form"
          :model="menuData"
          :rules="menuRules"
          size="mini"
          label-width="100px"
          label-position="right"
        >
          <el-row :gutter="24">
            <el-col :span="12">
              <el-form-item label="菜单编码" prop="code" :required="true">
                <el-input v-model="menuData.code" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="菜单名称" prop="name" :required="true">
                <el-input v-model="menuData.name" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="状态" prop="enabled" :required="true">
                <el-radio-group v-model="menuData.enabled">
                  <el-radio :label="1">显示</el-radio>
                  <el-radio :label="0">隐藏</el-radio>
                  <el-radio :label="9">条件显示</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="图标" prop="icon" :required="true">
                <el-button type="text" size="mini" @click="() => {this.iconVisible = true;}">
                  <i :class="getMenuIconName(menuData)" style="font-size: 22px;" />
                </el-button>
                <IconPicker :icon="menuData.icon" :visible.sync="iconVisible" @change="(icon) => {this.menuData.icon = icon}" />
              </el-form-item>
            </el-col>
            <el-col v-if="menuData.enabled === 9" :span="24">
              <el-form-item label="条件显示" prop="propertyName" :required="true">
                <span style="margin: 0 10px;">当</span>
                <el-select v-model="menuData.propertyName" filterable size="mini" style="width: 300px;" @change="onChangeField">
                  <el-option v-for="item in projectFieldList" :key="item.column_name" :value="item.column_name" :label="item.label">
                    <span style="float: left">{{ item.label }}</span>
                    <span style="float: right; color: #8492a6; font-size: 13px">{{ item.name }}</span>
                  </el-option>
                </el-select>
                <span style="margin: 0 10px;">的值 = </span>
                <el-select v-model="menuData.propertyValue" value-key="value" multiple size="mini">
                  <el-option v-for="(op, index) in opFieldList" :key="index" :value="op.value" :label="op.label" />
                </el-select>
                <span style="margin: 0 10px;">时显示</span>
              </el-form-item>
            </el-col>
          </el-row>
          <div style="padding: 10px 0; text-align: right;">
            <!--<el-select v-model="formSelected" size="mini" :multiple="true" :filterable="true" value-key="id" style="width: 300px; margin-right:10px;">
              <el-option
                v-for="form in formList"
                v-if="!hasSelected(form.id)"
                :key="form.id"
                :label="form.name"
                :value="form"
              />
            </el-select>-->
            <el-button type="primary" size="mini" @click="handleSubMenuAdd">添加子菜单</el-button>
            <el-button type="primary" size="mini" @click="handleFormAdd">添加表单</el-button>
            <el-button type="primary" size="mini" @click="handleReportAdd">添加报表</el-button>
          </div>
          <div class="vs-list">
            <div class="vs-list-box">
              <div class="vs-listitem_header">
                <div style="width: 16px;" />
                <div style="flex: 1; text-align:center;">表单编号</div>
                <div style="flex: 1; text-align:center;">表单名称</div>
                <div style="flex: 1; text-align:center;">类型</div>
                <div style="flex: 1; text-align:center;">默认显示页面</div>
                <div style="flex: 1; text-align:center;">备注</div>
                <div style="width: 45px;" />
              </div>
            </div>
            <draggable class="ve-sortable vs-list-box" :group="{name: 'parent', pull: true}" :animation="340" :list="menuData.formList">
              <div v-for="(item) in menuData.formList" :key="item.id" class="ve-sortable-card">
                <div class="vs-listitem">
                  <div draggable="true" class="ve-icon-button ve-icon-button-default vs-listitem-handler" style="width: 16px;">
                    <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                  </div>
                  <div class="vs-listitem-body">
                    <ul class="vs-list-title" style="display: flex;">
                      <li class="vs-text-control" style="flex: 1">
                        <div class="engine-field-body">
                          <el-input v-model="item.code" size="mini" class="ve-input" :disabled="true" placeholder="请输入" type="text" />
                        </div>
                        <div class="engine-field-foot" />
                      </li>
                      <li class="vs-text-control" style="flex: 1">
                        <div class="engine-field-body">
                          <el-input v-model="item.name" size="mini" class="ve-input" placeholder="请输入" type="text" />
                        </div>
                        <div class="engine-field-foot" />
                      </li>
                      <li class="vs-text-control" style="flex: 1">
                        <div class="engine-field-body">
                          <el-select v-model="item.formType" :disabled="true" :default-first-option="true" size="mini" style="width: 100%;">
                            <el-option label="子菜单" value="SubMenu" />
                            <el-option label="表单" value="Form" />
                            <el-option label="报表" value="Report" />
                          </el-select>
                        </div>
                        <div class="engine-field-foot" />
                      </li>
                      <li class="vs-text-control" style="flex: 1">
                        <div class="engine-field-body">
                          <el-select v-model="item.type" :default-first-option="true" :disabled="item.formType === 'SubMenu'" size="mini" style="width: 100%;">
                            <el-option label="子菜单" value="SubMenu" />
                            <el-option label="列表页" value="List" />
                            <el-option label="详情页，如不存在则显示新增页面" value="View" />
                          </el-select>
                        </div>
                        <div class="engine-field-foot" />
                      </li>
                      <li class="vs-text-control" style="flex: 1">
                        <div class="engine-field-body">
                          <el-input v-model="item.comment" size="mini" class="ve-input" placeholder="请输入" type="text" />
                        </div>
                        <div class="engine-field-foot" />
                      </li>
                    </ul>
                  </div>
                  <div class="vs-listitem-icon-actions">
                    <el-button type="text" class="vs-list-icon" @click="deleteForm(item)"><i class="el-icon-delete" /></el-button>
                  </div>
                </div>
                <draggable v-if="item.formList" class="ve-sortable vs-list-box" style="padding-left: 20px;" :group="{name: 'child', pull: true}" :animation="340" :list="item.formList">
                  <div v-for="(subitem) in item.formList" :key="subitem.id" class="ve-sortable-card">
                    <div class="vs-listitem">
                      <div draggable="true" class="ve-icon-button ve-icon-button-default vs-listitem-handler" style="width: 16px;">
                        <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                      </div>
                      <div class="vs-listitem-body">
                        <ul class="vs-list-title" style="display: flex;">
                          <li class="vs-text-control" style="flex: 1">
                            <div class="engine-field-body">
                              <el-input v-model="subitem.code" size="mini" class="ve-input" :disabled="true" placeholder="请输入" type="text" />
                            </div>
                            <div class="engine-field-foot" />
                          </li>
                          <li class="vs-text-control" style="flex: 1">
                            <div class="engine-field-body">
                              <el-input v-model="subitem.name" size="mini" class="ve-input" placeholder="请输入" type="text" />
                            </div>
                            <div class="engine-field-foot" />
                          </li>
                          <li class="vs-text-control" style="flex: 1">
                            <div class="engine-field-body">
                              <el-select v-model="subitem.formType" :disabled="true" :default-first-option="true" size="mini" style="width: 100%;">
                                <el-option label="表单" value="Form" />
                                <el-option label="报表" value="Report" />
                              </el-select>
                            </div>
                            <div class="engine-field-foot" />
                          </li>
                          <li class="vs-text-control" style="flex: 1">
                            <div class="engine-field-body">
                              <el-select v-model="subitem.type" :default-first-option="true" size="mini" style="width: 100%;">
                                <el-option label="列表页" value="List" />
                                <el-option label="详情页，如不存在则显示新增页面" value="View" />
                              </el-select>
                            </div>
                            <div class="engine-field-foot" />
                          </li>
                          <li class="vs-text-control" style="flex: 1">
                            <div class="engine-field-body">
                              <el-input v-model="subitem.comment" size="mini" class="ve-input" placeholder="请输入" type="text" />
                            </div>
                            <div class="engine-field-foot" />
                          </li>
                        </ul>
                      </div>
                      <div class="vs-listitem-icon-actions">
                        <el-button type="text" class="vs-list-icon" @click="deleteForm(subitem)"><i class="el-icon-delete" /></el-button>
                      </div>
                    </div>
                  </div>
                </draggable>
              </div>
            </draggable>
          </div>
        </el-form>
      </div>
      <MenuGroupSubAdd v-if="showSubMenu" :visible.sync="showSubMenu" @change="addSubGroup" />
      <SelectForm v-if="showForm" :sub-menus="subMenus" :visible.sync="showForm" @change="addForm" />
      <SelectReport v-if="showReport" :sub-menus="subMenus" :visible.sync="showReport" @change="addReport" />
    </div>
    <div slot="footer" class="dialog-footer">
      <el-button type="primary" :loading="loading" @click="onSave()">保存</el-button>
      <el-button type="default" :disabled="loading" @click="onClose()">取消</el-button>
    </div>
  </el-dialog>
</template>
<script>
import draggable from "vuedraggable";
import { deepClone } from "@/utils";
import IconPicker from "@/views/components/IconPicker";
import MenuGroupSubAdd from "./MenuGroupSubAdd.vue";
import SelectForm from "./SelectForm";
import SelectReport from "./SelectReport";
import FormFieldApi from "@/api/metadata/FormFieldApi";
import DictApi from "@/api/system/DictApi";

export default {
  name: 'MenuGroupModal',
  components: {
    draggable,
    IconPicker,
    MenuGroupSubAdd,
    SelectForm,
    SelectReport
  },
  props: {
    isEdit: {
      type: Boolean,
      default: false
    },
    menu: {
      type: Object,
      default: null
    },
    formConf: {
      required: true,
      type: Object
    },
    activeData: {
      required: true,
      type: Object
    },
    entity: {
      required: true,
      type: Object
    }
  },
  data() {
    return {
      menuData: {
        code: '',
        name: '',
        title: '',
        icon: 'el-icon-folder',
        enabled: 1,
        propertyName: null,
        propertyValue: null,
        formList: []
      },
      menuRules: {
        code: [{ required: true, message: '菜单编码必填', trigger: 'blur' }],
        name: [{ required: true, message: '菜单名称必填', trigger: 'blur' }]
      },
      // formSelected: [],
      // formList: [],
      // selectedList: [],
      loading: false,
      isLoaded: false,
      iconVisible: false,
      showForm: false,
      showReport: false,

      showSubMenu: false,
      subMenus: [],

      projectFieldList: [],
      opFieldList: []
    }
  },
  mounted() {
    const that = this
    that.selected = []
    if (that.isEdit) {
      that.menuData = deepClone(that.menu)
      if (that.menuData.enabled === undefined) {
        that.$set(that.menuData, 'enabled', 1)
        that.$set(that.menuData, 'propertyName', null)
      }
      if (!Array.isArray(that.menuData.propertyValue)) {
        that.$set(that.menuData, 'propertyValue', [])
      }
      that.menuData.formList.forEach(x => {
        if (!x.formType) {
          x.formType = 'Form'
        }
      })
    }
    that.activeData.aside.items.forEach(group => {
      that.selected.concat(group.formList.map(e => e.id))
    })
    FormFieldApi.listFieldByCode('Project').then(res => {
      const rows = res.data.rows || []
      that.projectFieldList = rows.filter(e => that.isOptionType(e))
      if (that.menuData.enabled === 9 && that.menuData.propertyName) {
        that.loadOpFieldList()
      }
      that.isLoaded = true
    })
  },
  methods: {
    loadOpFieldList() {
      const that = this
      const field = that.projectFieldList.find(e => e.column_name === that.menuData.propertyName)
      if (field) {
        if (field.isDict === true) {
          DictApi.listByKey(field.dictKey).then(res => {
            that.opFieldList = res.data.rows || []
          })
        } else {
          // get remote field
          FormFieldApi.getById(field.id).then(res => {
            if (res.data.success) {
              const field = res.data.model
              const options = field && field.options
              if (options) {
                try {
                  that.opFieldList = JSON.parse(options)
                } catch (e) {
                  // Empty
                }
              }
            }
          })
        }
      }
    },
    isOptionType(field) {
      // return field.isDict || ['SELECT', 'RADIO', 'CHECKBOX', 'BOOLEAN', 'DICT'].indexOf(field.type) > -1
      return !field.isDict && ['SELECT', 'RADIO', 'CHECKBOX'].indexOf(field.type) > -1
    },
    hasSelected(formId) {
      return this.selected.indexOf(formId) !== -1
    },
    getMenuIconName(menu) {
      return menu.icon && menu.icon.startsWith('el-') ? menu.icon : `iconfont ${menu.icon || 'icon-wenjianjia'}`
    },
    handleSubMenuAdd() {
      this.showSubMenu = true;
    },
    handleFormAdd() {
      this.subMenus = this.menuData.formList.filter(e => e.type === 'SubMenu')
      this.showForm = true
    },
    handleReportAdd() {
      this.subMenus = this.menuData.formList.filter(e => e.type === 'SubMenu')
      this.showReport = true
    },
    addSubGroup(subGroup) {
      if (subGroup) {
        this.menuData.formList.push({
          id: subGroup.code,
          code: subGroup.code,
          name: subGroup.name,
          title: subGroup.name,
          comment: subGroup.name,
          type: 'SubMenu',
          formType: "SubMenu",
          orderNo: this.menuData.formList.length
        });
      }
    },
    addForm(formEntity) {
      this.addFormOrReport(formEntity, 'Form');
    },
    addReport(formEntity) {
      this.addFormOrReport(formEntity, 'Report');
    },
    addFormOrReport(formEntity, formType) {
      const formSelected = formEntity.form;
      formSelected.forEach(form => {
        const formId = form.id
        if (formId && !this.hasSelected(formId)) {
          const formMenu = {
            id: form.id,
            code: form.code,
            name: form.name,
            title: form.name,
            comment: form.comment,
            type: 'List',
            formType: formType,
            orderNo: this.menuData.formList.length
          }
          if (!formEntity.parent) {
            this.menuData.formList.push(formMenu)
          } else {
            const index = this.menuData.formList.findIndex(e => e.code === formEntity.parent.code && e.formType === 'SubMenu')
            const subMenu = this.menuData.formList[index]
            if (!subMenu.formList) {
              subMenu.formList = [];
            }
            subMenu.formList.push({
              ...formMenu,
              orderNo: subMenu.formList.length
            })
          }
          this.selected.push(formId)
        }
      })
    },
    deleteForm(form) {
      let index = this.menuData.formList.findIndex(e => e.id === form.id)
      if (index > -1) {
        this.menuData.formList.splice(index, 1)
        index = this.selected.indexOf(formId => formId === form.id)
        this.selected.splice(index, 1)
      } else {
        let find = false;
        const subMenus = this.menuData.formList.filter(e => e.formType === 'SubMenu')
        subMenus.forEach(subMenu => {
          if (!find) {
            index = subMenu.formList.findIndex(e => e.id === form.id)
            if (index > -1) {
              find = true;
              subMenu.formList.splice(index, 1)
              index = this.selected.indexOf(formId => formId === form.id)
              this.selected.splice(index, 1)
            }
          }
        })
      }
    },
    onChangeField() {
      const that = this
      that.menuData.propertyValue = null
      that.loadOpFieldList()
    },
    onSave() {
      this.$refs.form.validate(valid => {
        if (valid) {
          if (!this.menuData.icon) {
            this.$message.error('请选择菜单图标')
            return
          }
          if (this.isEdit) {
            Object.assign(this.menu, this.menuData)
          } else {
            this.activeData.aside.items.push(this.menuData)
          }
          this.onClose()
        }
      })
    },
    onClose() {
      this.$emit('update:visible', false)
    }
  }
}
</script>

<style lang="scss" scoped>
  .vs-listitem_header {
    display: flex;
    padding: 5px 0;
    background: #e0e0e0;
  }

  .ve-input {
    border: none;
  }

  .vs-listitem-icon-actions {
    width: 45px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>
