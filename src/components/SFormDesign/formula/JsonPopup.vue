<template>
  <div class="ve-popup-content">
    <div class="ve-code-control vs-json-code-control ve-outline" style="width: 600px; height: 400px;">
      <span v-if="!monacoEditor" class="loading">编辑器初始化中...</span>
      <div ref="jsonCoder" class="react-monaco-editor-container" style="width: 100%;height: 100%" />
    </div>
  </div>
</template>
<script>
import loadBeautifier from "@/components/SFormDesign/packages/utils/loadBeautifier";
import { beautifierConf } from "@/components/SFormDesign/packages/utils";
import { initMonaco } from "@/components/SFormDesign/config/Monaco";

let beautifier;

export default {
  props: {
    value: {
      type: String,
      default: ""
    }
  },
  data() {
    return {
      jsonCode: "",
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
      this.$nextTick(() => {
        this.monacoEditor = this.monacoEditor || initMonaco(this.$refs.jsonCoder, 'json');
        this.jsonCode = beautifier.js(this.value || "", beautifierConf.js);
        this.monacoEditor.setValue(this.jsonCode);
        this.monacoEditor.onDidChangeModelContent(e => {
          this.jsonCode = this.monacoEditor.getValue();
          this.$emit('update:value', this.jsonCode);
        });
      });
    }
  }
}
</script>
<style lang="less">
  .ve-code-control {
    &.ve-outline {
      border: 1px solid var(--color-field-border, rgba(31, 56, 88, .3)) !important;
    }
  }
</style>
