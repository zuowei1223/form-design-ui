<template>
  <div style="padding-top: 12px;" v-bind="$attrs" v-on="$listeners">
    <EMTableHeader
      title="附件"
      :form-code="formConf.formCode"
      :is-edit="formConf.isEdit || formConf.isAdd"
      :conf="headerConfig"
      @tb-click="handleTbClick"
    />
    <el-table :data="tableData" :height="tableHeight > 0 ? tableHeight : null" border size="mini">
      <el-table-column label="序号" width="50" type="index" />
      <!-- <el-table-column label="附件类型" prop="type" width="120" /> -->
      <el-table-column label="附件名称" prop="name">
        <template slot-scope="scope">
          <el-link
            type="primary"
            :underline="false"
            @click="handleViewDoc(scope.row)"
          >{{ scope.row.name }}</el-link>
        </template>
      </el-table-column>
      <el-table-column prop="fileSize" label="文件大小" width="100" :formatter="fileSizeFormatter" />
      <el-table-column prop="creationName" label="上传人" width="100" />
      <el-table-column prop="creationDate" label="上传时间" width="140" :formatter="dateFormatter" />
      <el-table-column label="操作" width="160">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            @click="handleViewDoc(scope.row)"
          >预览</el-button>
          <el-button
            size="mini"
            type="text"
            @click="handleDownload(scope.row)"
          >下载</el-button>
          <el-button
            v-if="formConf.isEdit === true || formConf.isAdd === true"
            size="mini"
            type="text"
            @click="handleDelete(scope.$index, scope.row)"
          >删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <EMUpload
      v-if="uploadVisible"
      :visible.sync="uploadVisible"
      :is-image="isImage(item)"
      :multiple="true"
      @upload="uploadFile"
    />
    <EMImageViewer
      v-if="showImageViewer"
      :initial-index="showImageIndex"
      :url-list="previewSrcList"
      :on-close="closeViewer"
    />
    <ObjectAddendumModal v-if="showAddendumModal" :visible.sync="showAddendumModal" :source="formConf.formCode" :source-id="addendumId" @change="handleAddendumObjectCallback" @submit="loadData" />
    <ObjectSelectArchivesModal v-if="showSelectArchivesModal" :visible.sync="showSelectArchivesModal" :source="formConf.formCode" :project-id="selectArchivesProjectId" @choose="uploadFile" />
  </div>
</template>
<script>
import DocumentApi from "@/api/system/DocumentApi";
import EMBaseGrid from "@/components/ui/comp/js/EMBaseGrid";
import { nanoid } from "@/utils";
import { getToken } from "@/utils/auth";
import { mapGetters } from "vuex";
import { getPreviewUrl } from "@/utils/FileUtil";

let prevOverflow = '';

