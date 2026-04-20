<template>
  <div
    v-if="isLoaded && !!entity"
    v-bind="$attrs"
    class="lc-settings-tabs"
    v-on="$listeners"
  >
    <extra-panel
      :form-conf="formConf"
      :drawing-list="drawingList"
      type="form"
    />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-content">
            <div class="lc-field lc-accordion-field">
              <div class="lc-field-head">表单设置</div>
              <div class="lc-field-body">
                <div class="lc-field lc-inline-field">
                  <div class="lc-field-head">Name</div>
                  <div class="lc-field-body">
                    <el-input
                      v-model="entity.name"
                      size="mini"
                      placeholder="请输入"
                    />
                  </div>
                </div>
                <div class="lc-field lc-inline-field">
                  <div class="lc-field-head">布局名称</div>
                  <div class="lc-field-body">
                    <el-input
                      v-model="entity.title"
                      size="mini"
                      placeholder="请输入"
                    />
                  </div>
                </div>
                <div class="lc-field lc-inline-field">
                  <div class="lc-field-head">布局描述</div>
                  <div class="lc-field-body">
                    <div class="ve-text-control">
                      <textarea
                        v-model="entity.comment"
                        class="ve-input"
                        placeholder="请输入"
                        type="text"
                        rows="3"
                      />
                    </div>
                  </div>
                </div>
                <div
                  v-if="entity.type === 'Edit' || entity.type === 'View'"
                  class="lc-field lc-inline-field"
                >
                  <div class="lc-field-head">显示模式</div>
                  <div class="lc-field-body">
                    <el-radio-group
                      v-model="formConf.dialogMode"
                      class="ve-choice-control ve-compact"
                    >
                      <!-- default 默认侧滑  newWindow 新窗口 dialog对话框 -->
                      <el-radio-button
                        label="default"
                        class="ve-option"
                      >侧滑</el-radio-button>
                      <el-radio-button
                        label="dialog"
                        class="ve-option"
                      >对话框</el-radio-button>
                      <!-- <el-radio-button label="newWindow" class="ve-option"
                        >新窗口</el-radio-button
                      > -->
                    </el-radio-group>
                  </div>
                </div>
                <div
                  v-if="entity.type === 'AppList'"
                  id="@design-MobileMenuItem-showCreate"
                  class="lc-field lc-inline-field"
                >
                  <div class="lc-field-head">
                    <div class="lc-field-head">显示新增按钮</div>
                  </div>
                  <div class="lc-field-body">
                    <el-switch v-model="formConf.showCreate" size="mini" />
                  </div>
                </div>
              </div>
            </div>
            <div class="lc-field lc-accordion-field">
              <div class="lc-field-head">高级设置</div>
            </div>
            <div class="lc-field-body">
              <template v-if="entity.isMobileLayout === true">
                <div
                  id="@design-MobileMenu-commonFunc"
                  class="lc-field lc-inline-field"
                >
                  <div class="lc-field-head">显示常用功能</div>
                  <div class="lc-field-body">
                    <el-switch v-model="formConf.showCommonFunc" />
                  </div>
                </div>
                <div
                  id="@design-MobileMenu-layout"
                  class="lc-field lc-inline-field"
                >
                  <div class="lc-field-head">菜单布局</div>
                  <div class="lc-field-body">
                    <el-radio-group
                      v-model="formConf.columns"
                      class="ve-choice-control ve-compact"
                    >
                      <el-radio-button
                        :label="4"
                        class="ve-option"
                      >4 列</el-radio-button>
                      <el-radio-button
                        :label="3"
                        class="ve-option"
                      >3 列</el-radio-button>
                    </el-radio-group>
                  </div>
                </div>
              </template>
              <template v-else>
                <div
                  v-if="entity.type === 'Edit' || entity.type === 'View'"
                  class="lc-field lc-inline-field"
                >
                  <div class="lc-field-head">布局类型</div>
                  <div class="lc-field-body">
                    <el-radio-group
                      v-model="formConf.layoutType"
                      class="ve-choice-control ve-compact"
                    >
                      <el-radio-button
                        label="default"
                        class="ve-option"
                      >默认（流式）</el-radio-button>
                      <el-radio-button
                        label="paper"
                        class="ve-option"
                      >纸张</el-radio-button>
                    </el-radio-group>
                  </div>
                </div>
                <!--<div class="lc-field lc-inline-field">
                  <div class="lc-field-head">设置布局</div>
                  <div class="lc-field-body">
                    <el-radio-group v-model="formConf.layout.mode" class="ve-choice-control ve-compact" @click.native="handleSetLayout">
                      <el-radio-button v-if="formConf.layout.mode === 'border'" label="border" class="ve-option">
                        <img style="width: 18px;" :src="layoutFlowPng">
                      </el-radio-button>
                      <el-radio-button v-else label="flow" class="ve-option">
                        <img style="width: 18px;" :src="layoutFlowPng">
                      </el-radio-button>
                    </el-radio-group>
                  </div>
                </div>-->
                <div
                  v-if="
                    entity.type === 'Edit' || formConf.dialogMode === 'dialog'
                  "
                  class="lc-field lc-inline-field"
                >
                  <div class="lc-field-head">列设置</div>
                  <div class="lc-field-body">
                    <el-radio-group
                      v-model="formConf.columns"
                      class="ve-choice-control ve-compact"
                      @change="columnsChange"
                    >
                      <el-radio-button
                        :label="1"
                        class="ve-option"
                      >1 列</el-radio-button>
                      <el-radio-button
                        :label="2"
                        class="ve-option"
                      >2 列</el-radio-button>
                      <el-radio-button
                        :label="3"
                        class="ve-option"
                      >3 列</el-radio-button>
                    </el-radio-group>
                  </div>
                </div>
                <div class="lc-field lc-inline-field">
                  <div class="lc-field-head">标题位置</div>
                  <div class="lc-field-body">
                    <el-radio-group
                      v-model="formConf.labelPosition"
                      class="ve-choice-control ve-compact"
                    >
                      <el-radio-button
                        label="left"
                        class="ve-option"
                      >左侧</el-radio-button>
                      <el-radio-button
                        label="right"
                        class="ve-option"
                      >右侧</el-radio-button>
                      <el-radio-button
                        v-if="entity.type === 'edit'"
                        label="top"
                        class="ve-option"
                      >上</el-radio-button>
                      <!--<el-radio-button label="inline" class="ve-option">内</el-radio-button>-->
                    </el-radio-group>
                  </div>
                </div>
                <div class="lc-field lc-inline-field">
                  <div class="lc-field-head">列间隔</div>
                  <div class="lc-field-body">
                    <el-select v-model.number="formConf.gutter" size="mini">
                      <el-option label="20px" value="20" />
                      <el-option label="30px" value="30" />
                      <el-option label="40px" value="40" />
                      <el-option label="50px" value="50" />
                    </el-select>
                  </div>
                </div>
                <div class="lc-field lc-inline-field">
                  <div class="lc-field-head">标题宽度</div>
                  <div class="lc-field-body">
                    <el-input-number v-model="formConf.labelWidth" />
                  </div>
                </div>
              </template>
            </div>
            <div
              v-if="entity.type === 'Edit'"
              class="lc-field lc-accordion-field"
            >
              <!-- 编辑页面-->
              <div class="lc-field-head" @click="toggleClass($event)">
                <lc-field-label title="操作按钮" :underline="true" />
                <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
              </div>
              <div class="lc-field-body">
                <div class="lc-field lc-inline-field">
                  <div class="lc-field-head">自定义设置</div>
                  <div class="lc-field-body">
                    <el-switch v-model="formConf.actions.custom" />
                  </div>
                </div>
                <div v-if="formConf.actions.custom" class="lc-field">
                  <div class="lc-field-body">
                    <div class="vs-list vs-list-thin">
                      <draggable
                        class="ve-sortable vs-list-box"
                        group="SelectConf"
                        :animation="340"
                        :list="formConf.actions.buttonItems"
                      >
                        <div
                          v-for="item in formConf.actions.buttonItems"
                          :key="item.id"
                          class="ve-sortable-card"
                        >
                          <div class="vs-listitem">
                            <div
                              draggable="true"
                              class="ve-icon-button ve-icon-button-default vs-listitem-handler"
                            >
                              <svg-icon
                                class-name="ve-svgicon"
                                icon-class="vs-action-drag"
                              />
                            </div>
                            <div class="vs-listitem-body">
                              <ul class="vs-list-title">
                                <li
                                  class="vs-text-control"
                                  style="width: 100%;"
                                >
                                  <el-input
                                    v-model="item.name"
                                    :disabled="true"
                                    type="text"
                                    size="mini"
                                    class="ve-input"
                                  />
                                  <div class="engine-field-foot" />
                                </li>
                              </ul>
                            </div>
                            <div
                              class="vs-listitem-icon-actions"
                              style="width: 54px;"
                            >
                              <el-button
                                v-if="item.events"
                                type="text"
                                class="vs-list-icon"
                                @click="editButtonItem(item)"
                              ><i
                                class="el-icon-edit-outline"
                              /></el-button>
                              <el-button
                                type="text"
                                class="vs-list-icon"
                                @click="removeButtonItem(item)"
                              ><i
                                class="el-icon-delete"
                              /></el-button>
                            </div>
                          </div>
                        </div>
                      </draggable>
                      <div style="width: 100%;">
                        <el-dropdown
                          trigger="click"
                          @command="handleButtonCommand"
                        >
                          <el-button
                            type="text"
                            style="width: 100%;"
                          >添加操作项</el-button>
                          <el-dropdown-menu slot="dropdown">
                            <template v-if="entity.type === 'Edit'">
                              <el-dropdown-item
                                icon="el-icon-tickets"
                                command="ocr"
                              >添加“上传并识别发票”按钮</el-dropdown-item>
                            </template>
                            <el-dropdown-item
                              icon="el-icon-edit-outline"
                              command="custom"
                              divided
                            >添加自定义按钮</el-dropdown-item>
                          </el-dropdown-menu>
                        </el-dropdown>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              v-if="entity.isMobileLayout !== true"
              class="lc-field lc-accordion-field"
            >
              <div class="lc-field-head">
                <lc-field-label title="高级" :underline="true" />
              </div>
              <div class="lc-field-body">
                <template v-if="formConf.isReport === true">
                  <div class="lc-field lc-block-field">
                    <div class="lc-field-head">
                      <lc-field-label title="sql" tooltip="属性：sql" />
                    </div>
                    <div class="lc-field-body">
                      <sql-button
                        :form-conf="formConf"
                        :drawing-list="drawingList"
                        :active-data="null"
                        :form="entity.form"
                        :events="entity"
                        title="绑定SQL"
                        action-title="绑定SQL"
                        name="sqlData"
                      />
                    </div>
                  </div>
                  <div class="lc-field lc-block-field">
                    <div class="lc-field-head">
                      <lc-field-label
                        title="报表加载前"
                        tooltip="属性：events.beforeLoad"
                      />
                    </div>
                    <div class="lc-field-body">
                      <s-action-button
                        :form-conf="formConf"
                        :drawing-list="drawingList"
                        :active-data="null"
                        :form="entity.form"
                        title="报表加载前"
                        action-title="绑定动作"
                        name="beforeLoad"
                        :events="formConf.events"
                      />
                    </div>
                  </div>
                  <div class="lc-field lc-block-field">
                    <div class="lc-field-head">
                      <lc-field-label
                        title="报表加载后"
                        tooltip="属性：events.afterLoad"
                      />
                    </div>
                    <div class="lc-field-body">
                      <div class="vs-action">
                        <s-action-button
                          :form-conf="formConf"
                          :drawing-list="drawingList"
                          :active-data="null"
                          :form="entity.form"
                          title="报表加载后"
                          action-title="绑定动作"
                          name="afterLoad"
                          :events="formConf.events"
                        />
                      </div>
                    </div>
                  </div>
                </template>
                <template v-else-if="formConf.isForm === true">
                  <div class="lc-field lc-block-field">
                    <div class="lc-field-head">
                      <lc-field-label
                        title="表单加载前"
                        tooltip="属性：events.beforeLoad"
                      />
                    </div>
                    <div class="lc-field-body">
                      <s-action-button
                        :form-conf="formConf"
                        :drawing-list="drawingList"
                        :active-data="null"
                        :form="entity.form"
                        title="表单加载前"
                        action-title="绑定动作"
                        name="beforeLoad"
                        :events="formConf.events"
                      />
                    </div>
                  </div>
                  <div class="lc-field lc-block-field">
                    <div class="lc-field-head">
                      <lc-field-label
                        title="表单加载后"
                        tooltip="属性：events.afterLoad"
                      />
                    </div>
                    <div class="lc-field-body">
                      <s-action-button
                        :form-conf="formConf"
                        :drawing-list="drawingList"
                        :active-data="null"
                        :form="entity.form"
                        title="表单加载后"
                        action-title="绑定动作"
                        name="afterLoad"
                        :events="formConf.events"
                      />
                    </div>
                  </div>
                  <div class="lc-field lc-block-field">
                    <div class="lc-field-head">
                      <lc-field-label
                        title="表单提交前"
                        tooltip="属性：events.beforeSubmit"
                      />
                    </div>
                    <div class="lc-field-body">
                      <s-action-button
                        :form-conf="formConf"
                        :drawing-list="drawingList"
                        :active-data="null"
                        :form="entity.form"
                        title="表单提交前"
                        action-title="绑定动作"
                        name="beforeSubmit"
                        :events="formConf.events"
                      />
                    </div>
                  </div>
                  <div class="lc-field lc-block-field">
                    <div class="lc-field-head">
                      <lc-field-label
                        title="表单提交后"
                        tooltip="属性：events.afterSubmit"
                      />
                    </div>
                    <div class="lc-field-body">
                      <div class="vs-action">
                        <s-action-button
                          :form-conf="formConf"
                          :drawing-list="drawingList"
                          :active-data="null"
                          :form="entity.form"
                          title="表单提交后"
                          action-title="绑定动作"
                          name="afterSubmit"
                          :events="formConf.events"
                        />
                      </div>
                    </div>
                  </div>
                </template>
              </div>
            </div>
          </div>
        </el-scrollbar>
      </el-tab-pane>
      <el-tab-pane
        v-if="formConf && formConf.contentStyleProp"
        label="样式"
        name="style"
      >
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <s-page-style :style-prop="formConf.contentStyleProp" />
        </el-scrollbar>
      </el-tab-pane>
      <!--<el-tab-pane label="后台" name="style">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;"/>
      </el-tab-pane>-->
    </el-tabs>
    <CustomButtonModal
      v-if="addCustomVisible && currentButton.events"
      :visible.sync="addCustomVisible"
      :form-conf="formConf"
      :drawing-list="drawingList"
      :entity="entity"
      :form-code="entity.form.code"
      :button="currentButton"
      :is-edit="isEditButton"
      :disable-before="false"
      :disable-after="false"
      @change="onAddCustomButton"
    />
    <FormLayoutModal
      v-if="showLayoutModal"
      :visible.sync="showLayoutModal"
      :form-conf="formConf"
      :entity="entity"
      @change="layoutChange"
    />
  </div>
