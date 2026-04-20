<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    custom-class="engine-uxcore-dialog value-dialog"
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
        <span v-if="false" class="vs-variable-dialog-minimize">—</span>
        <div class="vs-variable-dialog-content">
          <div class="vs-variable-selector">
            <p class="vs-variable-title">变量列表</p>
            <div class="vs-variable-selector-inner">
              <ul class="vs-variable-selector-category vs-variable-selector-ul">
                <li v-for="item in dataTypeList" :key="item.name" :class="{'active': dataType === item.name}" @click="dataTypeClick(item)">{{ item.text }}</li>
              </ul>
              <div class="vs-variable-selector-items-container">
                <div class="ve-search-control">
                  <el-input v-model="searchItem" class="ve-input" placeholder="搜索" size="mini" suffix-icon="el-icon-search" />
                </div>
                <ul class="vs-variable-selector-items vs-variable-selector-ul">
                  <li v-for="item in dataTypeItemList" :key="item.name" :title="item.description || ''" @click="dataTypeItemClick(item)">{{ item.name }}</li>
                </ul>
              </div>
            </div>
          </div>
          <div class="vs-variable-content">
            <p class="vs-variable-title">变量</p>
            <div class="ve-code-control ve-outline" style="width: 416px;height: 174px;">
              <span v-if="!monacoEditor" class="loading">编辑器初始化中...</span>
              <div ref="jsCoder" class="react-monaco-editor-container" style="width: 100%;height: 100%;" />
            </div>
            <div class="vs-variable-content-desc">
              <p class="vs-variable-content-desc-title">用法</p>
              <div>
                <p>你可以通过点击左侧区域绑定变量或处理函数，当然你也可以在上方输入复杂的表达式。</p>
                输入框内默认支持变量，写法和 JS 写法完全一致。<br>
                <div style="padding-left: 10px;">
                  数据源: state.xxx<br>字符串: "string"<br>数字: 123<br>布尔值: true / false<br>对象: { name: "张三" }<br>数组: ["1", "2"]<br>空值: null
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="engine-uxcore-dialog-footer">
        <div class="vs-variable-dialog-footer">
          <button type="button" class="engine-uxcore-button engine-uxcore-button-primary vs-variable-dialog-footer-remove engine-uxcore-button-danger" @click="onRemoveBind">移除绑定
          </button>
          <button type="button" class="engine-uxcore-button engine-uxcore-button-secondary" @click="onClose">取消</button>
          <button type="button" class="engine-uxcore-button engine-uxcore-button-primary" @click="onConfirm">确定</button>
        </div>
      </div>
    </div>
    <div tabindex="0" style="width: 0px; height: 0px; overflow: hidden;">sentinel</div>
  </el-dialog>
</template>
<script>
import loadBeautifier from "@/components/SFormDesign/packages/utils/loadBeautifier";
import { beautifierConf } from "@/components/SFormDesign/packages/utils";
import { initMonaco } from "@/components/SFormDesign/config/Monaco";
import { debounce } from "@/utils";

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
    value: {
      type: String,
      default: ""
    },
    title: {
      type: String,
      default: "变量绑定"
    }
  },
  data() {
    return {
      valueCode: "",
      monacoEditor: null,
      searchItem: '',
      dataType: 'dataSource',
      dataTypeList: [
        {
          name: 'dataSource',
          text: '数据源'
        },
        {
          name: 'pageFunction',
          text: '自定义处理函数'
        },
        {
          name: 'sysFunction',
          text: '预处理函数'
        }
      ]
    }
  },
  computed: {
    dataTypeItemList() {
      const itemList = [];
      switch (this.dataType) {
        case "dataSource":
          (this.formConf.datapools || []).forEach(item => {
            itemList.push({
              name: item.name,
              usage: item.name,
              description: item.description
            });
          });
          break;
        case "pageFunction":
          (this.formConf.pageJs.exportNames || []).forEach(item => {
            if (item.type === 'function') {
              itemList.push({
                name: item.name,
                usage: item.name + '()',
                description: item.description || "调用页面JS函数"
              });
            }
          });
          break;
        case "sysFunction":
          itemList.push({
            name: 'utils.formatter',
            usage: 'utils.formatter(type, value, options)',
            description: '系统函数'
          });
          break;
      }
      if (this.searchItem) {
        return itemList.filter(item => item.name.indexOf(this.searchItem) > -1);
      }
      return itemList;
    }
  },
  mounted() {
    loadBeautifier(btf => {
      beautifier = btf;
    });
  },
  methods: {
    dataTypeClick(item) {
      this.dataType = item.name;
    },
    dataTypeItemClick(item) {
      if (this.monacoEditor) {
        let valueCode = this.valueCode.endsWith("\n") ? this.valueCode.substr(0, this.valueCode.length - 1) : this.valueCode;
        valueCode += item.usage;
        this.monacoEditor.setValue(this.valueCode = valueCode);
      }
    },
    initMonacoEditor() {
      const editor = this.monacoEditor = this.monacoEditor || initMonaco(this.$refs.jsCoder, 'javascript', {
        lineNumbers: false
      });
      this.valueCode = beautifier.js(this.value || "", beautifierConf.js);
      editor.setValue(this.valueCode);
      const me = this;
      editor.onDidChangeModelContent(debounce((e) => {
        me.valueCode = editor.getValue();
      }, 500, true));
    },
    onOpened() {
      this.initMonacoEditor();
    },
    onRemoveBind() {
      this.$emit("unbind");
      this.onClose();
    },
    onConfirm() {
      this.$emit("change", this.valueCode);
      this.onClose();
    },
    onClose() {
      this.monacoEditor = null;
      this.$emit('update:visible', false);
    }
  }
}
</script>

