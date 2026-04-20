<template>
  <div v-if="isLoaded" v-bind="$attrs" class="lc-field lc-accordion-field" v-on="$listeners" @click="toggleClass($event, 'lc-field-is-collapsed')">
    <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
      顶部操作栏（属性：toolbar)
      <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
    </div>
    <div class="lc-field-body">
      <div class="lc-field lc-inline-field">
        <div class="lc-field-head">显示查询框</div>
        <div class="lc-field-body">
          <el-switch v-model="activeData.toolbar.showSearch" />
        </div>
      </div>
      <div v-if="entity.terminal==='web' || formConf.isReport===true" class="lc-field lc-inline-field">
        <div class="lc-field-head">显示顶部操作栏</div>
        <div class="lc-field-body">
          <el-switch v-model="activeData.toolbar.visible" />
        </div>
      </div>
      <div id="@ToolbarItemShowTitle" class="lc-field lc-inline-field">
        <div class="lc-field-head">显示标题</div>
        <div class="lc-field-body">
          <el-switch v-model="activeData.toolbar.showTitle" />
        </div>
      </div>
      <!--<div class="lc-field lc-inline-field">
        <div class="lc-field-head">显示场景过滤</div>
        <div class="lc-field-body">
          <el-switch v-model="activeData.toolbar.showScenes" />
        </div>
      </div>-->
      <div class="lc-field lc-inline-field">
        <div class="lc-field-head">显示查询框</div>
        <div class="lc-field-body">
          <el-switch v-model="activeData.toolbar.showSearch" />
        </div>
      </div>
      <!--<template v-if="activeData.toolbar.showSearch">
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">远程查询（编辑页面仅限本地查询）</div>
          <div class="lc-field-body">
            <el-switch v-model="activeData.toolbar.remoteSearch" :disabled="entity.type==='Edit'" />
          </div>
        </div>
      </template>-->
      <template v-if="activeData.toolbar.visible===true && (entity.terminal==='web'|| formConf.isReport===true)">
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">显示操作按钮</div>
          <div class="lc-field-body">
            <el-switch v-model="activeData.toolbar.showButtons" />
          </div>
        </div>
        <template v-if="activeData.toolbar.showButtons===true" class="lc-field lc-inline-field">
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">按钮样式</div>
            <div class="lc-field-body">
              <el-radio-group v-model="activeData.toolbar.buttonStyle" class="ve-choice-control ve-compact">
                <el-radio-button label="icon" class="ve-option">图标</el-radio-button>
                <el-radio-button label="text" class="ve-option">文字</el-radio-button>
                <!--<el-radio-button label="icon-text">图标+文字</el-radio-button>-->
              </el-radio-group>
            </div>
          </div>
          <div class="vs-list vs-list-thin">
            <draggable class="ve-sortable vs-list-box" group="SelectConf" :animation="340" :list="activeData.toolbar.buttonItems">
              <div v-for="item in activeData.toolbar.buttonItems" :key="item.id" class="ve-sortable-card">
                <div class="vs-listitem">
                  <div draggable="true" class="ve-icon-button ve-icon-button-default vs-listitem-handler">
                    <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                  </div>
                  <div class="vs-listitem-body">
                    <ul class="vs-list-title">
                      <li class="vs-text-control" style="width: 100%;">
                        <el-input v-model="item.name" :disabled="true" type="text" size="mini" class="ve-input" />
                        <div class="engine-field-foot" />
                      </li>
                    </ul>
                  </div>
                  <div class="vs-listitem-icon-actions" style="width: 54px;">
                    <el-button v-if="item.events" type="text" class="vs-list-icon" @click="handleEditButton(item)"><i class="el-icon-edit-outline" /></el-button>
                    <el-button type="text" class="vs-list-icon" @click="handleDeleteButton(item)"><i class="el-icon-delete" /></el-button>
                  </div>
                </div>
              </div>
            </draggable>
          </div>
          <div style="width: 100%;">
            <el-dropdown trigger="click" @command="handleCommand">
              <el-button type="text" style="width: 100%;" @click="() => {this.addButtonVisible = true}">添加操作项</el-button>
              <el-dropdown-menu slot="dropdown">
                <template v-if="entity.type === 'Edit'">
                  <el-dropdown-item icon="el-icon-plus" command="add">添加“新建”按钮</el-dropdown-item>
                  <el-dropdown-item icon="el-icon-edit" command="edit">添加“修改”按钮</el-dropdown-item>
                  <el-dropdown-item icon="el-icon-close" command="delete">添加“删除”按钮</el-dropdown-item>
                  <el-dropdown-item icon="el-icon-upload2" command="import">添加“导入”按钮</el-dropdown-item>
                  <el-dropdown-item icon="el-icon-download" command="export">添加“导出”按钮</el-dropdown-item>
                  <el-dropdown-item icon="el-icon-document-copy" command="paste">添加“粘贴”按钮</el-dropdown-item>
                  <!--<el-dropdown-item icon="el-icon-delete" command="batch_edit">添加“批量修改”按钮</el-dropdown-item>-->
                </template>
                <template v-if="entity.type === 'View'">
                  <el-dropdown-item
                    v-for="(btn) in permButtonList"
                    :key="btn.id"
                    :icon="btn.icon ? btn.icon : 'el-icon-folder'"
                    :command="btn"
                  >添加“{{ btn.name }}”按钮</el-dropdown-item>
                  <el-dropdown-item v-if="permButtonList.length === 0" icon="el-icon-download" command="export">添加“导出”按钮</el-dropdown-item>
                </template>
                <template v-if="formConf.isReport === true">
                  <el-dropdown-item icon="el-icon-download" command="export">添加“导出”按钮</el-dropdown-item>
                  <el-dropdown-item icon="el-icon-edit-outline" command="authority" divided>添加权限按钮</el-dropdown-item>
                </template>
                <el-dropdown-item v-if="formConf.isReport !== true" icon="el-icon-tickets" command="ocr">添加“上传并识别发票”按钮</el-dropdown-item>
                <el-dropdown-item icon="el-icon-edit-outline" command="custom" divided>添加自定义按钮</el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
          </div>
          <CustomButtonModal
            v-if="addCustomVisible"
            :visible.sync="addCustomVisible"
            :form-conf="formConf"
            :drawing-list="drawingList"
            :entity="entity"
            :active-data="activeData"
            :form-code="formCode"
            :button="currentButton"
            :is-edit="isEditButton"
            @change="onAddCustomButton"
          />
          <FormButtonSel
            v-if="btnSelVisible"
            :visible.sync="btnSelVisible"
            :list="activeData.toolbar.buttonItems"
            :report-id="entity.id"
            :is-report="true"
            @change="handleChangeBtn"
          />
        </template>
      </template>
    </div>
  </div>
