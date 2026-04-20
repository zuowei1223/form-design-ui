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
              <span class="head__code">编辑自定义函数：{{ entity.name }}</span>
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
                  void {{ entity.name }} ( )<span style="margin-left:8px">开发语言 {{ lang }}</span>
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
                <!--<el-button type="text" size="mini">查看历史版本</el-button>-->
              </header>
              <section class="code-editor-body">
                <GroovyEditor v-if="lang==='Groovy'" ref="aceEditor" :lang="lang" :code="entity.apl_code" />
                <JsEditor v-if="lang==='Javascript'" ref="aceEditor" :lang="lang" :code="entity.apl_code" />
              </section>
              <div class="log-wrapper">
                <el-button v-if="false" type="text" size="mini">扫描函数</el-button>
                <el-button v-if="false" type="text" size="mini">运行函数</el-button>
              </div>
            </div>
            <div class="component-wrapper">
              <el-tabs v-model="currentTab" stretch size="mini">
                <el-tab-pane name="form" label="字段列表">
                  <FormField :form="entity.form" />
                </el-tab-pane>
                <el-tab-pane name="coding" label="快速代码">
                  <GroovyRapidCode v-if="lang==='Groovy'" />
                  <JsRapidCode v-if="lang==='Javascript'" />
                </el-tab-pane>
              </el-tabs>
            </div>
          </div>
        </div>
        <div class="fx-layout__row footer">
          <el-button type="primary" size="mini" @click="onBeforePage">上一步</el-button>
          <el-button type="primary" size="mini" @click="onSubmit">保存</el-button>
          <el-button type="default" size="mini" @click="onClose">关闭</el-button>
        </div>
      </div>
    </div>
    <GroovyCodeModal v-if="codeVisible && lang==='Groovy'" :visible.sync="codeVisible" :type="codeCommand" :func-name="codeFuncName" @change="onAddCode" />
    <JsCodeModal v-if="codeVisible && lang==='Javascript'" :visible.sync="codeVisible" :type="codeCommand" :func-name="codeFuncName" @change="onAddCode" />
  </el-dialog>
</template>
<script>
import FormAplApi from "@/api/metadata/FormAplApi"
import GroovyEditor from '@/components/Coder/GroovyEditor'
import JsEditor from "@/components/Coder/JsEditor"
import FormField from "./FormField"
import GroovyRapidCode from './GroovyRapidCode'
import JsRapidCode from "./JsRapidCode"
import GroovyCodeModal from "./GroovyCodeModal"
import JsCodeModal from "./JsCodeModal"

export default {
  name: "GroovyCoder",
  components: {
    GroovyEditor,
    JsEditor,
    FormField,
    GroovyRapidCode,
    JsRapidCode,
    GroovyCodeModal,
    JsCodeModal
  },
  props: {
    isEdit: Boolean,
    formConf: {
      type: Object,
      default: () => {}
    },
    drawingList: {
      type: Array,
      default: () => []
    },
    entity: {
      type: Object,
      required: true
    },
    lang: {
      type: String,
      default: 'Groovy'
    }
  },
  data() {
    return {
      fullscreen: false,
      currentTab: 'form',
      result: null,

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
      this.entity.apl_code = this.entity.apl_code || ""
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
      this.entity.apl_code = this.$refs.aceEditor.getValue()
      if (this.isEdit) {
        FormAplApi.update(this.entity).then(res => {
          if (res.data.success === true) {
            this.$message.success("修改成功")
            this.result = res.data.model
          } else {
            this.$message.error(`${res.data.errorCode}: ${res.data.errorMessage}`)
          }
        })
      } else {
        FormAplApi.save(this.entity).then(res => {
          if (res.data.success === true) {
            this.$message.success("保存成功")
            this.$emit('change', res.data.model);
            this.onClose();
            // this.result = res.data.model
          } else {
            this.$message.error(`${res.data.errorCode}: ${res.data.errorMessage}`)
          }
        })
      }
    },
    onBeforePage() {
      this.$emit('update:visible', false);
    },
    onClose() {
      this.$emit('change', this.result);
      this.$emit('update:visible', false);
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
