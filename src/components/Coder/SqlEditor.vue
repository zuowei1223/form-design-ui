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
import Editor from './sql';
import { format } from 'sql-formatter'

export default {
  name: 'SqlEditor',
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
      default: 'sql'
    }
  },
  data() {
    return {
      editor: null,
      codeStr: '',
      editorOptions: {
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
    this.codeStr = this.doFormat(this.code)
  },
  methods: {
    getValue() {
      this.codeStr = this.doFormat(this.codeStr)
      return this.codeStr
    },
    formatCode() {
      this.codeStr = this.doFormat(this.codeStr)
    },
    doFormat(code) {
      try {
        return format(code || '', { language: 'sql' })
      } catch (e) {
        // Empty
      }
      return code;
    },
    getEditor() {
      return this.editor
    },
    initEditor(editor) {
      const me = this
      me.editor = editor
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