<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    :show-close="false"
    :fullscreen="fullscreen"
    width="80%"
    top="0"
    custom-class="fx-apl-dialog-v2 import-dialog-v2"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="dialog-header" />
    <div class="fx-detail fx-object-detail">
      <div class="fx-layout fx-frame-layout fx-object-detail__iframe">
        <div class="fx-layout__row header">
          <div class="header-row">
            <div class="info-group">
              <span class="head__code">导入数据</span>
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
          <div class="fx-body-wrap" style="display: flex; flex-direction: column; width: 100%;">
            <el-form
              size="mini"
              label-width="90px"
              label-position="right"
            >
              <div style="padding-top: 8px; display: flex;">
                <div style="flex: 1; display: flex;">
                  <el-form-item label="上传文件">
                    <el-input size="mini" :readonly="true" :value="form.file && form.file.name" style="width: 350px;">
                      <el-button slot="append" @click="handleSelectFile">选择文件</el-button>
                    </el-input>
                    <input ref="file" type="file" :multiple="false" :accept="accept" style="z-index: -1; position: absolute; top: 0; left: 0;" @change="onUploadFile">
                  </el-form-item>
                  <el-form-item label="标题行">
                    <el-input-number v-model="form.headRowNum" :readonly="true" :min="1" :max="1" controls-position="right" @change="onHeadRowChange" />
                  </el-form-item>
                  <el-form-item label="数据开始行">
                    <el-input-number v-model="form.dataRowNum" :readonly="true" :min="2" :max="2" controls-position="right" />
                  </el-form-item>
                </div>
                <div style="padding-right: 20px;">
                  <el-button v-if="step === 1" size="mini" type="primary" :loading="loading" @click="saveImportTemplate">保存模板</el-button>
                  <template v-else-if="step === 2">
                    <el-button v-if="hasError" size="mini" type="danger" :loading="loading" @click="onDeleteError">删除错误数据</el-button>
                    <el-button size="mini" type="danger" :loading="loading" @click="onDeleteImport">删除行</el-button>
                  </template>
                </div>
              </div>
            </el-form>
            <div ref="myTableFrame" style="flex: 1; overflow: hidden;">
              <el-table
                v-show="step===1"
                ref="HeaderTable"
                :data="excelData.headers"
                size="mini"
                class="nowrap import-editable"
                :height="tableHeight"
                :border="true"
              >
                <el-table-column type="index" label="#" />
                <el-table-column label="表头标题" prop="header">
                  <slot slot-scope="scope">
                    <div class="label-cell">
                      <span class="label-cell-text"><span :style="getHeaderStyle(scope.row)">{{ scope.row.header }}</span></span>
                      <span class="label-cell-edit-icon">
                        <el-button type="text" size="mini" icon="el-icon-edit" @click="handleChangeField(scope)" />
                      </span>
                    </div>
                  </slot>
                </el-table-column>
                <el-table-column label="字段名称" prop="path_label">
                  <slot slot-scope="scope">
                    <div class="label-cell">
                      <span class="label-cell-text">{{ scope.row.path_label || '--' }}</span>
                      <span class="label-cell-edit-icon">
                        <el-button type="text" size="mini" icon="el-icon-edit" @click="handleChangeField(scope)" />
                      </span>
                    </div>
                  </slot>
                </el-table-column>
                <el-table-column label="Name" prop="path_name" />
                <el-table-column label="类型" prop="field[column_type]" width="100" align="center" />
                <el-table-column label="长度" prop="field[length]" width="100" align="center" />
                <el-table-column label="必填" prop="field[notnull]" width="100" align="center">
                  <slot slot-scope="scope">{{ scope.row.field && scope.row.field['notnull'] === true ? '是' : '否' }}</slot>
                </el-table-column>
              </el-table>
              <!-- 导入数据预览 -->
              <el-table
                v-show="step===2"
                ref="ResultTable"
                :data="excelData.results"
                size="mini"
                class="nowrap import-editable"
                :row-class-name="importRowClassName"
                :height="tableHeight"
                :border="true"
              >
                <el-table-column type="index" label="#" />
                <el-table-column type="selection" header-align="center" align="center" />
                <el-table-column label="状态" prop="hasError" width="46" align="center" header-align="center">
                  <slot slot-scope="scope">{{ getRowCode(scope.row) }}</slot>
                </el-table-column>
                <el-table-column label="详细信息" prop="errorMessage" width="160">
                  <slot slot-scope="scope">
                    <el-button type="text" @click="handleShowMessage(scope)">{{ getRowMessage(scope) }}</el-button>
                  </slot>
                </el-table-column>
                <template v-for="(item, index) in excelData.headers">
                  <el-table-column
                    v-if="item.field"
                    :key="index"
                    width="120"
                    :column-key="item.field.id"
                    :prop="item.header"
                    :label="item.header"
                  >
                    <slot slot-scope="scope">{{ getColumnValue(scope, item) }}</slot>
                  </el-table-column>
                </template>
              </el-table>
            </div>
          </div>
        </div>
        <div class="fx-layout__row footer">
          <el-button v-if="step===1" type="primary" size="small" @click="onNext()">下一步</el-button>
          <template v-else-if="step===2">
            <el-button type="primary" size="small" @click="onBefore()">上一步</el-button>
            <el-button type="primary" size="small" :disabled="excelData.results.length === 0" :loading="loading" @click="onSubmitImport()">追加导入</el-button>
            <!--<el-button type="primary" size="small" :disabled="excelData.results.length === 0" :loading="loading" @click="onSubmitImport(true)">覆盖更新导入</el-button>-->
          </template>
          <el-button type="default" size="small" :disabled="loading" @click="onClose()">取消</el-button>
        </div>
      </div>
    </div>
    <EmFormField
      v-if="fieldVisible===true"
      :visible.sync="fieldVisible"
      :multiple="false"
      :max-level="2"
      :form-code="formCode"
      @change="onChangeField"
    />
  </el-dialog>
