<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    top="0"
    width="680px"
    custom-class="fx-dialog dialog-upload"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="el-dialog__title">上传文件</div>
    <div class="fx-body-wrap" style="max-height: 70vh;">
      <div v-if="isLoaded" class="fx-body-inner">
        <div class="dialog-con">
          <input ref="fileInput" type="file" :accept="acceptContent" :multiple="multiple ? 'multiple' : false" name="file" style="display: none;" @change="uploadFile">
          <div class="header">
            <el-button type="primary" size="small" @click="addFile">添加文件</el-button>
            <span v-if="totalFiles > 0" class="total-summary">您共选择了{{ totalFiles }}个文件，大小共{{ totalSize }}</span>
          </div>
          <div class="list-header b-g-clear">
            <span class="td-name">文件名</span>
            <span class="td-size">大小</span>
            <span class="td-status">状态</span>
            <span class="td-operate">操作</span>
          </div>
          <div class="list-box" @dragover="fileDragover" @drop="fileDrop">
            <ul class="j-list">
              <li v-for="(item, index) in batchFileList" :key="index">
                <span class="td-name"><i style="margin-right: 4px;" class="crm-ico-file crm-ico-unknown" />{{ item.fileName }}</span>
                <span class="td-size">{{ formatFileSize(item.fileSize) }}</span>
                <span class="td-status">
                  <i v-show="item.status === 'success'" class="el-icon-success" />
                  <i v-show="item.status === 'error'" class="el-icon-error" />
                  <em>{{ statusText(item) }}</em>
                </span>
                <span class="td-operate">
                  <a href="javascript:" class="j-del btn-del" @click="delFile(item)">删除</a>
                  <!--<a href="javascript:;" class="j-again btn-again" v-show="item.status === 'error'" @click="sendFileAgain">重试</a>-->
                </span>
              </li>
            </ul>
            <div v-show="batchFileList.length === 0" class="drop-area" style="display: block;">将文件 或者 单个文件夹拖至此区域进行上传</div>
          </div>
          <div class="upload-tip">
            <p>单个文件最大支持<em class="limit-num"> {{ maxFleSize }} </em>MB,类型为 Word、Excel、PPT、Pdf的文件支持在线预览</p>
            <p>每次只能拖一个文件夹，不可文件夹和文件一起拖动，且文件夹内最多可读取<em class="limit-num">100</em>个文件</p>
          </div>
        </div>
      </div>
    </div>
    <div slot="footer" class="dialog-footer">
      <el-progress v-show="loading" :percentage="uploadPercentage" class="upload-progress" />
      <el-button type="primary" size="small" :loading="loading" @click="onUpload()">上传</el-button>
      <el-button type="default" size="small" :disabled="loading" @click="onClose()">取消</el-button>
    </div>
  </el-dialog>
</template>
<script>
import { nanoid } from '@/utils'

// const MAX_FILE_SIZE = 500 * 1024 * 1024
const TEN_MB_SIZE = 10 * 1024 * 1024
const MB_SIZE = 1024 * 1024
const KB_SIZE = 1024

