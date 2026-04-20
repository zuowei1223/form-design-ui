<template>
  <div class="skeleton-stagebox" v-bind="$attrs" v-on="$listeners">
    <div v-show="!actionDetailVisible" class="skeleton-stagebox-stage">
      <div class="skeleton-stagebox-stagebacker">
        <svg-icon icon-class="ve-arrow" class-name="ve-svgicon skeleton-stagebox-stage-arrow" @click="close" />
        <span class="skeleton-stagebox-stage-title">操作列</span>
      </div>
      <div class="skeleton-stagebox-stage-content">
        <div id="@design-TablePc-showActionColumn" class="lc-field lc-block-field">
          <div class="lc-field-head">
            <lc-field-label title="显示操作条" tooltip="属性：showActionColumn" :underline="true" />
          </div>
          <div class="lc-field-body">
            <div class="ve-bool-control ve-on">
              <el-switch v-model="activeData.actionColumn.visible" />
            </div>
          </div>
        </div>
        <template v-if="activeData.actionColumn.visible === true">
          <div id="@design-TablePc-actionTitle" class="lc-field lc-inline-field">
            <div class="lc-field-head">
              <lc-field-label title="标题" tooltip="属性：actionTitle" :underline="false" />
            </div>
            <div class="lc-field-body">
              <div class="ve-text-control">
                <input v-model="activeData.actionColumn.actionTitle" class="ve-input" placeholder="请输入" type="text">
              </div>
            </div>
          </div>
          <div id="@design-TablePc-actionWidth" class="lc-field lc-inline-field">
            <div class="lc-field-head">
              <lc-field-label title="宽度" tooltip="属性：actionWidth" :underline="false" />
            </div>
            <div class="lc-field-body">
              <div class="ve-number-control">
                <el-input-number v-model="activeData.actionColumn.actionWidth" :min="0" :max="500" />
              </div>
            </div>
          </div>
          <div id="@design-TablePc-actionType" class="lc-field lc-inline-field">
            <div class="lc-field-head">
              <lc-field-label title="按钮类型" tooltip="属性：actionType" :underline="false" />
            </div>
            <div class="lc-field-body">
              <el-radio-group v-model="activeData.actionColumn.actionType" class="ve-choice-control ve-compact">
                <el-radio-button label="text" class="ve-option">链接</el-radio-button>
                <el-radio-button label="button" class="ve-option">按钮</el-radio-button>
              </el-radio-group>
            </div>
          </div>
          <div id="@design-TablePc-actionFixed" class="lc-field lc-inline-field">
            <div class="lc-field-head">
              <lc-field-label title="列固定" :underline="false" />
            </div>
            <div class="lc-field-body">
              <el-radio-group v-model="activeData.actionColumn.actionFixed" class="ve-choice-control ve-compact">
                <el-radio-button :label="null" class="ve-option">无</el-radio-button>
                <el-radio-button label="left" class="ve-option">左</el-radio-button>
                <el-radio-button label="right" class="ve-option">右</el-radio-button>
              </el-radio-group>
            </div>
          </div>
          <div id="@design-TablePc-maxWebShownActionCount" class="lc-field lc-block-field">
            <div class="lc-field-head">
              <lc-field-label title="最大展示数量" tooltip="属性：maxWebShownActionCount" :underline="false" />
            </div>
            <div class="lc-field-body">
              <div class="ve-number-control">
                <el-select v-model="activeData.actionColumn.maxWebShownActionCount">
                  <el-option :value="1" />
                  <el-option :value="2" />
                  <el-option :value="3" />
                  <el-option :value="4" />
                  <el-option :value="5" />
                </el-select>
              </div>
            </div>
          </div>
          <div id="@design-TablePc-actionColumn" class="lc-field lc-accordion-field">
            <div class="lc-field-head">操作项</div>
            <div class="lc-field-body">
              <div class="vs-list vs-list-thin">
                <draggable group="SGridActionItemsGroup" :animation="340" :list="activeData.actionColumn.items" class="ve-sortable vs-list-box">
                  <div v-for="item in activeData.actionColumn.items" :key="item.id" class="ve-sortable-card">
                    <div class="vs-listitem">
                      <div draggable="true" class="ve-icon-button ve-icon-button-default vs-listitem-handler">
                        <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                      </div>
                      <div class="vs-listitem-body" style="margin-right: 45px;">
                        <div class="engine-field-body">
                          <div class="ve-text-control">
                            <input v-model="item.name" class="ve-input" placeholder="请输入" type="text">
                          </div>
                        </div>
                      </div>
                      <div class="vs-listitem-actions">
                        <div class="ve-icon-button ve-icon-button-default vs-action-edit" title="编辑" @click="editItem(item)">
                          <svg-icon class-name="ve-svgicon" icon-class="vs-action-edit" />
                        </div>
                        <div class="ve-icon-button ve-icon-button-default vs-action-remove" title="删除" @click="removeItem(item)">
                          <svg-icon class-name="ve-svgicon" icon-class="vs-action-delete" />
                        </div>
                      </div>
                    </div>
                  </div>
                </draggable>
                <div>
                  <div class="vs-list-buttons">
                    <el-dropdown trigger="click" @command="handleCommand">
                      <el-button type="text" style="width: 100%;">添加操作项</el-button>
                      <el-dropdown-menu slot="dropdown">
                        <template v-if="isDetail">
                          <el-dropdown-item icon="el-icon-plus" command="add">添加“新建”按钮</el-dropdown-item>
                          <el-dropdown-item icon="el-icon-edit" command="edit">添加“修改”按钮</el-dropdown-item>
                          <el-dropdown-item icon="el-icon-delete" command="delete">添加“删除”按钮</el-dropdown-item>
                        </template>
                        <template v-else>
                          <el-dropdown-item icon="el-icon-plus" command="add">添加“新建”按钮</el-dropdown-item>
                          <el-dropdown-item icon="el-icon-edit" command="edit">添加“修改”按钮</el-dropdown-item>
                          <el-dropdown-item icon="el-icon-delete" command="delete">添加“删除”按钮</el-dropdown-item>
                          <el-dropdown-item icon="el-icon-position" command="start" divided>添加“发送”按钮</el-dropdown-item>
                          <el-dropdown-item icon="el-icon-check" command="audit">添加“审核”按钮</el-dropdown-item>
                          <el-dropdown-item icon="el-icon-close" command="unaudit">添加“反审核”按钮</el-dropdown-item>
                          <el-dropdown-item
                            v-for="(btn) in permButtonList"
                            :key="btn.id"
                            :icon="btn.icon ? btn.icon : 'el-icon-folder'"
                            :command="btn"
                          >添加“{{ btn.name }}”按钮</el-dropdown-item>
                          <!--<el-dropdown-item v-if="formConf.isReport === true" icon="el-icon-edit-outline" command="authority" divided>添加权限按钮</el-dropdown-item>-->
                          <el-dropdown-item icon="el-icon-edit-outline" command="custom" divided>添加自定义按钮</el-dropdown-item>
                        </template>
                      </el-dropdown-menu>
                    </el-dropdown>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>
    <CustomButtonModal
      v-if="addCustomVisible && currentButton.events"
      :visible.sync="addCustomVisible"
      :form-conf="formConf"
      :drawing-list="drawingList"
      :entity="entity"
      :active-data="activeData"
      :form-code="entity.form.code"
      :button="currentButton"
      :is-edit="isEditButton"
      :disable-before="true"
      :disable-after="false"
      @change="onAddCustomButton"
    />
    <GridActionDetail
      v-if="actionDetailVisible"
      :form-conf="formConf"
      :drawing-list="drawingList"
      :active-data="activeData"
      :entity="entity"
      :editing-item="editingItem"
      @close="actionDetailVisible = false"
    />
  </div>
