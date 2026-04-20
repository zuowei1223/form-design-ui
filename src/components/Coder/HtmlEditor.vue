<template>
  <div class="codeEditBox">
    <editor
      ref="codeEditor"
      v-model="codeStr"
      :options="editorOptions"
      @init="initEditor"
    />
  </div>
</template>
<script>
import Editor from './html';
import loadBeautifier from "@/components/SFormDesign/packages/utils/loadBeautifier";

export default {
  name: 'HtmlEditor',
  components: {
    Editor
  },
  props: {
    code: {
      type: String,
      default: ''
    },
    lang: {
      type: String,
      default: 'html'
    }
  },
  data() {
    return {
      editor: null,
      codeStr: '',
      editorOptions: {
        useWorker: false,
        // 设置代码编辑器的样式
        enableBasicAutocompletion: true, // 启用基本自动完成
        enableSnippets: true, // 启用代码段
        enableLiveAutocompletion: true, // 启用实时自动完成
        tabSize: 2, // 标签大小
        fontSize: 14, // 设置字号
        showPrintMargin: false // 去除编辑器里的竖线
      }
    };
  },
  mounted() {
  },
  methods: {
    getValue() {
      this.codeStr = this.codeStr || ''
      return this.codeStr
    },
    formatCode() {
      this.getValue()
    },
    getEditor() {
      return this.editor
    },
    initEditor(editor) {
      const me = this
      me.editor = editor
      loadBeautifier(btf => {
        this.codeStr = me.code || ''
        me.editor.setValue(this.codeStr)
      })
    }
  }
}
</script>
<style scoped>
.codeEditBox {
  width: 100%;
  height: 100%;
  border: 1px solid #dcdee2;
}
</style>