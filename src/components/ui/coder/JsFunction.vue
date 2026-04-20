<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    :show-close="false"
    :fullscreen="fullscreen"
    width="90%"
    top="0"
    custom-class="fx-apl-dialog-v2"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="dialog-header" />
    <div class="fx-detail fx-object-detail">
      <div class="fx-layout fx-frame-layout fx-object-detail__iframe">
        <div class="fx-layout__row header">
          <div class="header-row">
            <div class="info-group">
              <span class="head__code">函数编辑
                <span style="padding-left: 10px; font-size: 12px; color: #91a1b7;">{{ title || '编辑JS代码' }}</span>
              </span>
            </div>
            <div class="operation-group">
              <div class="fx-control-buttons">
                <el-button
                  size="mini"
                  type="text"
                  circle
                  :title="fullscreen ? '恢复窗口' : '最大化'"
                  :icon="fullscreen ? 'el-icon-copy-document' : 'el-icon-full-screen'"
                  @click="onFullScreen"
                />
                <el-button size="mini" type="text" circle title="关闭窗口" icon="el-icon-close" @click="onClose" />
              </div>
            </div>
          </div>
        </div>
        <div class="fx-layout__row main">
          <div class="wrapper">
            <div class="code-editor-wrapper">
              <header class="code-editor-header">
                <div class="function-name">
                  {{ actionProp.name }}<span style="margin-left:8px">=</span>
                </div>
                <el-dropdown trigger="click" size="medium" placement="bottom-start" @command="handleCode">
                  <el-button type="text" size="mini">插入代码</el-button>
                  <el-dropdown-menu slot="dropdown" class="dt-term-menu">
                    <el-dropdown-item command="copy">拷贝对象</el-dropdown-item>
                    <el-dropdown-item command="clone">克隆对象</el-dropdown-item>
                    <el-dropdown-item command="init">对象初始化</el-dropdown-item>
                  </el-dropdown-menu>
                </el-dropdown>
                <el-button type="text" size="mini" style="margin-top: 3px; margin-left: 4px;" @click="handleFormatCode">格式化</el-button>
              </header>
              <section class="code-editor-body">
                <JsEditor ref="aceEditor" :lang="lang" :code="code" />
              </section>
              <div class="log-wrapper">
                <el-button v-if="false" type="text" size="mini">扫描函数</el-button>
                <el-button v-if="false" type="text" size="mini">运行函数</el-button>
              </div>
            </div>
            <div class="component-wrapper">
              <el-tabs v-model="currentTab" stretch size="mini">
                <el-tab-pane name="form" label="字段列表">
                  <FormField :form="form" />
                </el-tab-pane>
                <el-tab-pane v-if="drawingList && drawingList.length > 0" name="drawingItems" label="页面控件">
                  <DesignComponents :form="form" :form-conf="formConf" :drawing-list="drawingList" />
                </el-tab-pane>
                <el-tab-pane name="coding" label="快速代码">
                  <JsRapidCode />
                </el-tab-pane>
              </el-tabs>
            </div>
          </div>
        </div>
        <div class="fx-layout__row footer">
          <el-button v-if="!!unbind" type="danger" size="mini" @click="onUnbind">解除绑定</el-button>
          <el-button type="primary" size="mini" @click="onSubmit">保存</el-button>
          <el-button type="default" size="mini" @click="onClose">关闭</el-button>
        </div>
      </div>
    </div>
    <JsCodeModal v-if="codeVisible" :visible.sync="codeVisible" :type="codeCommand" :func-name="codeFuncName" @change="onAddCode" />
  </el-dialog>
</template>
<script>
import JsEditor from '@/components/Coder/JsEditor'
import FormField from './FormField'
import JsRapidCode from "./JsRapidCode"
import JsCodeModal from "./JsCodeModal"
import DesignComponents from "./DesignComponents"

export default {
  name: "JsFunction",
  components: {
    JsEditor,
    FormField,
    JsRapidCode,
    JsCodeModal,
    DesignComponents
  },
  props: {
    unbind: Boolean,
    formConf: {
      required: true,
      type: Object
    },
    drawingList: {
      type: Array,
      default: () => []
    },
    form: {
      type: Object,
      default: () => {}
    },
    actionProp: {
      type: Object,
      required: true
    },
    title: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      lang: 'javascript',
      fullscreen: false,
      currentTab: 'form',
      code: '',

      codeCommand: null,
      codeFuncName: null,
      codeVisible: false
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      this.code = this.actionProp.code || ""
    },
    handleCode(command) {
      this.codeCommand = command
      switch (command) {
        case "copy":
          this.codeFuncName = 'onCopy_func(source)'
          this.codeVisible = true
          break
        case "clone":
          this.codeFuncName = 'onClone_func(source)'
          this.codeVisible = true
          break
        case "init":
          this.codeFuncName = 'onInit_func()'
          this.codeVisible = true
          break
      }
    },
    onAddCode(code) {
      this.$refs.aceEditor.getEditor().insert(code, false)
      this.$refs.aceEditor.formatCode();
    },
    handleFormatCode() {
      this.$refs.aceEditor.formatCode();
    },
    onSubmit() {
      this.actionProp.code = this.$refs.aceEditor.getValue()
      this.$emit('change', this.actionProp)
      this.onClose()
    },
    onUnbind() {
      this.$emit('unbind', false)
      this.onClose()
    },
    onClose() {
      this.$emit('update:visible', false)
    },
    onFullScreen() {
      this.fullscreen = !this.fullscreen
      this.$nextTick(function() {
        this.$refs.aceEditor.getEditor().resize()
      })
    }
  }
}
</script>
<style lang="scss">
  @import "@/styles/apl-dialog.scss";
</style>
