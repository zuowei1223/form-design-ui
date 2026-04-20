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
              <span class="head__code">{{ title }}</span>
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
          <div class="fx-body-wrap" style="display: flex; flex-direction: column; width: 100%; padding: 8px;">
            <el-form
              size="mini"
              label-width="90px"
              label-position="right"
            >
              <div style="padding-bottom: 8px; display: flex;">
                <div style="padding-right: 20px;">
                  <el-button size="mini" type="warning" title="上传图片、pdf" :loading="loading" @click="handleUploadFile">上传图片 / PDF</el-button>
                </div>
              </div>
            </el-form>
            <div ref="myTableFrame" style="flex: 1; overflow: hidden;">
              <el-table
                ref="StructTable"
                :data="tableData"
                size="mini"
                class="nowrap import-editable"
                :height="tableHeight"
                :border="true"
              >
                <el-table-column type="selection" label="#" align="center" />
                <el-table-column type="index" label="#" align="center" />
                <el-table-column label="接口名称" prop="type" width="140" />
                <el-table-column label="状态" prop="status" align="center" header-align="center" width="60">
                  <template slot-scope="scope">{{ scope.row.status ? 'T' : 'F' }}</template>
                </el-table-column>
                <el-table-column label="状态码" prop="statusCode" width="60" align="center" />
                <el-table-column label="发票类型" prop="invoiceCatalog[label]" width="120" align="center" />
                <el-table-column label="识别信息" prop="originData">
                  <template slot-scope="scope"><el-link :underline="false">{{ scope.row.originData }}</el-link></template>
                </el-table-column>
                <el-table-column label="错误信息" prop="errorMsg" show-overflow-tooltip />
                <el-table-column label="文件" prop="fieldId">
                  <template slot-scope="scope">
                    <el-button v-if="scope.row.file" size="mini" type="text" @click="handleViewDoc(scope.row)">{{ scope.row.file.fileName }}</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </div>
        </div>
        <div class="fx-layout__row footer">
          <span v-show="loading" class="status-loading">处理中，请稍后...</span>
          <el-button type="primary" size="small" :loading="loading" @click="onConfirm()">确定</el-button>
          <el-button type="default" size="small" :disabled="loading" @click="onClose()">取消</el-button>
        </div>
      </div>
    </div>
    <EMUpload
      v-if="uploadVisible"
      :visible.sync="uploadVisible"
      :is-image="true"
      :multiple="multiple"
      accept="image/*,.pdf"
      @upload="onUploadFile"
    />
  </el-dialog>
</template>
<script>
import { debounce } from "@/utils";
import EMUpload from "@/components/ui/upload/EMUpload";
import DocumentApi from "@/api/system/DocumentApi";
import { getToken } from "@/utils/auth";

export default {
  name: "OCRImport",
  components: {
    EMUpload
  },
  props: {
    formCode: {
      required: true,
      type: String
    },
    isUpload: {
      type: Boolean,
      default: true
    },
    type: {
      type: String,
      default: null
    },
    title: {
      type: String,
      default: '发票识别'
    },
    single: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      tableData: [],
      uploadVisible: false,
      callbackArguments: undefined,
      tableHeight: '100%',
      fullscreen: false,
      loading: false,

      multiple: true,
      fileList: []
    }
  },
  mounted() {
    this.multiple = this.single !== true
  },
  methods: {
    handleUploadFile() {
      this.uploadVisible = true
    },
    onUploadFile(batchFileList) {
      const that = this
      // 调用OCR接口
      that.loading = true
      if (batchFileList && batchFileList.length > 0) {
        OCRtextinApi.doOCR(that.type, batchFileList).then(res => {
          if (res.data.success) {
            // 识别成功
            const rows = res.data.rows || []
            rows.forEach(row => {
              row.file = batchFileList.find(x => x.id === row.fileId)
              that.tableData.push(row)
            })
            that.fileList.push(...batchFileList)
          } else {
            that.$error(res.data.errorCode, res.data.errorMessage)
          }
          that.loading = false
        }).catch(() => {
          that.loading = false
        })
      }
    },
    onFullScreen() {
      this.fullscreen = !this.fullscreen
      this.resize()
    },
    onConfirm() {
      const data = {
        rows: this.getTableData(),
        fiels: this.getUploadFile()
      }
      this.$emit('change', data, this.callbackArguments)
      this.onClose()
    },
    onClose() {
      this.$emit('update:visible', false)
    },
    getTableData() {
      return this.tableData.filter(x => x.status === true)
    },
    getUploadFile() {
      return this.fileList
    },
    handleDownload(row) {
      DocumentApi.downloadFile(row.file.id, row.fileName);
    },
    handleViewDoc(row) {
      const url = process.env.VUE_APP_BASE_API + `/doc/file/download/${row.file.id}?Authorization=Bearer ${getToken()}`
      window.open(url)
    },
    resize() {
      debounce(this.$nextTick(() => {
        if (this.$refs && this.$refs.myTableFrame) {
          this.tableHeight = `${this.$refs.myTableFrame.clientHeight - 2}px`
        }
      }), 500, true)
    }
  }
}
</script>
<style lang="scss">
  @import "@/styles/apl-dialog.scss";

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

  .status-loading {
    line-height: 26px;
    flex: 1;
    font-size: 12px;
    font-weight: 700;
    color: blue;
  }
</style>
