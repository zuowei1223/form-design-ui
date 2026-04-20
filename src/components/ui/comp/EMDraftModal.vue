<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    :destroy-on-close="true"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    top="0"
    width="880px"
    height="580px"
    custom-class="fx-dialog"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="el-dialog__title">草稿箱</div>
    <div class="fx-body-wrap" style="padding: 16px 24px; height: 60vh;">
      <div ref="PageFrame" class="my-tb-frame" style="height: 95%;">
        <div ref="PageHeader" style="position: relative;">
          <div class="dt-op-box">
            <div class="dt-btn-groups">
              <el-button type="primary" class="pms-button-primary" size="mini" @click.stop="handleDeleteMany()">删除</el-button>
            </div>
          </div>
        </div>
        <div class="my-tb-frame-body tb-dialog-body">
          <el-table
            :ref="elMyTable"
            :data="tableData"
            :height="tableHeight"
            size="mini"
            class="nowrap"
            border
            :row-style="{'cursor': 'default'}"
            @selection-change="handleSelectionChange"
          >
            <el-table-column type="index" width="40px" />
            <el-table-column type="selection" />
            <el-table-column prop="form[name]" label="表单" width="200px">
              <template slot-scope="scope">
                <el-button size="mini" type="text" @click="onRowClick(scope.row)">{{ scope.row.form['name'] }}</el-button>
              </template>
            </el-table-column>
            <el-table-column prop="title" label="标题">
              <template slot-scope="scope">
                <el-button size="mini" type="text" @click="onRowClick(scope.row)">{{ scope.row.title }}</el-button>
              </template>
            </el-table-column>
            <el-table-column prop="modificationDate" label="最后修改时间" width="140px" :formatter="dateFormatter" />
            <el-table-column label="操作" width="80px" fixed="right">
              <template slot-scope="scope">
                <el-button type="text" size="mini" @click="handleDelete($event, scope.row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
    </div>
    <ObjectEditModal
      v-if="selected && editVisible"
      :visible.sync="editVisible"
      :is-edit="true"
      :is-draft="true"
      :draft="selected"
      @change="onChange"
    />
  </el-dialog>
</template>
<script>
import ObjectEditModal from "@/views/xpm/object/ObjectEditModal";
import DraftBoxApi from "@/api/system/DraftBoxApi";
import { debounce } from "@/utils";

export default {
  name: 'EMDraftModal',
  components: {
    ObjectEditModal
  },
  data() {
    return {
      elMyTable: 'elMainTable',
      tableHeight: 200,
      selection: [],
      tableData: [],
      isLoaded: false,
      loading: false,
      editVisible: false,
      selected: null
    }
  },
  mounted() {
    this.loadData()
    window.onresize = () => this.resize()
    this.resize()
  },
  methods: {
    resize() {
      debounce(this.$nextTick(() => {
        if (this.$refs && this.$refs.PageHeader && this.$refs.PageFrame) {
          this.tableHeight = this.$refs.PageFrame.clientHeight - this.$refs.PageHeader.clientHeight - 42;
        }
      }), 500, true)
    },
    loadData() {
      DraftBoxApi.queryList().then(res => {
        this.tableData = res.data.rows || []
        this.isLoaded = true
      })
    },
    onRowClick(row, column, event) {
      this.editVisible = true
      this.selected = row
    },
    onChange() {
      this.loadData()
    },
    handleSelectionChange(val) {
      this.selection = val
    },
    handleDelete($event, row) {
      $event.stopPropagation()
      DraftBoxApi.deleteById(row.id).then(res => {
        if (res.data.success === true) {
          this.loadData()
        }
      }).catch(e => {
        // Empty
      })
    },
    handleDeleteMany() {
      const that = this
      if (!that.selection || that.selection.length === 0) {
        that.$message.error('请选择一条数据')
        return
      }
      const ids = []
      that.selection.forEach(e => {
        ids.push(e.id)
      })
      DraftBoxApi.deleteMany('DraftBox', ids).then(res => {
        if (res.data.success === true) {
          that.loadData()
        }
      }).catch(e => {
        // Empty
      })
    },
    dateFormatter(row, col) {
      // eslint-disable-next-line no-undef
      return row[col.property] ? moment(row[col.property]).format("YYYY-MM-DD HH:mm") : ''
    },
    onClose() {
      this.$emit('update:visible', false)
    }
  }
}
</script>
<style lang="less" scoped>
.dt-op-box {
  flex: 1;
  margin-top: 5px;
  margin-bottom: 5px;
  margin-right: 10px;
  text-align: right;

  .dt-btn-groups {
    font-size: 13px;

    .el-button + .el-button {
      margin-left: 6px;
    }
  }

  .dt-control-groups {
    .icon-button {
      font-size: 18px;
      padding: 5px;
    }
  }
}
</style>