export default {
  name: 'EMAttachmentList',
  components: {
    ObjectAddendumModal: () => import("@/views/xpm/object/ObjectAddendumModal.vue"),
    ObjectSelectArchivesModal: () => import("@/views/xpm/object/ObjectSelectArchivesModal.vue")
  },
  mixins: [EMBaseGrid],
  props: {
    item: {
      type: Object,
      required: true
    },
    config: {
      type: Object,
      required: true
    },
    formConf: {
      type: Object,
      required: true
    },
    entity: {
      type: Object,
      required: true
    },
    cacheDocList: {
      type: Array,
      default: () => []
    },
    isLocalData: {
      type: Boolean,
      default: false
    },
    tableHeight: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      isDetailGrid: true,
      formCode: 'Document',
      headerConfig: {
        visible: true,
        showTitle: false,
        showScenes: false,
        showButtons: true,
        showSearch: false,
        buttonStyle: 'icon',
        buttonItems: []
      },
      tableData: [],
      previewSrcList: [],
      showImageViewer: false,
      showImageIndex: 0,
      uploadVisible: false
    }
  },
  computed: {
    ...mapGetters([
      'user'
    ])
  },
  mounted() {
    const that = this
    if (this.item && that.item.toolbar) {
      const { visible, showTitle, buttonStyle } = that.item.toolbar
      Object.assign(that.headerConfig, { visible, showTitle, buttonStyle })
    }
    if (!that.formConf.isView && that.item.hasUpload) {
      if (that.headerConfig.buttonItems.findIndex(e => e.code === 'btn_add_default') === -1) {
        that.headerConfig.buttonItems.push({
          icon: 'el-icon-plus',
          code: 'btn_add_default',
          name: '上传附件'
        })
      }
    }
    if (!that.formConf.isView && that.item.hasSelect) {
      if (that.headerConfig.buttonItems.findIndex(e => e.code === 'btn_select_archives_default') === -1) {
        that.headerConfig.buttonItems.push({
          icon: 'el-icon-plus',
          code: 'btn_select_archives_default',
          name: '选择附件'
        })
      }
    }
    if (that.formConf.isView && that.entity && that.entity.auditorId) {
      if (that.formConf.authorities && that.formConf.authorities[0] && that.formConf.authorities[0].children) {
        const btn = that.formConf.authorities[0].children.find(item => item.buttonCode === 'btn_addendum_default' && item.authorized);
        if (btn && that.headerConfig.buttonItems.findIndex(e => e.code === 'btn_addendum_default') === -1) {
          that.headerConfig.buttonItems.push({
            icon: 'el-icon-plus',
            code: 'btn_addendum_default',
            name: '追加附件'
          })
        }
      }
    }

    if (Array.isArray(that.cacheDocList)) {
      that.tableData = [].concat(that.cacheDocList)
    }
    if (!this.isLocalData) {
      that.loadData()
    }
  },
  methods: {
    loadData() {
      const vm = this
      if (vm.formConf.isDraft) {
        vm.tableData = vm.formConf.detailsData[vm.config.componentId] || vm.formConf.detailsData[vm.formCode] || []
        vm.isLoaded = true
        vm.doLayoutTable()
      } else {
        if (vm.entity.id) {
          DocumentApi.getDocuments(vm.entity.id).then(res => {
            vm.tableData = res.data.rows || []
            vm.doLayoutTable()
          })
        }
      }
    },
    isImage(item) {
      return item.__config__.tag === 'el-upload' && item.type === 'upload-image'
    },
    handleAdd() {
      this.uploadVisible = true
    },
    uploadFile(batchFileList) {
      batchFileList.forEach(file => {
        this.tableData.push({
          id: nanoid(),
          type: 'default',
          code: null,
          name: file.fileName,
          file: file,
          entityId: null,
          formId: null,
          keywords: null,
          status: false,
          audited: false,
          operate: 'add',
          creationDate: new Date(),
          creationName: this.user.realname
        })
      })
    },
    handleDelete(index, row) {
      this.tableData.splice(index, 1)
    },
    handleDownload(row) {
      window.open(`/server_cgi/api/doc/file/download/${row.file.id}?Authorization=Bearer ${getToken()}`);
      // DocumentApi.downloadFile(row.file.id, row.name);
    },
    handleViewDoc(item) {
      if (item.file && item.file.id) {
        const contentType = item.file.contentType || ""
        if (this.isImageContent(contentType)) {
          // 图片预览
          this.getUrls()
          const url = this.getDocUrl(item.file)
          this.showImageIndex = this.previewSrcList.findIndex(x => x === url)
          if (this.showImageIndex > -1) {
            prevOverflow = document.body.style.overflow
            document.body.style.overflow = 'hidden'
            this.showImageViewer = true
          }
        } else {
          const url = getPreviewUrl(item.file)
          if (url) {
            window.open(url)
          } else {
            this.handleDownload(item)
          }
        }
      }
    },
    addDocumentFiles(files) {
      if (Array.isArray(files)) {
        files.forEach(file => {
          this.tableData.push({
            id: nanoid(),
            type: 'default',
            code: null,
            name: file.fileName,
            file: file,
            entityId: null,
            formId: null,
            keywords: null,
            status: false,
            audited: false,
            operate: 'add'
          })
        })
      }
    },
    getUrls() {
      const that = this
      // 解析所有的图片
      const imageData = that.tableData.filter(x => that.isImageContent(x.file && x.file.contentType || ""))
      that.previewSrcList = []
      imageData.forEach(x => {
        that.previewSrcList.push(that.getDocUrl(x.file))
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
    dateFormatter(row, column, cellValue, index) {
      return window.moment(cellValue || row[column.property]).format("YYYY-MM-DD HH:mm")
    },
    fileSizeFormatter(row, column, cellValue, index) {
      const fileSize = row.file.fileSize
      const KB_SIZE = 1024
      const MB_SIZE = 1024 * 1024
      const GB_SIZE = 1024 * 1024 * 1024

      let out;
      if (fileSize < KB_SIZE) {
        out = fileSize + 'B'
      } else if (fileSize < MB_SIZE) {
        out = (Math.round(((fileSize * 10) / KB_SIZE)) / 10) + ' KB';
      } else if (fileSize < GB_SIZE) {
        out = (Math.round(((fileSize * 10) / MB_SIZE)) / 10) + ' MB';
      } else {
        out = (Math.round(((fileSize * 10) / GB_SIZE)) / 10) + ' GB';
      }
      return out;
    },
    closeViewer() {
      document.body.style.overflow = prevOverflow;
      this.showImageViewer = false;
    }
  }
}
</script>