</template>
<script>
import draggable from "vuedraggable"
import { toggleClass, deepClone, isObject } from "@/utils";
import { createFormButton, createCustomButton } from "@/components/SFormDesign/config/basic/Button";
import CustomButtonModal from "../CustomButtonModal";
import FormButtonSel from "@/components/SFormDesign/design/form/FormButtonSel";
import FormButtonApi from "@/api/metadata/FormButtonApi";

export default {
  name: 'SGridHeaderProp',
  components: {
    draggable,
    CustomButtonModal,
    FormButtonSel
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
      type: Object,
      default: null
    }
  },
  data() {
    return {
      isLoaded: false,
      addButtonVisible: false,
      addCustomVisible: false,
      currentButton: null,
      isEditButton: false,
      permButtonList: [],

      btnSelVisible: false,
      toolbarDetailVisible: false,
      toolbarLinkVisible: false,

      form: null,
      formCode: ''
    }
  },
  mounted() {
    const vm = this
    vm.isLoaded = false
    vm.form = vm.activeData.__associate_form__ && vm.activeData.__associate_form__.form
    vm.formCode = vm.form && vm.form.code || ""
    vm.permButtonList = []
    if (vm.form && vm.form.id) {
      const premButtonWhiteList = ['btn_add_default', 'btn_edit_default', 'btn_delete_default', 'btn_import_default', 'btn_export_default', 'btn_print_default', 'btn_addendum_default', 'btn_start_default', 'btn_audit_default', 'btn_unaudit_default', 'btn_guidang_default']
      FormButtonApi.queryList({}, {}, {}, vm.form.id).then(res => {
        // 明细表查看页面：可以新增权限按钮，调用表单操作
        (res.data.rows || []).forEach(e => {
          if (premButtonWhiteList.indexOf(e.code) > -1) {
            vm.permButtonList.push(e)
          }
        })
        vm.isLoaded = true
      })
    } else {
      vm.isLoaded = true
    }
  },
  methods: {
    handleCommand(command) {
      const vm = this
      if (isObject(command)) {
        const { code, name, icon } = command
        vm.onAddButton({ code, name, icon, isPermButton: true })
      } else {
        switch (command) {
          case "add":
            vm.onAddButton({ code: 'btn_add_default', name: '新增行', icon: 'el-icon-plus', hasLoading: false })
            break
          case "edit":
            vm.onAddButton({ code: 'btn_edit_default', name: '编辑行', icon: 'el-icon-edit', hasLoading: false })
            break
          case "batch_edit":
            vm.onAddButton({ code: 'btn_batch_edit_default', name: '批量修改', icon: 'el-icon-edit', hasLoading: false })
            break
          case "delete":
            vm.onAddButton({ code: 'btn_delete_default', name: '删除行', icon: 'el-icon-delete', hasLoading: true, loading: false })
            break
          case "import":
            vm.onAddButton({ code: 'btn_import_default', name: '导入', icon: 'el-icon-upload2', hasLoading: false })
            break
          case "export":
            vm.onAddButton({ code: 'btn_export_default', name: '导出', icon: 'el-icon-download', hasLoading: false })
            break
          case "paste":
            vm.onAddButton({ code: 'btn_paste_default', name: '粘贴', icon: 'el-icon-document-copy', hasLoading: false })
            break
          case "ocr":
            vm.onAddButton({ code: 'btn_ocr_default', name: '上传并识别发票', icon: 'el-icon-tickets', hasLoading: false, isOcr: true, ocrType: 'bills_crop' })
            break
          case "custom":
            vm.currentButton = createCustomButton(vm.form)
            vm.addCustomVisible = true
            vm.isEditButton = false
            break
          case "authority":
            vm.btnSelVisible = true;
            break
          default:
            break
        }
      }
    },
    onAddButton(buttonData) {
      const button = { ...buttonData }
      const index = this.activeData.toolbar.buttonItems.findIndex(e => e.code === button.code)
      if (index === -1) {
        const btn = createFormButton(this.form, button)
        this.activeData.toolbar.buttonItems.push(btn)
      }
    },
    onAddCustomButton(item) {
      const index = this.activeData.toolbar.buttonItems.findIndex(e => e.code === item.code)
      if (index > -1) {
        this.activeData.toolbar.buttonItems.splice(index, 1, item)
      } else {
        this.activeData.toolbar.buttonItems.push(item)
      }
    },
    handleEditButton(item) {
      this.currentButton = deepClone(item)
      this.addCustomVisible = true
      this.isEditButton = true
    },
    handleDeleteButton(item) {
      const index = this.activeData.toolbar.buttonItems.findIndex(e => e.code === item.code)
      if (index > -1) {
        this.activeData.toolbar.buttonItems.splice(index, 1)
      }
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    },
    getButtonItem(item) {
      return {
        id: item.id,
        name: item.name,
        code: item.code,
        icon: item.icon,
        type: item.type,
        apl_rtn: item.apl_rtn,
        code_lang: "Javascript",
        isCustom: false,
        form: {
          id: this.entity.form.id,
          code: this.entity.form.code,
          name: this.entity.form.name
        },
        events: (item.events || {
          before: {},
          after: {},
          execute: {},
          jump: {}
        })
      }
    },
    handleChangeBtn(list) {
      const buttonItems = this.activeData.toolbar.buttonItems || []
      list.forEach(btn => {
        const find = buttonItems.find(e => e.id === btn.id);
        if (!find) {
          buttonItems.push(btn)
        }
      })
      for (let i = 0; i < buttonItems.length; i++) {
        buttonItems[i] = Object.assign({}, this.getButtonItem(buttonItems[i]))
      }
      this.$set(this.activeData.toolbar, "buttonItems", buttonItems)
    }
  }
}
</script>
