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
              <span class="head__code">快速代码</span>
            </div>
            <div class="operation-group">
              <div class="fx-control-buttons">
                <el-button size="mini" type="text" circle title="关闭窗口" icon="el-icon-close" @click="onClose" />
              </div>
            </div>
          </div>
        </div>
        <div class="fx-layout__row main">
          <div class="wrapper" style="margin: 10px;">
            <div class="object-code-wrap">
              <el-form size="mini" label-width="70px" label-position="right">
                <div class="object-item header" style="padding: 5px 10px;">
                  <div class="field">
                    <el-form-item label="From">
                      <el-select
                        v-model="entity.fromObj"
                        value-key="id"
                        size="mini"
                        filterable
                        clearable
                        @change="onFromChange"
                      >
                        <el-option v-for="item in formList" :key="item.id" :value="item" :label="item.name">
                          <span style="float: left">{{ item.name }}</span>
                          <span style="float: right; color: #8492a6; font-size: 13px">{{ item.code }}</span>
                        </el-option>
                      </el-select>
                    </el-form-item>
                  </div>
                  <div class="operator" />
                  <div class="field">
                    <el-form-item label="To">
                      <el-select
                        v-model="entity.toObj"
                        value-key="id"
                        size="mini"
                        filterable
                        clearable
                        :disabled="type !== 'copy'"
                        @change="onToChange"
                      >
                        <el-option v-for="item in formList" :key="item.id" :value="item" :label="item.name">
                          <span style="float: left">{{ item.name }}</span>
                          <span style="float: right; color: #8492a6; font-size: 13px">{{ item.code }}</span>
                        </el-option>
                      </el-select>
                    </el-form-item>
                  </div>
                </div>
                <el-button type="text" size="mini" style="height: 28px; margin-left: 20px;" @click="onAdd">添加行</el-button>
                <el-button type="text" size="mini" style="height: 28px; margin-left: 10px;" @click="onAddAllSource">添加所有源字段</el-button>
                <el-button type="text" size="mini" style="height: 28px; margin-left: 20px;" @click="onDeleteAll">清除所有</el-button>
                <div class="object-item" style="padding-left: 20px; height: 40vh; overflow-y: auto;">
                  <div v-for="item in entity.fields" :key="item.id" class="row">
                    <div class="field source">
                      <el-select v-model="item.from" value-key="id" size="mini" filterable clearable>
                        <el-option v-for="item in fromFieldList" :key="item.id" :value="item" :label="item.label">
                          <span style="float: left">{{ item.label }}</span>
                          <span style="float: right; color: #8492a6; font-size: 13px">{{ item.name }}</span>
                        </el-option>
                      </el-select>
                    </div>
                    <div class="operator">
                      <el-input type="text" size="mini" value="=" :disabled="true" />
                    </div>
                    <div class="field target">
                      <el-select
                        v-model="item.to"
                        value-key="id"
                        size="mini"
                        filterable
                        clearable
                        :disabled="type !== 'copy'"
                      >
                        <el-option v-for="item in toFieldList" :key="item.id" :value="item" :label="item.label">
                          <span style="float: left">{{ item.label }}</span>
                          <span style="float: right; color: #8492a6; font-size: 13px">{{ item.name }}</span>
                        </el-option>
                      </el-select>
                    </div>
                    <div class="btn-group">
                      <el-button type="text" icon="el-icon-delete" @click="onRemove(item)" />
                    </div>
                  </div>
                </div>
              </el-form>
            </div>
          </div>
        </div>
        <div class="fx-layout__row footer">
          <el-button type="primary" size="mini" @click="onConfirm">确定</el-button>
          <el-button type="default" size="mini" @click="onClose">关闭</el-button>
        </div>
      </div>
    </div>
  </el-dialog>
</template>
<script>
import { nanoid } from "@/utils";
import FormDefinitionApi from "@/api/metadata/FormDefinitionApi";
import FormFieldApi from "@/api/metadata/FormFieldApi";

const ResolvedFields = ['id', 'enabled', 'deleted', 'orderNo',
  'creationId', 'creationName', 'creationDate',
  'modificationId', 'modificationName', 'modificationDate',
  'auditorId', 'auditorName', 'auditorDate', 'workflow_id']
