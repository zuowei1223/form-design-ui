<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    custom-class="engine-uxcore-dialog vs-formula-dialog"
    top="0"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="engine-uxcore-dialog-header">
      <div class="engine-uxcore-dialog-title">公式编辑</div>
      <div class="vs-formula-subtitle">使用数学运算符编辑公式</div>
    </div>
    <div class="engine-uxcore-dialog-content">
      <div class="engine-uxcore-dialog-body">
        <div class="vs-formula-pane">
          <div class="ve-formula-control vs-formula-editor">
            <div class="formula-pane-main">
              <div class="formula-pane-top">
                <div class="formula-pane formula-pane-editor">
                  <p class="formula-pane-title">客户编码<span class="formula-pane-subtitle">=</span></p>
                  <div class="formula-pane-content">
                    <div class="formula-editor">
                      <textarea ref="textarea" autocomplete="off" style="height: 179px; display:none;" />
                      <textarea class="formula-editor-paster" /></div>
                  </div>
                </div>
              </div>
              <div class="formula-pane-bottom">
                <div class="formula-pane formula-pane-vars ">
                  <p class="formula-pane-title"><span class="formula-pane-title-text">当前表单字段</span></p>
                  <div class="formula-pane-search">
                    <el-input v-model="formItemFilter" size="mini" placeholder="查询">
                      <i slot="suffix" class="el-input__icon el-icon-search" />
                    </el-input>
                  </div>
                  <div class="formula-pane-content">
                    <div v-for="item in formItemList" :key="item.name" class="formula-pane-item-var" @click="formItemClick(item)">
                      <a class="formula-var-item" :title="item.label">
                        <span class="formula-var-title">{{ item.label }}</span>
                        <div :class="['formula-var-capsule', formItemTypeClass(item)]">{{ item.typeLabel }}</div>
                      </a>
                    </div>
                  </div>
                </div>
                <div class="formula-pane formula-pane-func">
                  <p class="formula-pane-title">函数列表</p>
                  <div class="formula-pane-search">
                    <el-input v-model="funcItemFilter" size="mini" placeholder="查询">
                      <i slot="suffix" class="el-input__icon el-icon-search" />
                    </el-input>
                  </div>
                  <ul class="formula-pane-content">
                    <div v-for="(group, groupIndex) in functionList" :key="group.group" class="function-pane-var">
                      <div class="function-pane-var-clear" @click="funcPaneClick(group)">
                        <span :ref="'function-pane-var-' + group.group" :class="['function-pane-var-arrow', {'list-hide' : groupIndex > 0}]"><b /></span>
                        <p class="function-pane-var-type">{{ group.title }}</p>
                      </div>
                      <ul :ref="'function-pane-var-list-' + group.group" :class="['function-pane-var-list', {'list-hide' : groupIndex > 0}]">
                        <li
                          v-for="item in group.items"
                          :key="item.name"
                          class="function-pane-var-func"
                          @mouseover="funcItemOver(item)"
                          @click="funcItemClick(item)"
                        >{{ item.name }}
                        </li>
                      </ul>
                    </div>
                  </ul>
                </div>
                <div class="formula-pane formula-pane-desc">
                  <div v-if="currentOverFunc" class="formula-desc">
                    <div class="formula-pane-title">{{ currentOverFunc.name }}</div>
                    <ul class="formula-desc-wrapper">
                      <li><span class="formula-name">{{ currentOverFunc.name }}</span>函数</li>
                      <li>用法：<span><span class="formula-name">{{ currentOverFunc.name }}</span>(文本)</span></li>
                      <li>示例：<span><span class="formula-name">{{ currentOverFunc.name }}</span>(<span class="formula-field">参数</span>)</span></li>
                      <!--<li><a href="#" target="_blank" class="formula-desc-link">了解详情</a></li>-->
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <el-form v-if="usage==='validator'" size="mini" label-width="160px" label-position="right" style="padding-top: 10px;" class="vs-form-validator">
            <el-form-item label="当满足公式时，阻断提交">
              <el-checkbox v-model="validatorConf.blockSubmit" />
            </el-form-item>
            <el-form-item v-if="validatorConf.blockSubmit===true" label="阻断提交时的提示文字">
              <el-input v-model="validatorConf.blockMessage" placeholder="" />
            </el-form-item>
          </el-form>
          <div class="clear" />
        </div>
      </div>
      <div class="clearfix" />
      <div class="engine-uxcore-dialog-footer">
        <button type="button" class="engine-uxcore-button engine-uxcore-button-secondary engine-uxcore-button-sm" @click="onClose">取消</button>
        <button type="button" class="engine-uxcore-button engine-uxcore-button-primary engine-uxcore-button-sm" @click="onConfirm">确定</button>
      </div>
    </div>
    <div class="clearfix" />
  </el-dialog>
</template>
<script>
import { createCodemirro } from "./_code-mirror";
import { deepClone, toggleClass } from "@/utils";
import { getFunctions } from "@/components/SFormDesign/config/formula/Functions";

