<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    custom-class="engine-uxcore-dialog"
    width="70%"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="engine-uxcore-dialog-header">
      <div class="engine-uxcore-dialog-title">选择函数</div>
    </div>
    <div class="engine-uxcore-dialog-content" style="padding: 0 10px;height: 60vh; overflow-y: auto;">
      <div class="my-tb-frame">
        <div ref="PageFrame" class="my-tb-frame-body tb-dialog-body">
          <div ref="PageHeader" class="dt-caption crm-clearfix clearfix">
            <div class="dt-title">自定义函数列表</div>
            <div class="dt-search-box">
              <el-input style="width: 200px" size="mini" />
            </div>
            <div class="dt-op-box">
              <!--<el-button size="mini" type="primary" @click="handleAddRule">新增数据规则</el-button>-->
              <el-button size="mini" type="primary" @click="handleAdd">新增函数</el-button>
            </div>
          </div>
          <div class="dt-main">
            <el-table
              ref="MainTable"
              :data="tableData"
              :height="tableHeight"
              size="mini"
              class="nowrap"
              border
            >
              <el-table-column :width="40">
                <template slot-scope="scope">
                  <el-radio v-model="selectRadio" :label="scope.row.id" class="el-table-radio" @change="handleSelected(scope.row)" />
                </template>
              </el-table-column>
              <el-table-column type="index" />
              <el-table-column prop="name" label="代码名称" width="200" />
              <el-table-column prop="code" label="Name" width="160" />
              <el-table-column prop="comment" label="描述" width="200" />
              <el-table-column prop="name_space" label="命名空间" width="150" :formatter="formatNameSpace" />
              <el-table-column prop="code_type" label="代码类别" width="150" :formatter="formatCodeType" />
              <el-table-column prop="code_lang" label="代码语言" width="150" />
              <el-table-column prop="apl_rtn" label="返回值类型" width="150" :formatter="formatAplRtn" />
              <el-table-column prop="form" label="绑定表单" width="150">
                <template slot-scope="scope">
                  {{ scope.row.form.name }}
                </template>
              </el-table-column>
              <el-table-column prop="enabled" label="状态" align="center" width="80">
                <slot slot-scope="scope">
                  <el-tag size="mini" :type="scope.row.enabled===true?'':'info'">{{ scope.row.enabled===true?'启用' : '禁用' }}</el-tag>
                </slot>
              </el-table-column>
              <el-table-column prop="modificationName" label="更新人" width="80" />
              <el-table-column prop="modificationDate" label="更新时间" width="140" :formatter="dateFormatter" />
              <el-table-column fixed="right" label="操作" width="60px">
                <template slot-scope="scope">
                  <el-button type="text" size="mini" @click="handleEdit(scope.row)">编辑</el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>
          <EmPagination :form-code="formCode" :list="tableData" :page="page" @change="onLoad" />
        </div>
      </div>
    </div>
    <div class="engine-uxcore-dialog-footer">
      <el-button type="primary" @click="onConfirm">确定</el-button>
      <el-button type="default" @click="onClose">取消</el-button>
    </div>
    <AplAdd
      v-if="addModal"
      :visible.sync="addModal"
      :is-edit="isEdit"
      :data-id="currentDataId"
      :form-id="formId"
      :name-space="nameSpace"
      :lang="lang"
      :button="button"
      @change="onLoad"
    />
  </el-dialog>
</template>
<script>
import AplAdd from './AplAdd'
import EmPagination from "@/views/components/EmPagination";
import { getDefaultPage } from "@/utils/Pagination";
import FormAplApi from "@/api/metadata/FormAplApi";
import { NSList } from "@/fx/APLNameSpace";

export default {
  components: {
    EmPagination,
    AplAdd
  },
  props: {
    formId: [String, Number],
    nameSpace: [String, Number],
    lang: [String, Number],
    button: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      formCode: 'FormApl',
      // 数据
      tableHeight: 200,
      page: getDefaultPage(),
      selectRadio: null,
      selected: null,
      tableData: [],
      addModal: false,
      currentDataId: null,
      isEdit: false
    }
  },
  mounted() {
    this.onLoad()
    window.onresize = () => this.resize()
    this.$nextTick(() => {
      this.resize()
    })
  },
  methods: {
    onLoad() {
      const params = {}
      if (this.formId) {
        params['form.id'] = this.formId
      }
      if (this.nameSpace) {
        params.name_space = this.nameSpace
      }
      if (this.lang) {
        params.code_lang = this.lang
      }
      FormAplApi.queryPage(this.page, params).then(res => {
        this.tableData = res.data.rows || []
        this.page.totalRows = res.data.totalRows
      })
    },
    handleAddRule() {
      // todo : 开发中
      const vm = this
      vm.$message.error('数据规则开发中')
    },
    handleAdd() {
      this.addModal = true
      this.isEdit = false
      this.currentDataId = null
    },
    handleEdit(row) {
      this.addModal = true
      this.isEdit = true
      this.currentDataId = row.id
    },
    handleSelected(row) {
      this.selected = row
    },
    formatNameSpace(row, column, cellValue, index) {
      const ns = NSList.find(e => {
        return e.code === cellValue
      });
      return ns.name || '--';
    },
    formatCodeType(row, column, cellValue, index) {
      return cellValue === 'function' ? '函数' : cellValue;
    },
    formatAplRtn(row, column, cellValue, index) {
      return cellValue;
    },
    dateFormatter(row, column, cellValue, index) {
      return window.moment(cellValue || row[column.property]).format("YYYY-MM-DD HH:mm")
    },
    onConfirm() {
      this.$emit('select', this.selected)
      this.onClose()
    },
    onClose() {
      this.$emit('update:visible', false)
    },
    resize() {
      this.$nextTick(() => {
        if (this.$refs && this.$refs.PageHeader && this.$refs.PageFrame) {
          this.tableHeight = this.$refs.PageFrame.clientHeight - this.$refs.PageHeader.clientHeight - 42 - 10;
        }
      });
    }
  }
}
</script>
<style lang="scss">
  .tb-dialog-body {
    .dt-caption {
      position: relative;
      height: 56px;
      display: flex;
      align-items: center;
      background-color: #fff;
      // z-index: 600;

      .dt-title {
        float: left;
        margin-right: 8px;
        font-size: 16px;
        line-height: 30px;
        position: relative;
        color: #181c25;
      }

      .dt-search-box {
        flex: 1;
      }

      .dt-op-box {
        position: relative;
        float: right;
      }
    }
  }
</style>
