<template>
  <el-popover
    v-model="popupVisible"
    placement="left-start"
    trigger="click"
    :show="onOpened"
    :after-enter="onOpened"
    popper-class="ve-popup ve-align-left ve-visible-normal ve-popup-custom"
  >
    <div class="ve-icon-button ve-icon-button-default ve-popup-close" @click="popupVisible=false">
      <svg-icon icon-class="lt-close" class-name="ve-svgicon" />
    </div>
    <div class="ve-popup-content">
      <div class="vs-rule-editor" style="width: 348px;">
        <div class="ve-field ve-inline-field">
          <div class="ve-field-head"><span class="ve-field-title"><b class="ve-word">启</b><b class="ve-word">用</b></span></div>
          <div class="ve-field-body">
            <div class="ve-bool-control">
              <el-switch v-model="activeData.__validator__.custom.enabled" />
            </div>
          </div>
          <div class="engine-field-foot" />
        </div>
        <div class="ve-field ve-block-field">
          <div class="ve-field-head">
            <span class="ve-field-title">自定义函数</span>
          </div>
          <div class="ve-field-body" style="width: 100%;">
            <div class="ve-code-control ve-outline">
              <span v-if="!monacoEditor" class="loading">编辑器初始化中...</span>
              <div ref="jsCoder" class="react-monaco-editor-container" style="width: 100%;height:152px;" />
            </div>
          </div>
        </div>
        <div class="ve-field ve-inline-field">
          <div class="ve-field-head">
            <span class="ve-field-title"><b class="ve-word">错</b><b class="ve-word">误</b><b class="ve-word">提</b><b class="ve-word">示</b></span>
          </div>
          <div class="ve-field-body">
            <div class="ve-text-control vs-i18n"><input v-model="activeData.__validator__[field].errorMessage" class="ve-input" placeholder="请输入" type="text"></div>
          </div>
          <div class="engine-field-foot" />
        </div>
      </div>
    </div>
    <div slot="reference" class="vs-validation-ruleitem">
      <div class="vs-ruleitem-body" @click="function($event) {$event.stopPropagation();}">自定义函数</div>
      <div class="vs-ruleitem-actions">
        <div class="ve-icon-button ve-icon-button-default vs-action-edit" title="编辑">
          <svg-icon icon-class="vs-action-edit" @click="onOpened" />
        </div>
        <div
          data-tip="启用"
          class="ve-icon-button ve-icon-button-default vs-action-check"
          :class="{'vs-checked': activeData.__validator__.custom.enabled, ' active': activeData.__validator__.custom.enabled}"
          @click="clickActionEnabled($event)"
        >
          <svg-icon v-if="!activeData.__validator__.custom.enabled" icon-class="vs-action-check" />
          <svg-icon v-if="activeData.__validator__.custom.enabled" icon-class="vs-action-checked" />
        </div>
      </div>
    </div>
  </el-popover>
</template>
<script>
import loadBeautifier from "@/components/SFormDesign/packages/utils/loadBeautifier";
import { beautifierConf } from "@/components/SFormDesign/packages/utils";
import { initMonaco } from "@/components/SFormDesign/config/Monaco";

let beautifier;

export default {
  name: 'SValidateFunc',
  components: {},
  props: {
    formConf: {
      required: true,
      type: Object
    },
    activeData: {
      required: true,
      type: Object
    },
    field: {
      type: String,
      required: true
    },
    title: {
      type: String,
      default: null
    }
  },
  data() {
    return {
      popupVisible: false,
      monacoEditor: null
    }
  },
  computed: {},
  mounted() {
    loadBeautifier(btf => {
      beautifier = btf;
    });
  },
  methods: {
    initMonacoEditor() {
      const editor = this.monacoEditor = this.monacoEditor || initMonaco(this.$refs.jsCoder, 'javascript', {
        lineNumbers: false
      });
      this.activeData.__validator__.custom.code = beautifier.js(this.activeData.__validator__.custom.code || "", beautifierConf.js);
      editor.setValue(this.activeData.__validator__.custom.code);
      const me = this;
      editor.onDidChangeModelContent((e) => {
        me.activeData.__validator__.custom.code = editor.getValue();
      });
    },
    clickActionEnabled($event) {
      const checkState = this.activeData.__validator__.custom.enabled;
      this.$set(this.activeData.__validator__.custom, 'enabled', !checkState);
      $event.stopPropagation();
    },
    onOpened() {
      setTimeout(e => {
        if (this.popupVisible === true) {
          this.initMonacoEditor();
        }
      }, 100);
    }
  }
}
</script>