export default {
  name: 'FormulaModal',
  props: {
    formConf: {
      required: true,
      type: Object
    },
    value: {
      type: String,
      default: ''
    },
    usage: {
      type: String,
      default: 'calc'
    }
  },
  data() {
    return {
      codeEditor: null,
      codeEditorOptions: {},
      currentOverFunc: null,
      formItemFilter: '',
      funcItemFilter: '',
      allFieldList: [],
      functionList: [],
      validatorConf: {
        blockSubmit: false,
        blockMessage: ''
      }
    }
  },
  computed: {
    formItemList() {
      const val = this.formItemFilter ? this.formItemFilter.toLowerCase() : null
      if (val) {
        this.currentFormItemList = this.allFieldList.filter(item => {
          return item.name.toLowerCase().indexOf(val) > -1 || item.label.indexOf(val) > -1;
        });
      } else {
        this.currentFormItemList = this.allFieldList;
      }
    }
  },
  watch: {
    'funcItemFilter': {
      handler(val) {
        if (val) {
          val = val.toLowerCase();
          const funcList = deepClone(getFunctions(this.usage));
          this.functionList = funcList.filter(group => {
            group.items = group.items.filter(item => item.name.toLowerCase().indexOf(val) > -1);
            return group.items && group.items.length > 0;
          })
        } else {
          this.functionList = deepClone(getFunctions(this.usage));
        }
      }
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      this.functionList = [];
      this.codeEditor = null;
      this.functionList = deepClone(getFunctions(this.usage));
      this.$nextTick(() => {
        createCodemirro(this.$refs.textarea, this.currentFormItemList).then((res) => {
          this.codeEditor = res.editor;
          this.codeEditorOptions = res.options;
          // 设置初始值
          this.codeEditor.setValue(this.value || "");
        })
      })
    },
    funcPaneClick(group) {
      // toggle class
      const refPane = this.$refs['function-pane-var-' + group.group];
      const refPaneList = this.$refs['function-pane-var-list-' + group.group];
      refPane && refPane[0] && toggleClass(refPane[0], 'list-hide');
      refPaneList && refPaneList[0] && toggleClass(refPaneList[0], 'list-hide');
    },
    funcItemOver(item) {
      this.currentOverFunc = item;
    },
    formItemTypeClass(item) {
      let color = 'blue';
      switch (item.type) {
        case 'string':
          color = 'blue';
          break;
        case 'number':
          color = 'yellow';
          break;
        case 'date':
          color = 'green';
          break;
        case 'object':
          color = 'orange';
          break;
        case 'array':
          color = 'purple';
          break;
        default:
          color = 'blue';
          break;
      }
      return 'style-' + color;
    },
    formItemClick(item) {
      const value = "\u200b" + item.label + "\u200b";
      const pos = this.getPos();
      this.codeEditor.replaceRange(value, pos);
      this.codeEditor.focus();
    },
    funcItemClick(item) {
      const value = item.name + "()";
      const pos = this.getPos();
      this.codeEditor.replaceRange(value, pos);
      this.codeEditor.focus();
      const pos2 = this.codeEditor.getCursor();
      pos2.ch = pos2.ch - 1;
      this.codeEditor.setCursor(pos2);
    },
    getPos() {
      const pos1 = this.codeEditor.getCursor();
      const pos2 = {
        line: pos1.line,
        ch: pos1.ch
      };
      return pos2;
    },
    onClose() {
      this.functionList = [];
      this.codeEditor = null;
      this.$emit('update:visible', false);
    },
    onConfirm() {
      const me = this;
      const value = this.codeEditor.getValue();
      let formula = value;
      const tokens = this.codeEditor.getLineTokens(this.codeEditor.lineCount());
      if (tokens && tokens.length > 0) {
        tokens.forEach(tok => {
          if (tok && tok.type === "field field-value") {
            const item = me.codeEditorOptions.allFields[tok.string.trim()];
            if (item && item.name) {
              formula = formula.replace(tok.string.trim(), item.name);
            }
          }
        });
      }
      this.$emit('change', formula, value);
      this.$emit('update:visible', false);
    }
  }
}
</script>

<style lang="less">
  .CodeMirror {
    font-size: 12px;
    height: 100%;
  }

  .vs-formula-dialog {
    max-height: 100%;

    .engine-uxcore-dialog-body {
      padding: 0 16px 10px;
    }

    .vs-formula-subtitle {
      position: absolute;
      top: 23px;
      left: 100px;
      font-size: 12px;
      color: #91a1b7;
    }

    .ve-formula-control {
      .function-pane-var-type {
        float: left;
        padding: 5px;
        margin: 0 0 6px -4px;
        width: 105px;
        line-height: 1;
      }

      .formula-pane {
        height: 120px;
      }

      .formula-pane-bottom {
        .formula-pane {
          height: 260px;
        }
      }
    }

    .vs-form-validator {
      .el-form-item--mini.el-form-item {
        margin-bottom: 5px;
      }
    }
  }

  li.function-pane-var-func {
    white-space: nowrap;
  }
</style>
