<template>
  <div class="el-col el-col-24" style="padding-top: 12px;">
    <EMTableHeader
      :form-code="'WorkflowList'"
      :conf="headerConfig"
      title="审批记录"
      @tb-click="handleTbClick"
    />
    <WFSGraphView v-if="showGraph" :data-id="entity.id" :flow-id="workflowId" />
    <div v-else>
      <el-table
        :data="hisList"
        border
        size="mini"
      >
        <el-table-column label="序号" width="50" type="index" />
        <el-table-column prop="taskName" label="任务名称" width="100" />
        <el-table-column prop="action" label="类型" width="100" align="center" :formatter="actionFormatter" />
        <el-table-column prop="assignee" label="审批人">
          <template slot-scope="scope">{{ scope.row.assignee && scope.row.assignee.realname || '' }}</template>
        </el-table-column>
        <el-table-column prop="approver" label="办理人">
          <template slot-scope="scope">
            <div v-if="scope.row.approver && scope.row.approver.signId" style="height: 26px;">
              <img :src="getSignImg(scope.row.approver)" style="height: 22px; margin: 2px;">
            </div>
            <span v-else>{{ scope.row.approver && scope.row.approver.realname || '' }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="assignDatetime" label="接收时间" width="120" align="right" header-align="center" :formatter="dateFormatter" />
        <el-table-column prop="todoType" label="节点状态" width="100" align="center">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.todoType === 'START' || scope.row.todoType === 'CLAIM' || scope.row.todoType === 'ADDSIGN' || scope.row.todoType === 'DELEGATE'" type="primary" size="mini">{{ scope.row.todoTypeDesc }}</el-tag>
            <el-tag v-else-if="scope.row.todoType === 'AGREE' || scope.row.todoType === 'READ' || scope.row.todoType === 'ADDSUBMIT'" type="success" size="mini">{{ scope.row.todoTypeDesc }}</el-tag>
            <el-tag v-else-if="scope.row.todoType === 'DISAGREE' || scope.row.todoType === 'BACK'" type="danger" size="mini">{{ scope.row.todoTypeDesc }}</el-tag>
            <span v-else>{{ scope.row.todoTypeDesc }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="completedDatetime" label="办理时间" width="120" align="right" header-align="center" :formatter="dateFormatter" />
        <el-table-column prop="comments" label="办理意见">
          <template slot-scope="scope">
            <div style="white-space: pre-line;"> {{ scope.row.comments }} </div>
          </template>
        </el-table-column>
        <el-table-column prop="addSignComments" label="备注" />
        <el-table-column prop="reminders" label="催办次数" align="right" header-align="center" width="70" />
        <el-table-column prop="attachments" label="附件"  width="160">
          <template slot-scope="scope">
            <div v-for="(attachment, index) in scope.row.attachments" :key="index">
              {{ attachment.name }}
              <el-button
                size="mini"
                type="text"
                @click="handleViewDoc(attachment)"
              >预览</el-button>
              <el-button
                size="mini"
                type="text"
                @click="handleDownload(attachment)"
              >下载</el-button>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="" label="操作" width="80" fixed="right">
          <template slot-scope="scope">
            <el-button v-if="scope.row.canCallbackProcess" type="text" size="mini" @click="handleCancelProcess(scope.row)">撤销审批</el-button>
            <el-button v-if="canRemindTask(scope.row)" type="text" size="mini" @click="handleRemindTask(scope.row)">催办</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <EMImageViewer
      v-if="showImageViewer"
      :initial-index="showImageIndex"
      :url-list="previewSrcList"
      :on-close="closeViewer"
    />
  </div>
</template>

<script>
import { getToken } from "@/utils/auth";
import EMCommon from "@/components/ui/form/js/EMCommon";
import WorkflowApi from "@/api/WorkflowApi";
import WorkflowListApi from "@/api/WorkflowListApi";
import WFSGraphView from "@/views/admin/workflow/view/WFSGraphView";
import { mapGetters } from "vuex";
import { MessageBox } from "element-ui";
import { getPreviewUrl } from "@/utils/FileUtil";

let prevOverflow = '';

export default {
  name: "EMApproveDetail",
  components: {
    WFSGraphView
  },
  mixins: [EMCommon],
  data() {
    return {
      showGraph: false,
      headerConfig: {
        visible: true,
        showTitle: false,
        showScenes: false,
        showButtons: true,
        showSearch: false,
        // buttonStyle: 'text',
        buttonItems: [
          {
            hidden: false,
            name: '显示流程图',
            code: 'view_graph',
            buttonStyle: 'icon',
            icon: 'el-icon-menu'
          }
        ]
      },
      hisList: [],
      previewSrcList: [],
      showImageIndex: 0,
      showImageViewer: false
    }
  },
  computed: {
    ...mapGetters([
      'user'
    ]),
    workflowId() {
      return this.entity['workflow_id'] || this.entity['WORKFLOW_ID']
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      this.loadData()
    },
    loadData() {
      const that = this;
      if (that.entity.id) {
        WorkflowListApi.getHistories(null, that.entity.id).then(res => {
          that.hisList = res.data.rows || []
          if (!that.entity.auditorId && that.hisList.length > 0) {
            const startNode = that.hisList.find(x => x.action === 'Applay' && x.nodeType === 'Start')
            if (startNode && startNode.approver && startNode.approver.id === that.user.id) {
              that.headerConfig.buttonItems = [
                {
                  hidden: false,
                  isPermButton: true,
                  name: '撤回流程',
                  code: 'callback',
                  buttonStyle: 'text',
                  icon: 'el-icon-top-left'
                },
                {
                  hidden: false,
                  name: '显示流程图',
                  code: 'view_graph',
                  buttonStyle: 'icon',
                  icon: 'el-icon-menu'
                }
              ]
            }
          }
        })
      }
    },
    handleTbClick(command, item) {
      if (command === 'refresh') {
        this.loadData()
      } else if (command === 'view_graph') {
        this.showGraph = !this.showGraph
      } else if (command === 'callback') {
        if (this.entity.workflow_id) {
          WorkflowApi.callback(this.entity.workflow_id).then(res => {
            if (res.data.success === true) {
              this.$message.success('流程已撤回')
              this.loadData()
            } else {
              this.$error(res.data.errorCode, res.data.errorMessage)
            }
          })
        } else {
          this.$message.error('请选择一条数据')
        }
      }
    },
    dateFormatter(row, column, cellValue, index) {
      const val = cellValue || row[column.property]
      return val ? window.moment(val).format("YYYY-MM-DD HH:mm") : ''
    },
    actionFormatter(row, column, cellValue, index) {
      const val = cellValue || row[column.property];
      let resultVal = '--';
      switch (val) {
        case 'Applay':
          resultVal = '发起';
          break;
        case 'Approve':
          resultVal = '审批';
          break;
        case 'Check':
          resultVal = '审核';
          break;
        case 'Inform':
          resultVal = '知会';
          break;
        case 'VirtualEnd':
          resultVal = '结束';
          break;
        case 'Empty':
          resultVal = '空节点';
          break;
      }
      return resultVal
    },
    getSignImg(user) {
      return process.env.VUE_APP_BASE_API + `/doc/file/download/${user.signId}?Authorization=Bearer ${getToken()}`
    },
    handleDownload(item) {
      if (item.file && item.file.id) {
        const url = process.env.VUE_APP_BASE_API + `/doc/file/download/${item.file.id}?Authorization=Bearer ${getToken()}`
        window.open(url)
      }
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
    getUrls() {
      const that = this
      // 解析所有的图片
      let imageData = [];
      that.hisList.forEach(e => {
        imageData = imageData.concat(e.attachments.filter(x => that.isImageContent(x.file && x.file.contentType || "")));
      })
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
    closeViewer() {
      document.body.style.overflow = prevOverflow;
      this.showImageViewer = false;
    },
    handleCancelProcess(row) {
      const that = this
      WorkflowListApi.cancelProcess(row.id).then((res) => {
        if (res) {
          that.loadData()
        }
      }).catch(() => {
        // Empty
      })
    },
    canRemindTask(row) {
      return row.actived && row.action === 'Approve' && row.assignee && row.assignee.id !== this.user.id
    },
    handleRemindTask(row) {
      if (row.assignee && row.assignee.id && row.action === 'Approve') {
        const assName = row.assignee.realname
        MessageBox.confirm(`您确定要向${assName}发送催办信息吗？`, '催办流程', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then((confirm) => {
          if (confirm) {
            WorkflowListApi.remindTask(row.id).then(res => {
              if (res.data.success === true) {
                this.$message.success('已催办')
                this.loadData()
              } else {
                this.$error(res.data.errorCode, res.data.errorMessage)
              }
            })
          }
        }).catch(() => {})
      }
    }
  }
}
</script>