export default {
  name: "JsCodeModal",
  props: {
    formConf: {
      type: Object,
      default: () => {}
    },
    drawingList: {
      type: Array,
      default: () => []
    },
    form: {
      type: Object,
      default: null
    },
    type: {
      type: String,
      default: 'init'
    },
    funcName: {
      type: String,
      default: ""
    }
  },
  data() {
    return {
      isLoaded: false,
      fullscreen: false,
      entity: {
        fromObj: null,
        toObj: null,
        fields: []
      },

      formList: [],
      fromFieldList: [],
      toFieldList: []
    }
  },
  mounted() {
    this.onLoad();
  },
  methods: {
    onLoad() {
      this.formList = []
      FormDefinitionApi.queryList({}, { enabled: true }).then(res => {
        this.formList = res.data.rows || []
      })
    },
    onFromChange(form) {
      FormFieldApi.listFieldByCode(form.code).then(res => {
        this.fromFieldList = res.data.rows || []
      })
    },
    onToChange(form) {
      FormFieldApi.listFieldByCode(form.code).then(res => {
        this.toFieldList = res.data.rows || []
      })
    },
    onAdd($event, from) {
      this.entity.fields.push({
        id: nanoid(21),
        from: (from || null),
        to: null
      })
    },
    onAddAllSource() {
      this.fromFieldList.forEach(e => {
        if (ResolvedFields.findIndex(r => e.column_name.toLowerCase() === r.toLowerCase()) === -1) {
          const index = this.entity.fields.findIndex(f => f.from && f.from.column_name === e.column_name || false)
          if (index === -1) {
            this.onAdd(null, e)
          }
        }
      })
    },
    onDeleteAll() {
      this.entity.fields = []
    },
    onRemove(item) {
      const index = this.entity.fields.findIndex(e => e.id === item.id);
      if (index > -1) {
        this.entity.fields.splice(index, 1)
      }
    },
    onConfirm() {
      const funcName = `function ${this.funcName || 'func'}`
      const codeList = []
      let codeBody = ''
      switch (this.type) {
        case "copy":
          // copy A to B
          if (this.entity.fromObj && this.entity.toObj) {
            this.entity.fields.forEach(e => {
              if (e.from && e.from.column_name && e.to && e.to.column_name) {
                codeList.push(`'${e.to.column_name}': source['${e.from.column_name}']/*${e.to.label}=${e.from.label}*/`)
              }
            })
            codeBody = `/*拷贝对象：${this.entity.fromObj.name}(${this.entity.fromObj.code}) 到 ${this.entity.toObj.name}(${this.entity.toObj.code})*/\n
              const target = {\n${codeList.join(",\n")}\n};\nreturn target;`
          }
          break
        case "clone":
          // 自copy
          if (this.entity.fromObj) {
            this.entity.fields.forEach(e => {
              if (e.from && e.from.column_name) {
                codeList.push(`'${e.from.column_name}': source['${e.from.column_name}']/*${e.from.label}*/`)
              }
            })
            codeBody = `/*克隆对象：${this.entity.fromObj.name}(${this.entity.fromObj.code})*/\n
              const target = {\n${codeList.join(",\n")}\n};\nreturn target;`
          }

          break
        case "init":
          // 只设置字段
          if (this.entity.fromObj) {
            this.entity.fields.forEach(e => {
              if (e.from && e.from.column_name) {
                switch (e.from.type) {
                  case 'BOOLEAN':
                    codeList.push(`'${e.from.column_name}': false/*${e.from.label}*/`)
                    break
                  case "NUMBER":
                  case "CURRENCY":
                  case "PERCENTAGE":
                    codeList.push(`'${e.from.column_name}': 0/*${e.from.label}*/`)
                    break
                  default:
                    codeList.push(`'${e.from.column_name}': null/*${e.from.label}*/`)
                    break
                }
              }
            })
            codeBody = `/*初始化对象：${this.entity.fromObj.name}(${this.entity.fromObj.code})*/
              const target = {\n${codeList.join(",\n")}\n};\nreturn target;`
          }
          break
      }
      const result = `${funcName}{${codeBody}}`
      this.$emit('change', result)
      this.onClose()
    },
    onClose() {
      this.$emit('update:visible', false);
    },
    onFullScreen() {
      this.fullscreen = !this.fullscreen
    }
  }
}
</script>
<style lang="scss">
  @import "@/styles/apl-dialog.scss";

  .object-code-wrap {
    width: 100%;
    background: #fff;

    .object-item {
      padding: 5px 10px 0 10px;
      position: relative;

      .row {
        display: flex;
        height: 40px;
        position: relative;

        .field {
          width: 300px;

          .el-select {
            width: 100%;
          }
        }

        .operator {
          width: 40px;
          margin: 0 10px;
        }

        .btn-group {
          display: flex;
          position: absolute;
          padding-left: 40px;
          top: 2px;
          right: 30px;

          .el-button {
            padding: 4px;

            i {
              font-size: 16px;
            }
          }
        }
      }
    }
  }
</style>