<style lang="less">
  .value-dialog {
    .vs-variable-dialog-minimize {
      position: absolute;
      top: 13px;
      right: 48px;
      font-size: 16px;
      color: rgba(31, 56, 88, 0.4);
      cursor: pointer;
    }

    .engine-uxcore-dialog-content {
      position: relative;
      background-color: #fff;
      box-shadow: 0 4px 15px 0 rgb(0 0 0 / 15%);
      outline: 0;
      border-radius: 6px;
      overflow: hidden;
    }

    .engine-uxcore-dialog-body {
      padding: 16px 24px 32px;
      font-size: 12px;
      line-height: 1.5;

      .vs-variable-dialog-content {
        display: flex;
        width: 700px;

        .vs-variable-selector {
          width: 270px;
          flex-grow: 0;
          flex-shrink: 0;

          .vs-variable-title {
            font-weight: bold;
            margin-bottom: 8px;
            color: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
          }

          .vs-variable-selector-inner {
            display: flex;
            border: 1px solid rgba(31, 56, 88, 0.3);
            border-radius: 3px;
            height: calc(100% - 28px);

            .vs-variable-selector-category {
              width: 110px;
              flex-shrink: 0;
              flex-grow: 0;
              border-right: 1px solid rgba(31, 56, 88, 0.2);

              &.vs-variable-selector-ul li {
                height: 28px;
                line-height: 28px;
                padding: 0 12px;
                cursor: pointer;
                position: relative;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;

                &.active {
                  background: rgba(31, 56, 88, 0.06);
                }
              }
            }

            .vs-variable-selector-items-container {
              width: 157px;

              .ve-search-control {
                border: 1px solid var(--color-field-border, rgba(31, 56, 88, 0.3));
                display: flex;
                margin: 10px;
                height: 30px;
                align-items: center;
                border-radius: 3px;

                .ve-input {
                  padding: 0px;

                  input {
                    border: 0px;
                  }
                }
              }

              .vs-variable-selector-items {
                overflow-y: auto;
                overflow-x: hidden;
                height: 270px;
              }

              .vs-variable-selector-ul {
                li {
                  height: 28px;
                  line-height: 28px;
                  padding: 0 12px;
                  cursor: pointer;
                  position: relative;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  white-space: nowrap;
                }
              }
            }
          }
        }

        .vs-variable-content {
          margin-left: 12px;
          flex-grow: 1;

          .vs-variable-title {
            font-weight: bold;
            margin-bottom: 8px;
            color: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
          }

          .vs-variable-content-desc {
            height: 150px;
            width: 100%;
            border: 1px solid rgba(31, 56, 88, 0.3);
            border-top: none;
            border-radius: 0 0 3px 3px;
            padding: 8px;
            overflow: auto;
            user-select: text;

            .vs-variable-content-desc-title {
              font-weight: bold;
              margin-bottom: 4px;
            }
          }
        }
      }
    }

    .engine-uxcore-dialog-footer {
      padding: 16px 16px 16px 24px;
      text-align: right;
      border-top: 1px solid rgba(31, 56, 88, 0.1);

      .vs-variable-dialog-footer {
        position: relative;

        .vs-variable-dialog-footer button {
          margin-right: 12px;
        }

        .vs-variable-dialog-footer-remove {
          position: absolute !important;
          left: 0;
        }

        .engine-uxcore-button-primary.engine-uxcore-button-danger {
          background: #F04631;
          border-color: #F04631;
        }

      }
    }

    .ve-search-control {
      border: 1px solid var(--color-field-border, rgba(31, 56, 88, 0.3));
      display: flex;
      margin: 10px;
      height: 30px;
      align-items: center;
      border-radius: 3px;

      .ve-input {
        box-sizing: border-box;
        padding: 5px;
        display: block;
        flex: 1;
        font-size: 12px;
        width: 100%;
        border: 0;
        margin: 0;
        background: transparent;
        color: var(--color-field-text, rgba(0, 0, 0, 0.6));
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
        width: 100%;
        text-align: center;
        top: 47%;
        color: var(--color-text, rgba(0, 0, 0, .6));
        background-color: transparent;
      }

      .react-monaco-editor-container {
        min-height: 150px;
        height: 100%;
        width: 100%;
        background: transparent;
      }
    }
  }
</style>
