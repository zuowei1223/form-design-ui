<template>
  <div style="padding: 12px 0;" class="result-area" v-bind="$attrs"v-on="$listeners">
    <div v-if="isLoad" class="result-area">
      <div class="header" style="display: flex; padding: 10px 0;">
        <el-divider direction="vertical" />
        <div>要求提交的成果物</div>
        <div
          v-if="false"
          class="button-groups"
          style="flex: 1; display: flex; justify-content: flex-end; margin-right: 20px;"
        >
          <el-button
            size="mini"
            type="text"
            style="padding: 0; font-size: 14px;"
            @click="handleAdd"
          >新增</el-button>
        </div>
      </div>
      <el-table
        :data="tableData"
        :max-height="400"
        border
        class="detail-table auto"
        size="mini"
      >
        <el-table-column label="序号" width="50" type="index" />
        <!-- <el-table-column label="附件类型" prop="type" width="120" /> -->
        <el-table-column prop="name" label="成果物名称" width="160">
          <template slot-scope="scope">
            <span :style="{color: scope.row.required ? 'red' : ''}">{{ scope.row.required ? '* ' : '' }}{{ scope.row.name }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="description" label="成果物说明" width="160">
          <template slot-scope="scope">
            <span :style="{color: scope.row.required ? 'red' : ''}">{{ scope.row.description }}</span>
          </template>
        </el-table-column>
        <el-table-column label="附件" align="left" header-align="center">
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              @click="handleViewDoc(scope.row)"
            >{{ getFileName(scope.row) }}
            </el-button>
          </template>
        </el-table-column>
        <el-table-column v-if="editable" width="80" label="附件" align="center" header-align="center">
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              @click="handleUpload(scope.row)"
            >上传
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <EMUpload
        v-if="uploadVisible"
        :visible.sync="uploadVisible"
        :multiple="false"
        @upload="uploadFile"
      />
      <EMImageViewer
        v-if="showImageViewer"
        :initial-index="showImageIndex"
        :url-list="previewSrcList"
        :on-close="closeViewer"
      />
    </div>
  </div>
</template>

<script>
import { nanoid } from "@/utils";
import { getToken } from "@/utils/auth";
import EMBaseGrid from "./js/EMBaseGrid";
import DocumentApi from "@/api/system/DocumentApi";
import { getPreviewUrl } from "@/utils/FileUtil";

let prevOverflow = '';

export default {
  name: 'EMGanttResult',
  mixins: [EMBaseGrid],
  props: {
    isAdd: {
      type: Boolean,
      default: false
    },
    isEdit: {
      type: Boolean,
      default: false
    },
    resultList: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      isLoad: false,
      formCode: 'GanttResult',
      editable: false,
      tableData: [],

      previewSrcList: [],
      showImageViewer: false,
      showImageIndex: 0,
      uploadVisible: false
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const that = this
      that.tableData = that.resultList
      that.editable = that.isAdd || that.isEdit
      that.tableData.forEach(item => {
        if (!item.file) {
          that.$set(item, "file", [])
        }
      })
      that.$nextTick(() => {
        that.isLoad = true
      })
    },
    isRequiredDoc() {
      const that = this
      const errors = []
      that.tableData.forEach(row => {
        // 判断必填项是否
        if (row.required && !(row.file && row.file[0])) {
          errors.push(row.name + " 必须上传")
        }
      })
      return errors.length > 0 ? errors.join("；") : true
    },
    getResultDoc() {
      return JSON.stringify(this.tableData)
    },
    handleAdd() {
      this.tableData.push({
        id: nanoid(),
        type: '',
        name: '',
        description: '',
        required: true
      })
    },
    getFileName(row) {
      const file = row.file && row.file[0]
      if (file) {
        return file.fileName || row.name
      }
      return ""
    },
    handleUpload(row) {
      // 上传附件
      this.uploadVisible = true
      this.currentRow = row
    },
    uploadFile(batchFileList) {
      const file = batchFileList && batchFileList[0]
      if (file && file.fileName) {
        const { id, fileName, contentType } = file
        const files = [{
          id,
          fileName,
          contentType
        }]
        this.$set(this.currentRow, "file", files)
      }
    },
    handleDownload(file) {
      DocumentApi.downloadFile(file.id, file.fileName);
    },
    handleViewDoc(row) {
      const file = row.file && row.file[0] || null
      if (file) {
        const contentType = file.contentType || ""
        if (this.isImageContent(contentType)) {
          // 图片预览
          this.getUrls(row)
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
    getUrls(row) {
      const that = this
      // 解析所有的图片
      const imageData = row.file.filter(file => that.isImageContent(file && file.contentType || ""))
      that.previewSrcList = []
      imageData.forEach(file => {
        that.previewSrcList.push(that.getDocUrl(file))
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
