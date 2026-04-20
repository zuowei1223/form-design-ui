<template>
  <div v-bind="$attrs" class="file-upload" v-on="$listeners">
    <div v-show="attachmentListVisible" class="attachment-list">
      <input v-model="item.__vModel__" type="hidden" :name="item.__vModel__">
      <el-table :data="fileList" :border="true" size="mini">
        <!--<el-table-column prop="type" label="附件类别" width="100px" />-->
        <el-table-column prop="file" label="附件">
          <template slot-scope="scope">
            <el-link type="primary" :underline="false" @click="handleViewDoc(scope.row)">{{ scope.row.fileName }}</el-link>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="100px">
          <template slot-scope="scope">
            <el-button v-if="formConf.isEdit === true || formConf.isAdd === true" size="mini" type="text" @click="handleDelete(scope.row)">删除</el-button>
            <el-button size="mini" type="text" @click="handleDownload(scope.row)">下载</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <el-button
      v-if="uploadButtonVisible"
      :size="item.size"
      :disabled="item.disabled===true"
      type="text"
      icon="el-icon-plus"
      @click="() => {this.uploadVisible = true}"
    >
      {{ item.buttonText || '添加附件' }}
    </el-button>
    <EMUpload
      v-if="uploadVisible"
      :visible.sync="uploadVisible"
      :is-image="isImage(item)"
      :multiple="multiple"
      @upload="uploadFile"
    />
    <EMImageViewer
      v-if="showImageViewer"
      :initial-index="showImageIndex"
      :url-list="previewSrcList"
      :on-close="closeViewer"
    />
  </div>
</template>
<script>
import EMField from "@/components/ui/form/js/EMField";
import DocumentApi from "@/api/system/DocumentApi";
import { getToken } from "@/utils/auth";
import { isString } from "@/utils";
import { getPreviewUrl } from "@/utils/FileUtil";

let prevOverflow = '';

export default {
  name: 'EMAttachment',
  mixins: [EMField],
  props: {},
  data() {
    return {
      fileList: [],
      attachmentListVisible: false,
      uploadVisible: false,

      previewSrcList: [],
      showImageViewer: false,
      showImageIndex: 0
    }
  },
  computed: {
    multiple() {
      return this.item.__field__ && this.item.__field__.multiple && true
    },
    limit() {
      return Math.abs((this.multiple ? this.item.__field__.size : 1) || 1)
    },
    uploadButtonVisible() {
      if (this.isDisplay) {
        return false
      }
      const file = this.entity[this.item.__vModel__]
      if (this.formConf.isAdd || this.formConf.isEdit) {
        if (this.multiple || Array.isArray(file)) {
          return this.limit > (file && file.length || 0)
        } else {
          return !file
        }
      }
      return false
    }
  },
  mounted() {
    const vm = this
    vm.fileList = []

    const file = vm.entity[vm.item.__vModel__]
    if (file && isString(file) && file.trim()) {
      const items = file.split(",")
      DocumentApi.getFileByIds(items).then(res => {
        const rows = res.data.rows || []
        vm.fileList.push(...rows)
        const fileIds = vm.fileList.map(e => e.id)
        if (vm.multiple) {
          vm.$set(vm.entity, vm.item.__vModel__, fileIds)
        } else {
          vm.$set(vm.entity, vm.item.__vModel__, fileIds.length > 0 ? fileIds[0] : null)
        }
        this.attachmentListVisible = vm.fileList.length > 0
      })
    }
  },
  methods: {
    uploadFile(batchFileList) {
      const vm = this
      if (batchFileList && batchFileList.length > 0) {
        if (vm.multiple) {
          vm.fileList.push(...batchFileList)
          if (vm.multiple) {
            const fileIds = vm.fileList.map(e => e.id)
            vm.$set(vm.entity, vm.item.__vModel__, fileIds)
          }
        } else {
          vm.fileList = [batchFileList[0]]
          vm.$set(vm.entity, vm.item.__vModel__, vm.fileList[0].id)
        }
      }
      this.attachmentListVisible = vm.fileList.length > 0
    },
    handleDelete(data) {
      const vm = this
      const index = this.fileList.findIndex(e => e.id === data.id)
      if (index > -1) {
        this.fileList.splice(index, 1)
        if (vm.multiple) {
          const fileIds = vm.fileList.map(e => e.id)
          vm.$set(vm.entity, vm.item.__vModel__, fileIds)
        } else {
          vm.$set(vm.entity, vm.item.__vModel__, vm.fileList[0] ? vm.fileList[0].id : null)
        }
      }
      this.attachmentListVisible = this.fileList.length > 0
    },
    handleDownload(row) {
      const url = process.env.VUE_APP_BASE_API + `/doc/file/download/${row.id}?Authorization=Bearer ${getToken()}`
      window.open(url)
    },
    handleViewDoc(file) {
      if (file && file.id) {
        const contentType = file.contentType || ""
        if (this.isImageContent(contentType)) {
          // 图片预览
          this.getUrls()
          const url = this.getDocUrl(file)
          this.showImageIndex = this.previewSrcList.findIndex(x => x === url)
          if (this.showImageIndex > -1) {
            prevOverflow = document.body.style.overflow
            document.body.style.overflow = 'hidden'
            this.showImageViewer = true
          }
        } else {
          const url = getPreviewUrl(file)
          if (url) {
            window.open(url)
          } else {
            this.handleDownload(file)
          }
        }
      }
    },
    getUrls() {
      const vm = this
      // 解析所有的图片
      const imageData = this.fileList.filter(file => vm.isImageContent(file && file.contentType || ""))
      vm.previewSrcList = []
      imageData.forEach(file => {
        vm.previewSrcList.push(vm.getDocUrl(file))
      })
    },
    getDocUrl(file) {
      return process.env.VUE_APP_BASE_API + `/doc/file/download/${file.id}?Authorization=Bearer ${getToken()}`
    },
    isImageContent(contentType) {
      return ['image/jpeg', 'image/gif', 'image/png'].indexOf(contentType) > -1
    },
    isPdf(file) {
      const fileName = (file && file.fileName || "").toLowerCase()
      return fileName.endsWith(".pdf")
    },
    isMsExcel(file) {
      const fileName = (file && file.fileName || "").toLowerCase()
      return fileName.endsWith(".xls") || fileName.endsWith(".xlsx")
    },
    isMsOffice(file) {
      const fileName = (file && file.fileName || "").toLowerCase()
      return fileName.endsWith(".doc") || fileName.endsWith(".docx") || fileName.endsWith(".xls") || fileName.endsWith(".xlsx") || fileName.endsWith(".ppt") || fileName.endsWith(".pptx")
    },
    isPlainText(file) {
      const fileName = (file && file.fileName || "").toLowerCase()
      return fileName.endsWith(".txt")
    },
    closeViewer() {
      document.body.style.overflow = prevOverflow;
      this.showImageViewer = false;
    }
  }
}
</script>
<style lang="scss">
  .attachment-list {
    .el-table {
      .el-table__cell {
        padding: 0
      }
    }
  }
</style>
