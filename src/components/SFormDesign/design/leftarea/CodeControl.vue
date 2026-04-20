<template>
  <transition name="el-drawer-fade" @after-enter="onOpened">
    <div v-show="visible" class="lc-left-float-pane lc-area-visible" style="width: 600px;">
      <div class="lc-panel">
        <div class="ve-action-pane">
          <div style="height: 100%;">
            <div class="ve-action-pane-actions" style="z-index: 20000;">
              <div class="ve-action-pane-help" />
              <div class="ve-action-pane-calculate-refs">
                <div class="ve-icon-button ve-icon-button-default">
                  <svg-icon icon-class="lt-script" />
                  <span class="ve-icon-contents" @click="resetCounter">重置引用计数</span></div>
              </div>
              <div>
                <div class="ve-icon-button ve-icon-button-default" @click="onClose">
                  <svg-icon icon-class="lt-close" />
                </div>
              </div>
            </div>
            <el-tabs v-model="activeTab" :stretch="true" class="action-tabs" aria-setsize="mini">
              <el-tab-pane label="页面 JS" name="jsPage" style="height: 100%;">
                <div ref="jsCoder" class="ve-code-control ve-action-manaco-editor" style="width: 100%;height: 100%;overflow: hidden;">
                  <span v-if="!monacoEditor" class="loading">编辑器初始化中...</span>
                </div>
              </el-tab-pane>
            </el-tabs>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>
<script>
import loadBeautifier from "@/components/SFormDesign/packages/utils/loadBeautifier";
import { beautifierConf } from "@/components/SFormDesign/packages/utils";
import { initMonaco } from "@/components/SFormDesign/config/Monaco";
// 修复：实现本地 debounce 函数
function debounce(func, wait, immediate) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      timeout = null;
      if (!immediate) func(...args);
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func(...args);
  };
}
import { parse } from "@babel/parser";

let beautifier;

export default {
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    formConf: {
      type: Object,
      default: null
    },
    drawingList: {
      required: true,
      type: Array
    }
  },
  data() {
    return {
      activeTab: 'jsPage',
      monacoEditor: null
    }
  },
  mounted() {
    loadBeautifier(btf => {
      beautifier = btf;
      this.initMonacoEditor();
    });
  },
  methods: {
    initMonacoEditor() {
      const me = this;
      const editor = me.monacoEditor = me.monacoEditor || initMonaco(me.$refs.jsCoder);
      const codeStr = beautifier.js(me.formConf.pageJs.code || "", beautifierConf.js);
      editor.setValue(codeStr);
      editor.onDidChangeModelContent(debounce(function(e) {
        me.formConf.pageJs.code = editor.getValue();
        try {
          const ast = parse(me.formConf.pageJs.code, { sourceType: 'module' });
          const astBody = ast.program.body;
          if (astBody && astBody.length > 0) {
            me.formConf.pageJs.exportNames = [];
            astBody.forEach(_dec => {
              if (_dec.type === "ExportNamedDeclaration") {
                switch (_dec.declaration.type) {
                  case "FunctionDeclaration":
                    me.formConf.pageJs.exportNames.push({
                      name: _dec.declaration.id.name,
                      type: "function"
                    });
                    break;
                  case "VariableDeclaration":
                    _dec.declaration.declarations.forEach(varItem => {
                      me.formConf.pageJs.exportNames.push({
                        name: varItem.id.name,
                        type: "variable"
                      });
                    });
                    break;
                  default:
                    break;
                }
              }
            });
          }
          // console.log(me.formConf.pageJs.exportNames);
        } catch (e) {
          console.log(e);
        }
      }, 500, true));
    },
    onOpened() {
      this.initMonacoEditor();
    },
    onClose() {
      this.$emit('update:visible', false); // 触发 input 事件，并传入新值
    },
    resetCounter() {
    }
  }
}
</script>
<style lang="less">
  .ve-action-pane {
    height: 100%;
    overflow: hidden;
    background: #fff;
    border-top: 1px solid var(--color-line-darken, rgba(31, 56, 88, 0.1));

    .ve-action-pane-actions {
      position: absolute;
      right: 8px;
      top: 9px;
      display: flex;
      align-items: center;

      .ve-action-pane-help {
        border-right: 1px solid var(--color-line-darken, rgba(31, 56, 88, 0.1));
        margin-right: 10px;
        padding-right: 10px;
        font-size: 12px;
      }

      .ve-action-pane-calculate-refs {
        margin-right: 10px;
      }
    }

    .action-tabs {
      height: 100%;

      .el-tabs__header {
        background: var(--color-block-background-shallow, rgba(31, 56, 88, 0.06));
        border-bottom: 1px solid var(--color-line-normal, rgba(31, 56, 88, 0.1));
        height: 32px;
      }

      .el-tabs__active-bar {
        min-width: 120px;
        border-bottom: 1px solid var(--color-brand, #006cff);
      }

      .el-tabs__item {
        min-width: 120px;
        text-align: center;
        padding: 10px 15px;
        text-align: center;
        cursor: pointer;
        font-size: 12px;
        height: auto;
        line-height: 15px;
      }

      .el-tabs__content {
        height: calc(100% - 48px);
      }
    }
  }

  .ve-code-control {
    .loading {
      position: absolute;
      width: 100%;
      text-align: center;
      top: 47%;
      color: var(--color-text, rgba(0, 0, 0, .6));
      background-color: transparent;
    }

    .ve-action-manaco-editor {
      font-size: 12px;
    }
  }
</style>