</template>
<script>
import draggable from "vuedraggable";
import { deepClone, isObject, nanoid, toggleClass } from "@/utils";
import FormLayoutModal from "./FormLayoutModal";
import SqlButton from "@/components/SFormDesign/design/rightarea/ui/SqlButton";
import CustomButtonModal from "@/components/SFormDesign/design/rightarea/form/CustomButtonModal";
import {
  defaultLayout,
  defaultActions
} from "@/components/SFormDesign/config/form/form";
import layoutFlowPng from "@/assets/design/layout/layout-flow.png";
import layoutBorderPng from "@/assets/design/layout/layout-border.png";

export default {
  name: "SFormProp",
  components: {
    draggable,
    SqlButton,
    FormLayoutModal,
    CustomButtonModal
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
      required: true,
      type: Object
    }
  },
  data() {
    return {
      isLoaded: false,
      activeTab: "prop",
      isHeaderVisible: false,
      showLayoutModal: false,
      layoutFlowPng,
      layoutBorderPng,

      addCustomVisible: false,
      currentButton: null,
      isEditButton: false
    };
  },
  mounted() {
    if (!this.formConf.layout) {
      this.$set(this.formConf, "layout", defaultLayout);
    }
    if (this.entity.type === "Edit" && !this.formConf.actions) {
      this.$set(this.formConf, "actions", defaultActions);
    }
    this.isLoaded = true;
  },
  methods: {
    handleSetLayout($event) {
      this.showLayoutModal = true;
    },
    layoutChange(layout) {
      // 调整页面
      this.$set(this.formConf, "layout", this.layout);
    },
    columnsChange(val) {
      val = val >= 1 && val <= 4 ? val : 1;
      this.formConf.span = 24 / val;
    },
    editButtonItem(item) {
      this.currentButton = deepClone(item);
      this.addCustomVisible = true;
      this.isEditButton = true;
    },
    removeButtonItem(item) {
      const index = this.formConf.actions.buttonItems.findIndex(
        e => e.code === item.code
      );
      if (index > -1) {
        this.formConf.actions.buttonItems.splice(index, 1);
      }
    },
    handleButtonCommand(command) {
      if (isObject(command)) {
        const { code, name, icon } = command;
        this.onAddButton({ code, name, icon, isPermButton: true });
      } else {
        switch (command) {
          case "ocr":
            this.onAddButton({
              code: "btn_ocr_default",
              name: "上传并识别发票",
              icon: "el-icon-tickets",
              hasLoading: false,
              isOcr: true,
              ocrType: "bills_crop"
            });
            break;
          case "custom":
            this.currentButton = this.createCustomButton();
            this.addCustomVisible = true;
            this.isEditButton = false;
            break;
          default:
            break;
        }
      }
    },
    onAddButton(buttonData) {
      const button = { ...buttonData };
      const index = this.formConf.actions.buttonItems.findIndex(
        e => e.code === button.code
      );
      if (index === -1) {
        const btn = this.createStandardButton(button);
        this.formConf.actions.buttonItems.push(btn);
      }
    },
    createStandardButton(button) {
      const { code, name, icon } = button;
      const form = this.entity.form;
      return Object.assign(
        {},
        {
          name: name,
          code: code,
          icon: icon,
          type: "UI",
          apl_rtn: "Void",
          code_lang: "Javascript",
          isCustom: false,
          form: {
            id: form.id,
            code: form.code,
            name: form.name
          },
          events: {
            before: {},
            after: {},
            execute: {},
            jump: {}
          }
        },
        button
      );
    },
    createCustomButton() {
      const form = this.entity.form;
      return {
        name: "",
        code: `btn_${nanoid(8).toUpperCase()}`,
        icon: "el-icon-edit-outline",
        type: "UI",
        apl_rtn: "Void",
        code_lang: "Javascript",
        isCustom: true,
        form: {
          id: form.id,
          code: form.code,
          name: form.name
        },
        events: {
          before: {},
          after: {},
          execute: {},
          jump: {}
        }
      };
    },
    onAddCustomButton(item) {
      const index = this.formConf.actions.buttonItems.findIndex(
        e => e.code === item.code
      );
      if (index > -1) {
        this.formConf.actions.buttonItems.splice(index, 1, item);
      } else {
        this.formConf.actions.buttonItems.push(item);
      }
    },
    toggleClass($event) {
      toggleClass($event.currentTarget.parentElement, "lc-field-is-collapsed");
    }
  }
};
</script>
<style lang="less"></style>