</template>
<script>
import draggable from "vuedraggable";
import { deepClone, isObject, toggleClass } from "@/utils";
import { createFormButton, createCustomButton } from "@/components/SFormDesign/config/basic/Button";
import GridActionDetail from "./GridActionDetail";
import CustomButtonModal from "@/components/SFormDesign/design/rightarea/form/CustomButtonModal";

export default {
  name: 'GridActionColumn',
  components: {
    draggable,
    GridActionDetail,
    CustomButtonModal
  },
  props: {
    entity: {
      type: Object,
      required: true
    },
    formConf: {
      type: Object,
      required: true
    },
    drawingList: {
      type: Array,
      required: true
    },
    activeData: {
      type: Object,
      required: true
    },
    isDetail: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      permButtonList: [],

      btnSelVisible: false,
      addCustomVisible: false,
      currentButton: null,
      isEditButton: false,

      actionDetailVisible: false,
      editingItem: null,

      form: null
    }
  },
  mounted() {
    this.form = this.entity.form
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
            // 新增
            vm.onAddButton({ code: 'btn_add_default', name: '新增', icon: 'el-icon-plus', hasLoading: true })
            break
          case "edit":
            vm.onAddButton({ code: 'btn_edit_default', name: '编辑', icon: 'el-icon-edit', hasLoading: true })
            // 编辑
            break
          case "delete":
            // 删除
            vm.onAddButton({ code: 'btn_delete_default', name: '删除', icon: 'el-icon-delete', hasLoading: true, loading: false })
            break
          case "start":
            // 发起流程
            vm.onAddButton({ code: 'btn_start_default', name: '发起流程', icon: 'el-icon-position', hasLoading: true, loading: false })
            break
          case "audit":
            // 审核
            vm.onAddButton({ code: 'btn_audit_default', name: '审核', icon: 'el-icon-check', hasLoading: true, loading: false })
            break
          case "unaudit":
            // 反审核
            vm.onAddButton({ code: 'btn_unaudit_default', name: '反审核', icon: 'el-icon-close', hasLoading: true, loading: false })
            break
          case "custom":
            // 自定义
            vm.currentButton = createCustomButton(vm.form)
            vm.addCustomVisible = true
            vm.isEditButton = false
            break
        }
      }
    },
    onAddButton(buttonData) {
      const button = { ...buttonData }
      const index = this.activeData.actionColumn.items.findIndex(e => e.code === button.code)
      if (index === -1) {
        const btn = createFormButton(this.form, button)
        this.activeData.actionColumn.items.push(btn)
      }
    },
    editItem(item) {
      this.currentButton = deepClone(item)
      this.addCustomVisible = true
      this.isEditButton = true
    },
    removeItem(item) {
      const index = this.activeData.actionColumn.items.findIndex(e => e.code === item.code)
      if (index > -1) {
        this.activeData.actionColumn.items.splice(index, 1)
      }
    },
    onAddCustomButton(item) {
      const index = this.activeData.actionColumn.items.findIndex(e => e.code === item.code)
      if (index > -1) {
        this.activeData.actionColumn.items.splice(index, 1, item)
      } else {
        this.activeData.actionColumn.items.push(item)
      }
    },
    nextId() {
      let id = 0;
      this.activeData.actionColumn.items.forEach(e => {
        id = e.id > id ? e.id : id;
      });
      return ++id;
    },
    close() {
      this.$emit('close');
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
