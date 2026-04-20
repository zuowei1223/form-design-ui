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
              <span class="head__code">SQL编辑<span style="padding-left: 10px; font-size: 12px; color: #91a1b7;">编辑SQL代码</span></span>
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
                <el-popover v-if="entity && formConf && true" trigger="click" placement="bottom-end" popper-class="engine-sql-params">
                  <ReportParams :form-conf="formConf" :drawing-list="drawingList" :entity="entity" />
                  <el-button slot="reference" type="text" size="mini" style="margin-top: 3px; margin-left: 4px;">参数</el-button>
                </el-popover>
                <el-button type="text" size="mini" style="margin-top: 3px; margin-left: 4px;" @click="handleFormatCode">格式化</el-button>
              </header>
              <section class="code-editor-body">
                <SqlEditor ref="aceEditor" :lang="lang" :code="code" />
              </section>
              <div class="log-wrapper">
                <el-button type="text" size="mini" @click="handleRunSql">运行SQL</el-button>
              </div>
            </div>
            <div class="component-wrapper">
              <el-tabs v-model="currentTab" stretch size="mini">
                <el-tab-pane name="form" label="字段列表">
                  <FormField :form="form" />
                </el-tab-pane>
                <el-tab-pane name="coding" label="快速代码">
                  <SqlRapidCode />
                </el-tab-pane>
              </el-tabs>
            </div>
          </div>
        </div>
        <div class="fx-layout__row footer">
          <el-button type="primary" size="mini" @click="onSubmit">保存</el-button>
          <el-button type="default" size="mini" @click="onClose">关闭</el-button>
        </div>
      </div>
    </div>
    <SqlRunner v-if="sqlRunner" :visible.sync="sqlRunner" :sql="actionProp.code" :params="actionProp.params" />
  </el-dialog>
</template>
<script>
import SQLUtils from "@/fx/sql/SQLUtils"
import SqlEditor from '@/components/Coder/SqlEditor'
import FormField from './FormField'
import SqlRapidCode from "./SqlRapidCode"
import SqlRunner from "./SqlRunner"
import ReportParams from "@/components/SFormDesign/report/leftarea/ReportParams";

export default {
  name: "SqlCoder",
  components: {
    ReportParams,
    SqlEditor,
    SqlRapidCode,
    SqlRunner,
    FormField
  },
  props: {
    unbind: Boolean,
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
      default: () => {}
    },
    form: {
      type: Object,
      default: null
    },
    actionProp: {
      type: Object,
      required: true
    },
    title: {
      type: String,
      default: ""
    }
  },
  data() {
    return {
      lang: 'sql',
      fullscreen: false,
      currentTab: 'form',
      code: '',

      codeCommand: null,
      codeFuncName: null,
      codeVisible: false,

      sqlRunner: false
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
    handleRunSql() {
      // 解析sql查询参数
      const code = this.actionProp.code = this.$refs.aceEditor.getValue()
      if (code) {
        this.setSQLParameters(code)
        this.sqlRunner = true
      } else {
        this.$message.error('sql代码不能为空')
      }
    },
    setSQLParameters(code) {
      const oldParams = this.actionProp.params
      let newParams = []
      const newFuncList = []
      const result = SQLUtils.getSQLParams(code)
      const { params, funcList } = result
      if (Array.isArray(params)) {
        if (Array.isArray(oldParams)) {
          newParams = oldParams.filter(e => {
            return params.findIndex(p => p.id === e.id) === -1
          })
          params.forEach(param => {
            const index = newParams.findIndex(e => e.id === param.id)
            if (index === -1) {
              newParams.push(param)
            }
          })
        } else {
          newParams.push(...params)
        }
      }
      if (Array.isArray(funcList)) {
        funcList.forEach(x => {
          if (newFuncList.findIndex(y => x.code === y.code) === -1) {
            newFuncList.push(x)
          }
        })
      }
      this.$set(this.actionProp, 'params', newParams)
      this.$set(this.actionProp, 'funcList', newFuncList)
    },
    onSubmit() {
      const code = this.actionProp.code = this.$refs.aceEditor.getValue()
      if (code) {
        this.setSQLParameters(code)
      } else {
        this.$message.error('sql代码不能为空')
      }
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

  .engine-sql-params {
    width: 420px;
  }
</style>