export default {
  name: 'EMUpload',
  props: {
    isExcel: Boolean,
    isImage: Boolean,
    multiple: Boolean,
    accept: String,
    limit: Number
  },
  data() {
    return {
      isLoaded: false,
      loading: false,
      maxFleSize: 500,
      uploadPercentage: 0,
      batchFileList: []
    }
  },
  computed: {
    acceptContent() {
      if (this.accept) {
        return this.accept
      }
      if (this.isImage) {
        return 'image/*'
      }
      if (this.isExcel) {
        return 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      }
      return null
    },
    totalFiles() {
      return this.batchFileList.length
    },
    totalSize() {
      let totalSize = 0
      this.batchFileList.forEach(e => {
        totalSize += e.fileSize
      })
      return this.formatFileSize(totalSize)
    }
  },
  mounted() {
    this.isLoaded = true
    this.maxFleSize = Number(this.$store.state.app.globalConfig['EM2_FILE_MAX_SIZE'] || 500)
  },
  methods: {
    addFile() {
      this.$refs.fileInput.click();
    },
    uploadFile(e) {
      this.transferFiles(e.target.files)
    },
    // 拖拽上传
    fileDragover(e) {
      e.preventDefault()
    },
    fileDrop(e) {
      e.preventDefault()
      const { items = [] } = e.dataTransfer
      const files = this.multiple === true ? e.dataTransfer.files : e.dataTransfer.files[0]
      // 只上传第一个文件夹
      const [item] = items
      if (!item || !item.webkitGetAsEntry) {
        return this.transferFiles(files)
      }
      // 如果是文件直接返回文件
      const entry = item.webkitGetAsEntry()
      if (entry.isFile) {
        return this.transferFiles(files)
      } else {
        this.getEntryDirectoryFiles(entry).then(files => {
          return this.transferFiles(files)
        })
      }
    },
    getEntryDirectoryFiles(entry) {
      const reader = entry.createReader()
      // 一次最多只能读100，防止出现文件夹内文件个数过多，加一个变量收集最新的结果
      let res = []
      return read()

      async function read() {
        const files = await new Promise((resolve, reject) =>
          reader.readEntries((entries) => {
            // 只上传一层文件，过滤文件夹中包含的文件夹
            const fileEntries = entries.filter((entry) => entry.isFile)
            const filesPromise = fileEntries.map((entry) => new Promise((resolve) => entry.file((file) => resolve(file))))
            Promise.all(filesPromise).then(resolve)
          }, reject)
        )
        // 保存当前读取文件
        res = [...res, ...files]
        // chrome浏览器一次读取最多获取100个文件，多于100个需要再次读取
        if (files.length < 100) {
          return res
        }
        return read()
      }
    },
    statusText(item) {
      return item.status === 'wait' ? '等待上传' : item.status === 'success' ? '上传成功' : '上传失败'
    },
    transferFiles(files) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        if (!file) return
        if (file.size > this.maxFleSize * 1024 * 1024) {
          this.$message.error(`文件大小不能超过${this.maxFleSize}M`)
          continue
        }
        const index = this.batchFileList.findIndex(e => e.fileSize === file.size && e.fileName === file.name)
        if (index === -1) {
          // 去重
          const add = {
            phantomId: nanoid(),
            fileName: file.name,
            fileSize: file.size,
            contentType: file.type,
            filePath: '',
            file: file,
            status: 'wait',
            opt: 'add'
          }
          if (this.multiple) {
            this.batchFileList.push(add)
          } else {
            this.batchFileList = [add]
          }
        }
      }
    },
    delFile(file) {
      const index = this.batchFileList.findIndex(e => e.fileName === file.fileName && e.fileSize === file.fileSize)
      if (index > -1) {
        this.batchFileList.splice(index, 1)
        this.$refs.fileInput.value = ''
      }
    },
    formatFileSize(fileSize) {
      if (fileSize > TEN_MB_SIZE) {
        return Math.round(fileSize / MB_SIZE) + ' MB'
      } else if (fileSize > MB_SIZE) {
        return Math.round((fileSize / MB_SIZE) * 100) / 100 + ' MB'
      } else if (fileSize > KB_SIZE) {
        return Math.round((fileSize / KB_SIZE) * 100) / 100 + ' KB'
      }
      return '1 KB'
    },
    onUpload() {
      if (this.batchFileList.length === 0) {
        this.$message.error('请选择文件！')
        return
      }
      this.loading = true
      const formData = new FormData();
      if (this.multiple !== true) {
        this.batchFileList.length = 1
      }
      let waitFile = 0
      this.batchFileList.forEach(file => {
        // 批量增加文件
        if (file.status !== 'success') {
          formData.append('files', file.file)
          waitFile++
        }
      })
      if (waitFile === 0) {
        this.$emit('change', this.batchFileList)
        this.onClose()
      }
      this.$request.upload(`/doc/file/batchUpload`, formData, (uploadPercentage) => {
        this.uploadPercentage = uploadPercentage
      }).then(res => {
        const rows = res.data.rows || []
        let success = true
        this.batchFileList.forEach(file => {
          const uploaded = rows.find(row => file.fileName === row.fileName && file.fileSize === row.fileSize)
          if (uploaded && uploaded.id) {
            file.id = uploaded.id
            file.status = 'success'
            delete file.file
          } else {
            success = false
            file.status = 'error'
          }
          file.isUpload = true
        })
        if (success) {
          // 所有文件都上传成功，则关闭上传文件对话框
          this.$emit('upload', this.batchFileList)
          this.onClose()
        }
        this.loading = false
      }).catch(() => {
        this.loading = false
      })
    },
    sendFileAgain(file) {

    },
    onClose() {
      this.entity = null;
      this.$emit('update:visible', false)
    }
  }
}
</script>
<style lang="scss">
  .dialog-upload {
    .dialog-con {
      display: flex;
      flex-direction: column;

      .td-name {
        width: 200px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        border: none;
      }

      .td-size {
        width: 120px;
      }

      .td-status {
        width: 90px;
      }

      .td-operate {
        width: 130px;
      }

      .header {
        padding-bottom: 15px;

        .total-summary {
          position: absolute;
          right: 30px;
          top: 40px;
        }
      }

      .list-header {
        display: flex;
        flex-direction: row;
        background-color: #f2f4f6;
        line-height: 28px;
        border: 1px solid #d8d8d8;
        font-size: 12px;

        span {
          float: left;
          padding-left: 10px;
          border-left: 1px solid #d8d8d8;
          color: #999;
        }
      }

      .list-box {
        height: 205px;
        overflow-y: auto;
        border: 1px solid #d8d8d8;
        border-top: none;
        background-color: #fffaf0;
        font-size: 12px;

        li {
          width: 100%;
          border-bottom: 1px dotted #e5e5e5;
          overflow: hidden;
        }

        span {
          float: left;
          padding-left: 10px;
          height: 34px;
          line-height: 34px;
        }

        .td-status {
          .el-icon-error {
            color: #f56c6c;
          }

          .el-icon-success {
            color: #67c23a;
          }
        }

        .td-operate {
          width: 120px;
          padding-left: 13px;

          a {
            margin-right: 5px;
          }
        }

        .drop-area {
          height: 203px;
          line-height: 180px;
          font-size: 24px;
          color: #a8a5a4;
          text-align: center;
        }
      }

      .upload-tip {
        color: #999;
        font-size: 12px;
      }
    }

    .upload-progress {
      width: 300px;
      float: left;
      padding-top: 10px;
      margin-left: -20px;
    }
  }
</style>
