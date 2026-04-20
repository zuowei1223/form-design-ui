<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    custom-class="engine-uxcore-dialog action-dialog"
    top="0"
    v-on="$listeners"
    @opened="onOpened"
    @close="onClose"
  >
    <div slot="title" class="engine-uxcore-dialog-header">
      <div class="engine-uxcore-dialog-title">{{ title }}</div>
    </div>
    <div class="engine-uxcore-dialog-content">
      <div class="engine-uxcore-dialog-body">
        <div class="ve-action-setting">
          <div class="ve-action-setting-selector">
            <div class="ve-action-setting-title">响应动作</div>
            <div class="ve-action-setting-selector-inner">
              <ul class="ve-action-setting-selector-category ve-action-setting-ul">
                <li :class="{active : actionProp.actionScope === 'page'}" @click="changeActionScope('page')">页面 JS
                  <div v-if="actionProp.actionScope === 'page'" class="ve-icon-button ve-icon-button-default active">
                    <svg-icon icon-class="action-selected" class-name="ve-svgicon" />
                  </div>
                </li>
                <li :class="{active : actionProp.actionScope === 'custom'}" @click="changeActionScope('custom')">自定义动作
                  <div v-if="actionProp.actionScope === 'custom'" class="ve-icon-button ve-icon-button-default active">
                    <svg-icon icon-class="action-selected" class-name="ve-svgicon" />
                  </div>
                </li>
              </ul>
              <div class="vs-code-actions-items-container">
                <ul class="vs-code-actions-items ve-action-setting-ul">
                  <li
                    :class="{active : actionProp.actionName === 'addNewAction'}"
                    @click="changeActionName('addNewAction')"
                  >添加新动作
                    <div v-if="actionProp.actionName === 'addNewAction'" class="ve-icon-button ve-icon-button-default active">
                      <svg-icon icon-class="action-selected" class-name="ve-svgicon" />
                    </div>
                  </li>
                  <template v-if="actionProp.actionScope === 'page'">
                    <li
                      v-for="item in pageActionList"
                      :key="item.name"
                      :class="{active : actionProp.actionName === item.name}"
                      @click="changeActionName(item.name)"
                    >{{ item.name }}
                      <div v-if="actionProp.actionName === item.name" class="ve-icon-button ve-icon-button-default active">
                        <svg-icon icon-class="action-selected" class-name="ve-svgicon" />
                      </div>
                    </li>
                  </template>
                </ul>
              </div>
            </div>
          </div>
          <div class="ve-action-setting-config">
            <template v-if="showCodeEditor">
              <div class="ve-action-setting-code">
                <div class="ve-action-setting-title">动作编写
                  <div class="ve-icon-button ve-icon-button-default ve-action-setting-title-icon">
                    <svg-icon icon-class="action-tips" class-name="ve-svgicon" />
                  </div>
                </div>
                <div class="ve-code-control ve-outline" style="width: 600px; height: 394px;">
                  <span v-if="!monacoEditor" class="loading">编辑器初始化中...</span>
                  <div ref="jsCoder" class="react-monaco-editor-container" style="width: 100%;height:100%;" />
                </div>
                <p class="ve-action-setting-error" />
              </div>
            </template>
            <template v-if="!showCodeEditor">
              <template v-if="showNewActionForm">
                <div class="ve-action-setting-newAction">
                  <div class="ve-action-setting-title">动作名称</div>
                  <el-form ref="newActionForm" :model="newActionForm" :rules="newActionFormRules">
                    <el-form-item prop="name">
                      <el-input v-model="newActionForm.name" />
                    </el-form-item>
                    <span class="engine-uxcore-form-message-content">点击 确定 之后将在动作面板中创建一个该名称的新动作</span>
                  </el-form>
                </div>
              </template>
              <div class="ve-action-setting-title">参数设置
                <div class="ve-icon-button ve-icon-button-default ve-action-setting-title-icon">
                  <svg-icon icon-class="action-tips" class-name="ve-svgicon" />
                </div>
              </div>
              <div class="ve-action-setting-param-disabled" :style="{width: '600px',height: (showNewActionForm ? '301px' : '394px')}">暂不支持参数设置</div>
              <p class="ve-action-setting-error" />
            </template>
          </div>
        </div>
      </div>
      <div class="engine-uxcore-dialog-footer">
        <button type="button" class="engine-uxcore-button engine-uxcore-button-secondary engine-uxcore-button-sm" @click="onClose">取消</button>
        <button type="button" class="engine-uxcore-button engine-uxcore-button-primary engine-uxcore-button-sm" @click="onConfirm">确定</button>
      </div>
    </div>
    <div tabindex="0" style="width: 0px; height: 0px; overflow: hidden;">sentinel</div>
  </el-dialog>
