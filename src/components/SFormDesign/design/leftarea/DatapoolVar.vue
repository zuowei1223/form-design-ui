<template>
  <transition name="el-drawer-fade" @enter="onOpened">
    <div v-if="visible" class="engine-datapool-form-wrap engine-datapool-form-wrap-add">
      <div class="engine-datapool-form-wrap-title">
        <div>{{ header }}</div>
        <div class="engine-datapool-form-button-group">
          <!--<el-button type="primary" size="mini" @click="onConfirm">保存</el-button>
          <el-button type="default" size="mini" @click="onClose">关闭</el-button>-->
          <div class="ve-icon-button ve-icon-button-default">
            <svg-icon class-name="ve-icon-button ve-icon-button-default" icon-class="lt-close" @click="onClose" />
          </div>
        </div>
      </div>
      <div class="engine-datapool-form-wrap-content">
        <div class="engine-datapool-value-form engine-datapool-form">
          <div class="ve-field ve-inline-field">
            <div class="ve-field-head"><span class="ve-field-title"><b class="ve-word">名</b><b class="ve-word">称</b></span></div>
            <div class="ve-field-body">
              <div class="ve-text-control">
                <el-input v-model="editingItem.name" class="ve-input" type="text" size="mini" placeholder="只能包含数字字母及下划线" />
              </div>
            </div>
            <div class="engine-field-foot" />
          </div>
          <div class="ve-field ve-inline-field">
            <div class="ve-field-head"><span class="ve-field-title"><b class="ve-word">描</b><b class="ve-word">述</b></span></div>
            <div class="ve-field-body">
              <div class="ve-text-control">
                <el-input v-model="editingItem.description" class="ve-input" type="text" size="mini" placeholder="请输入描述信息" />
              </div>
            </div>
            <div class="engine-field-foot" />
          </div>
          <div class="ve-field ve-block-field">
            <div class="ve-field-head"><span class="ve-field-title">数据</span></div>
            <div class="ve-field-body">
              <div>
                <p class="engine-datapool-value-form-example">
                  <svg-icon class-name="ve-svgicon engine-datapool-value-form-example-icon" icon-class="lt-info" />
                  输入框内默认支持变量，写法和 JS 写法完全一致。
                  <a class="engine-datapool-value-form-example-a" @click="showExample=!showExample">查看示例</a>
                </p>
                <div v-show="showExample" class="engine-datapool-value-form-example-content"><p>字符串: "string"</p>
                  <p>数字: 123</p>
                  <p>布尔值: true / false</p>
                  <p>对象: {"name": "gaokai"}</p>
                  <p>数组: ["1", "2"]</p>
                  <p>空值: null</p>
                </div>
              </div>
              <div class="ve-code-control ve-outline" style="height: 300px;">
                <span v-if="!isLoaded" class="loading">编辑器初始化中...</span>
                <div ref="jsonCoder" class="react-monaco-editor-container" style="width: 100%;height: 100%;" />
              </div>
            </div>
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

let beautifier;

export default {
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    editingItem: {
      required: true,
      type: Object
    },
    formConf: {
      required: true,
      type: Object
    },
    drawingList: {
      required: true,
      type: Array
    },
    crudAction: {
      type: String,
      default: 'add'
    }
  },
  data() {
    return {
      isLoaded: false,
      showExample: false,
      monacoEditor: null
    }
  },
  computed: {
    header() {
      return this.crudAction === 'add' ? '添加数据源' : '编辑数据源'
    }
  },
  mounted() {
    loadBeautifier(btf => {
      beautifier = btf;
      this.initMonacoEditor();
    });
  },
  beforeDestroy() {
    this.monacoEditor = null;
  },
  methods: {
    initMonacoEditor() {
      this.isLoaded = false;
      this.monacoEditor = this.monacoEditor || initMonaco(this.$refs.jsonCoder, "json", {
        lineNumbers: false
      });
      this.setMonacoValue();
      this.monacoEditor.onDidChangeModelContent(e => {
        this.editingItem.data = this.monacoEditor.getValue();
      });
      this.isLoaded = true;
    },
    setMonacoValue() {
      const codeStr = beautifier.js(this.editingItem.data, beautifierConf.js);
      this.monacoEditor.setValue(codeStr);
    },
    onOpened() {
      this.initMonacoEditor();
    },
    onClose() {
      this.monacoEditor = null;
      this.$emit('update:visible', false) // 触发 input 事件，并传入新值
    }
  }
}
</script>
<style lang="scss">
  .engine-datapool {
    .engine-datapool-form-wrap {
      padding-top: 44px;
      flex: 1;
      height: 100%;
      box-sizing: border-box;
      border-right: 1px solid var(--color-line-normal, rgba(31, 56, 88, 0.1));
      overflow: auto;
      vertical-align: top;
      font-size: 12px;

      .engine-datapool-form-wrap-title {
        display: flex;
        justify-content: space-between;
        line-height: 44px;
        padding: 0 12px;
        position: absolute;
        top: 0px;
        width: 409px;
        background: #F6F7F8;
        font-size: 14px;
        z-index: 10;
      }

      .engine-datapool-form-wrap-content {
        width: 100%;
        height: 100%;
        box-sizing: border-box;
        overflow-y: auto;
      }

      .ve-field.ve-block-field .ve-field-body {
        margin: 10px;

        h6, p {
          font-size: 12px;
          line-height: 20px;
        }

        .engine-datapool-value-form-example-a {
          color: #3C99D8;
        }

        .engine-datapool-value-form-example {
          display: inline-flex;
          align-items: center;

          .svg-icon {
            height: 16px;
            width: 16px;
          }
        }
      }
    }
  }
</style>