</template>
<script>
import XLSX from 'xlsx'
import FormFieldApi from "@/api/metadata/FormFieldApi";
import EmFormField from "@/views/components/EmFormField";
import CrudObjectApi from "@/api/object/CrudObjectApi";
import FormExcelConfApi from "@/api/metadata/FormExcelConfApi";
import ImportApi from "@/api/object/ImportApi";
import { debounce } from "@/utils";

export default {
  name: "EMImport",
  components: { EmFormField },
  props: {
    formCode: {
      required: true,
      type: String
    },
    impProductionBom: {
      type: Boolean,
      default: false
    },
    isUpload: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      step: 1,
      form: {
        file: null,
        headRowNum: 1,
        dataRowNum: 2
      },
      excelData: {
        headers: [],
        results: []
      },
      callbackArguments: undefined,
      tableHeight: '100%',
      fullscreen: false,
      loading: false,
      fieldVisible: false,
      excelConfList: null,
      fieldList: [],
      accept: 'application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    }
  },
  computed: {
    hasError() {
      // 检测是否有重复数据
      return this.excelData.results.find(item => item.errorCode === 9)
    }
  },
  mounted() {
    this.loadFieldList()
  },
  methods: {
    loadFieldList() {
      this.excelConfList = []
      FormExcelConfApi.listByFormCode(this.formCode).then(res => {
        this.excelConfList = res.data.rows || []
      })
      this.fieldList = []
      FormFieldApi.listFieldByCode(this.formCode, 1).then(res => {
        this.fieldList = res.data.rows || []
      })
    },
    onUploadFile(e) {
      const vm = this
      const rawFile = vm.form.file = e.target.files ? e.target.files[0] : null
      if (rawFile) {
        if (!vm.isExcel(rawFile)) {
          vm.$message.error('只可上传excel文件')
          return
        }
        // if (vm.impProductionBom) {
        //   ImportApi.impBomList(rawFile, (donePercent) => {
        //     vm.impPercent = donePercent;
        //   })
        // } else {
          // read xls to json
          vm.readerData(rawFile)
        // }
      }
    },
    onRenderer({ header, results }) {
      // match xls and field
      this.excelData.headers = []
      this.excelData.results = results
      header.forEach(label => {
        const headObj = {
          header: label
        }
        const conf = this.excelConfList.find(c => c.header === label)
        if (conf) {
          Object.assign(headObj, conf)
        } else {
          const field = this.fieldList.find(f => f.label === label)
          if (field) {
            Object.assign(headObj, {
              path_label: field.label,
              path_name: field.name,
              field: field,
              notnull: field.notnull
            })
          }
        }
        this.excelData.headers.push(headObj)
      })
    },
    readerData(rawFile) {
      this.loading = true
      return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = e => {
          const data = e.target.result
          const workbook = XLSX.read(data, { type: 'array' })
          const firstSheetName = workbook.SheetNames[0]
          const worksheet = workbook.Sheets[firstSheetName]
          const header = this.getHeaderRow(worksheet)
          let results = XLSX.utils.sheet_to_json(worksheet, { raw: true })
          results = results.map(result => {
            return Object.keys(result).reduce((acc, key) => {
              acc[key] = result[key] && typeof result[key] === 'string' ? result[key].trim() : result[key];
              return acc;
            }, {});
          })
          this.onRenderer({ header, results })
          this.loading = false
          resolve()
        }
        reader.readAsArrayBuffer(rawFile)
      })
    },
    getHeaderRow(sheet) {
      const headers = []
      const range = XLSX.utils.decode_range(sheet['!ref'])
      let C
      const R = Math.min(this.form.headRowNum - 1, range.e.r)
      /* start in the first row */
      for (C = range.s.c; C <= range.e.c; ++C) { /* walk every column in the range */
        const cell = sheet[XLSX.utils.encode_cell({ c: C, r: R })]
        /* find the cell in the first row */
        let hdr = 'UNKNOWN ' + C // <-- replace with your desired default
        if (cell && cell.t) hdr = XLSX.utils.format_cell(cell)
        headers.push(hdr)
      }
      return headers
    },
    isExcel(file) {
      return /\.(xlsx|xls)$/.test(file.name)
    },
    handleSelectFile() {
      this.$refs.file.click()
    },
    onHeadRowChange(val) {
      this.form.dataRowNum = val + 1
    },
    getHeaderStyle(row) {
      return {
        color: row.notnull === true ? 'red' : 'normal'
      }
    },
    handleChangeField(scope) {
      this.editScope = scope
      this.fieldVisible = true
    },
    onChangeField(rows) {
      const data = rows && rows[0] ? rows[0] : null
      if (data) {
        this.$set(this.editScope.row, 'path_label', data.__path_label__)
        this.$set(this.editScope.row, 'path_name', data.__path_name__)
        this.$set(this.editScope.row, 'field', data)
      }
    },
    onFullScreen() {
      this.fullscreen = !this.fullscreen
      this.resize()
    },
    onBefore() {
      this.step--
    },
    onNext() {
      this.step++
    },
    onSubmitImport(isUpdate) {
      const vm = this
      vm.loading = true
      CrudObjectApi.importData(vm.formCode, vm.excelData, vm.isUpload, isUpdate).then(res => {
        if (res.data.success) {
          if (vm.isUpload) {
            vm.$emit('import', res.data, vm.callbackArguments)
            vm.$message.success('导入成功')
          } else {
            vm.$emit('import', res.data, vm.callbackArguments)
          }
          vm.onClose()
        } else {
          if (res.data.rows && res.data.rows.length > 0) {
            vm.excelData.results = []
            vm.$nextTick(() => {
              vm.excelData.results = res.data.rows
            })
          }
        }
        vm.loading = false
      }, () => {
        vm.loading = false
      })
    },
    onClose() {
      this.$emit('update:visible', false)
    },
    handleShowMessage(scope) {
      let message = ''
      if (scope.row.errorCode === 9) {
        message = scope.row.errorMessage.join('<br/>')
      } else if (scope.row.errorCode === 1) {
        message = '成功'
      } else {
        message = '等待导入'
      }
      this.$alert(`<strong>${message}</strong>`, {
        closeOnPressEscape: true,
        closeOnHashChange: true,
        closeOnClickModal: true,
        dangerouslyUseHTMLString: true
      })
    },
    getRowCode(row) {
      // const code = scope.row.errorCode || 0
      if (row.errorCode === 9) {
        return 'E'
      } else if (row.errorCode === 1) {
        return 'T'
      }
      return 'N'
    },
    getRowMessage(scope) {
      if (scope.row.errorCode === 9) {
        return scope.row.errorMessage
      } else if (scope.row.errorCode === 1) {
        return '成功'
      } else {
        return '等待导入'
      }
    },
    getColumnValue(scope, item) {
      let rawValue = scope.row[item.header]
      switch (item.field.column_type) {
        case "String":
          break
        case "Boolean":
          rawValue = rawValue === '是' ? '是' : '否'
          break
        case "Integer":
        case "Long":
          try {
            rawValue = rawValue ? parseInt(rawValue) || 0 : 0
          } catch (e) {
            rawValue = 0
          }
          break
        case "Double":
        case "BigDecimal":
          try {
            rawValue = rawValue ? parseFloat(rawValue) || 0 : 0
            this.$set(scope.row, item.header, rawValue)
          } catch (e) {
            rawValue = 0
          }
          break
        case "Date":
        case "Timestamp":
          if (rawValue) {
            // 需要处理日期类型为String的情况
            if (typeof rawValue === 'string') {
              rawValue = window.moment(rawValue).format('YYYY-MM-DD')
            } else {
              rawValue = this.parseExcelDate(rawValue)
              rawValue = window.moment(rawValue).format('YYYY-MM-DD')
            }
          } else {
            rawValue = ''
          }
          break
        case "Association":
          break
      }
      return rawValue
    },
    parseExcelDate(numb, format) {
      const time = new Date((numb - 1) * 24 * 3600000 + 1)
      time.setYear(time.getFullYear() - 70)
      return time
    },
    saveImportTemplate() {
      const that = this
      const headerSet = {}
      const labelSet = {}
      const fieldSet = {}
      for (let i = 0; i < that.excelData.headers.length; i++) {
        const row = that.excelData.headers[i]
        if (row.field && row.field.column_type === 'Association') {
          that.$message.error(`${row.header}是对象类型，需要匹配导入字段`)
          return
        }
        if (headerSet[row.header]) {
          that.$message.error(`Excel导入模板标题=${row.header}，标题重复`)
          return
        }
        if (labelSet[row.path_label]) {
          that.$message.error(`Excel导入模板标题=${row.header}，数据库字段重复`)
          return
        }
        if (headerSet[row.path_name]) {
          that.$message.error(`Excel导入模板标题=${row.header}，数据库字段重复`)
          return
        }
        headerSet[row.header] = true
        labelSet[row.path_label] = true
        fieldSet[row.path_name] = true
      }
      // 验证重复数据
      that.loading = true
      FormExcelConfApi.saveTemplate(that.formCode, that.excelData.headers).then(res => {
        if (res.data.success) {
          that.$set(that, "excelConfList", res.data.rows)
          that.excelConfList = res.data.rows
          // 更新
          that.excelData.headers.forEach(x => {
            const conf = this.excelConfList.find(c => c.path_label === x.path_label)
            if (conf) {
              Object.assign(x, conf)
            }
          })
          that.$message.success('保存成功')
        } else {
          that.$error(res.data.errorCode, res.data.errorMessage)
        }
        that.loading = false
      }).catch(() => {
        that.loading = false
      })
    },
    onDeleteImport() {
      const vm = this
      const resultTable = vm.$refs['ResultTable']
      if (resultTable && resultTable.selection && resultTable.selection.length > 0) {
        const selection = resultTable.selection;
        vm.excelData.results = vm.excelData.results.filter(item => {
          return selection.indexOf(item) === -1;
        })
      }
    },
    onDeleteError() {
      // 删除重复数据
      this.excelData.results = this.excelData.results.filter(item => item.errorCode !== 9)
    },
    resize() {
      debounce(this.$nextTick(() => {
        if (this.$refs && this.$refs.myTableFrame) {
          this.tableHeight = `${this.$refs.myTableFrame.clientHeight - 2}px`
        }
      }), 500, true)
    },
    importRowClassName({ row, rowIndex }) {
      return this.getRowCode(row) === 'E' ? 'error-row' : ''
    }
  }
}
</script>
<style lang="scss">
  @import "@/styles/apl-dialog.scss";

  .error-row {
    color: #ff4949;
  }

  .import-dialog-v2 {
    .fx-body-wrap {
      height: 60vh;
    }

    &.is-fullscreen {
      .fx-body-wrap {
        height: auto;
      }
    }
  }

  .el-table {
    width: 100%;

    &.import-editable {
      .el-table__row {
        height: 33px;
      }
    }

    .label-cell {
      width: 100%;
      display: flex;

      &:hover {
        .label-cell-edit-icon {
          display: inline;
        }
      }

      .label-cell-text {
        flex: 1;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .label-cell-edit-icon {
        width: 20px;
        display: none;
        float: right;

        .el-button {
          width: 20px;
          padding: 0;
        }
      }
    }
  }
</style>