</template>
<script>
import loadBeautifier from "@/components/SFormDesign/packages/utils/loadBeautifier";
import { beautifierConf } from "@/components/SFormDesign/packages/utils";
import { initMonaco } from "@/components/SFormDesign/config/Monaco";
import { getDefaultActionCode } from "@/components/SFormDesign/config/PageAction";

let beautifier;

export default {
  props: {
    formConf: {
      required: true,
      type: Object
    },
    activeData: {
      type: Object,
      default: null
    },
    actionProp: {
      type: Object,
      required: true
    },
    title: {
      type: String,
      default: "编辑动作代码"
    }
  },
  data() {
    const nameValidator = (rule, value, callback) => {
      if (!value || !(value.trim())) {
        callback(new Error('请输入动作名称'));
      } else {
        const existIndex = this.pageActionList.findIndex(item => item.name === value);
        if (existIndex > -1) {
          callback(new Error('动作名称已存在'));
        } else {
          callback();
        }
      }
    };
    return {
      jsCode: "",
      monacoEditor: null,
      newActionForm: {
        name: ""
      },
      newActionFormRules: {
        name: [
          {
            validator: nameValidator, trigger: ['blur', 'change']
          }
        ]
      }
    }
  },
  computed: {
    showCodeEditor() {
      return this.actionProp.actionScope === 'custom' && this.actionProp.actionName === 'addNewAction';
    },
    showNewActionForm() {
      return this.actionProp.actionScope === 'page' && this.actionProp.actionName === 'addNewAction';
    },
    pageActionList() {
      return this.formConf.pageJs.exportNames.filter(item => item.type === "function");
    }
  },
  mounted() {
    loadBeautifier(btf => {
      beautifier = btf;
      if (this.showCodeEditor) {
        this.initMonacoEditor();
      }
    });
    this.newActionForm.name = this.actionProp.name;
  },
  methods: {
    initMonacoEditor() {
      if (this.showCodeEditor) {
        this.$nextTick(() => {
          const editor = this.monacoEditor = this.monacoEditor || initMonaco(this.$refs.jsCoder, 'javascript');
          this.jsCode = beautifier.js(this.actionProp.code || "", beautifierConf.js);
          editor.setValue(this.jsCode);
          editor.onDidChangeModelContent(e => {
            this.jsCode = editor.getValue();
          });
        });
      }
    },
    changeActionScope(actionScope) {
      this.actionProp.actionScope = actionScope;
      if (this.actionProp.actionScope === 'custom') {
        this.actionProp.actionName = 'addNewAction';
      }
      if (this.showCodeEditor) {
        this.initMonacoEditor();
      } else {
        if (this.monacoEditor !== null) {
          this.monacoEditor.dispose();
          this.monacoEditor = null;
        }
      }
    },
    changeActionName(actionName) {
      this.actionProp.actionName = actionName;
      if (this.showCodeEditor) {
        this.initMonacoEditor();
      } else {
        if (this.monacoEditor !== null) {
          this.monacoEditor.dispose();
          this.monacoEditor = null;
        }
      }
    },
    onOpened() {
      if (this.showCodeEditor) {
        this.initMonacoEditor();
      }
      this.newActionForm.name = this.actionProp.name;
    },
    onConfirm() {
      if (this.showCodeEditor) {
        this.$emit('confirm', this.actionProp);
        this.onClose();
      } else {
        if (this.showNewActionForm) {
          this.$refs["newActionForm"].validate((valid) => {
            if (valid) {
              const name = this.newActionForm.name;
              this.actionProp.actionName = this.newActionForm.name;
              this.formConf.pageJs.exportNames.push({
                type: "function",
                name: name,
                description: ""
              });
              const code = getDefaultActionCode(this.actionProp.name);
              this.formConf.pageJs.code += `\nexport ${code};`
              this.$emit('confirm', this.actionProp);
              this.onClose();
            }
          });
        } else {
          this.$emit('confirm', this.actionProp);
          this.onClose();
        }
      }
    },
    onClose() {
      this.jsCode = null;
      if (this.monacoEditor !== null) {
        this.monacoEditor.dispose();
        this.monacoEditor = null;
      }
      this.$emit('update:visible', false);
    }
  }
}
</script>
<style lang="less">
  .action-dialog {
    .engine-uxcore-dialog-content {
      position: relative;
      background-color: #fff;
      box-shadow: 0 4px 15px 0 rgb(0 0 0 / 15%);
      outline: 0;
      border-radius: 6px;
      overflow: hidden;

      .engine-uxcore-dialog-body {
        padding: 16px 24px;
        font-size: 12px;
        line-height: 1.5;

        .ve-action-setting {
          display: flex;
          width: 884px;

          .ve-action-setting-newAction {
            margin-bottom: 16px;
          }

          .ve-action-setting-title {
            font-weight: 700;
            margin-bottom: 8px;
            color: rgba(0, 0, 0, .8);
            display: flex;
            align-items: center;
          }

          .ve-action-setting-selector {
            width: 270px;
            flex-grow: 0;
            flex-shrink: 0;

            .ve-action-setting-selector-inner {
              display: flex;
              border: 1px solid rgba(31, 56, 88, .3);
              border-radius: 3px;
              height: calc(100% - 28px);

              .ve-icon-button {
                &.active {
                  position: absolute;
                  right: 12px;
                  top: 0;
                  height: 28px;
                  color: var(--color-brand, #006cff);
                }
              }

              .ve-action-setting-selector-category {
                width: 110px;
                flex-shrink: 0;
                flex-grow: 0;
                border-right: 1px solid rgba(31, 56, 88, .2);
              }

              .vs-code-actions-items-container {
                width: 157px;

                .vs-code-actions-items {
                  overflow-y: auto;
                  overflow-x: hidden;
                  height: 394px;
                }

              }
            }
          }

          .ve-action-setting-config {
            margin-left: 12px;
            flex-grow: 1;
            min-height: 422px;

            .ve-action-setting-title {
              font-weight: 700;
              margin-bottom: 8px;
              color: rgba(0, 0, 0, .8);
              display: flex;
              align-items: center;
            }
          }

          .engine-uxcore-form-tips {
            padding-top: 4px;
            font-size: 12px;
            color: rgba(31, 56, 88, 0.4);
          }
        }
      }

      .ve-code-control {
        position: relative;
        box-sizing: content-box;
        border-radius: 3px;
        min-height: 150px;
        overflow: hidden;

        &.ve-outline {
          border: 1px solid var(--color-field-border, rgba(31, 56, 88, .3)) !important;
        }

        .loading {
          position: absolute;
          width: 600px;
          text-align: center;
          top: 47%;
          color: var(--color-text, rgba(0, 0, 0, 0.6));
          background-color: transparent;
        }
      }

      .ve-action-setting-error {
        position: absolute;
        color: red;
        margin-top: 2px;
      }

      .ve-action-setting-ul {
        li {
          height: 28px;
          line-height: 28px;
          padding: 0 30px 0 12px;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;

          &.active {
            background: rgba(31, 56, 88, .06);
          }
        }
      }
    }

    .ve-action-setting-param-disabled {
      display: flex;
      align-items: center;
      justify-content: center;
      color: #999;
      border: 1px solid rgba(31, 56, 88, .3);
      border-radius: 3px;
    }
  }
</style>
