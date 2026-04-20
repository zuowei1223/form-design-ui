<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    custom-class="engine-uxcore-dialog engine-full-dialog"
    width="100%"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="engine-uxcore-dialog-header">
      <div class="engine-uxcore-dialog-title">表单业务关联定义</div>
    </div>
    <div class="engine-uxcore-dialog-content" style="margin: 20px;">
      <div class="table-toolbar" style="padding: 5px; height: 36px;">
        <!--<el-input size="mini" v-model="search" placeholder="请输入查询内容" prefix-icon="el-icon-search" clearable style="width: 350px;"></el-input>-->
        <span style="float:right;">
          <el-button size="mini" type="primary" @click="handleAddRow()">添加关联表单</el-button>
          <el-button size="mini" type="primary" @click="onConfirm()">关闭</el-button>
        </span>
      </div>
      <el-table
        ref="ButtonTable"
        :data="formList"
        size="mini"
        style="width: 100%"
        border
        highlight-current-row
      >
        <el-table-column type="index" label="#" width="50" />
        <el-table-column prop="parent" label="主表">
          <template slot-scope="scope">
            <span>{{ scope.row.parent.name }}({{ scope.row.parent.code }})</span>
          </template>
        </el-table-column>
        <el-table-column prop="pField" label="主表字段">
          <template slot-scope="scope">
            <span>{{ scope.row.pField && scope.row.pField.label || '主键' }}({{ scope.row.pField && scope.row.pField.name || 'ID' }})</span>
          </template>
        </el-table-column>
        <el-table-column prop="form" label="子表">
          <template slot-scope="scope">
            <el-button type="text" size="mini" @click="handleViewForm(scope.row.form)">{{ scope.row.form.name }}({{ scope.row.form.code }})</el-button>
          </template>
        </el-table-column>
        <el-table-column prop="field" label="子表字段">
          <template slot-scope="scope">
            <el-button type="text" size="mini" @click="handleViewField(scope.row.field)">{{ scope.row.field.label }}({{ scope.row.field.name }})</el-button>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120">
          <template slot-scope="scope">
            <el-button type="text" size="mini" @click="handleDeleteRow(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <reference-edit
      v-if="editModalVisible"
      :visible.sync="editModalVisible"
      :form-conf="formConf"
      :form="entity.form"
      :data-id="selectedModelId"
      :is-edit="isEdit"
      @change="getAllFormList()"
    />
    <FormFieldEdit v-if="viewField" :visible.sync="viewField" :is-disabled="true" :data-id="currentField.id" />
    <div tabindex="0" style="width: 0px; height: 0px; overflow: hidden;">&ZeroWidthSpace;</div>
  </el-dialog>
</template>
<script>
import ReferenceEdit from "@/components/SFormDesign/design/form/ReferenceEdit";
import FormFieldEdit from "@/views/admin/form/FormFieldEdit";
import FormDefinitionApi from "@/api/metadata/FormDefinitionApi";

export default {
  name: "ReferenceModal",
  components: {
    ReferenceEdit,
    FormFieldEdit
  },
  props: {
    formConf: {
      required: true,
      type: Object
    },
    drawingList: {
      required: true,
      type: Array
    },
    entity: {
      required: true,
      type: Object
    }
  },
  data() {
    return {
      allFormList: [],
      search: "",
      isEdit: false,
      selectedModelId: null,
      editModalVisible: false,

      viewField: false,
      currentField: null
    }
  },
  computed: {
    formList() {
      let search = this.search && this.search.trim() || ""
      search = search.toLowerCase()
      if (search) {
        const list = []
        this.allFormList.forEach(form => {
          if (form.name.toLowerCase().indexOf(search) > -1 ||
              form.code.toLowerCase().indexOf(search) > -1) {
            list.push(form)
          }
        });
        return list
      }
      return this.allFormList
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      this.getAllFormList()
    },
    getAllFormList() {
      FormDefinitionApi.getAssociateForm(this.entity.form.id).then(res => {
        this.allFormList = res.data.rows || []
      })
    },
    handleAddRow() {
      this.selectedModelId = null
      this.isEdit = false
      this.editModalVisible = true
    },
    handleEditRow(index, row) {
      this.selectedModelId = row.id
      this.isEdit = true
      this.editModalVisible = true
    },
    handleViewForm(form) {
      const url = `#/admin/object/form-edit/${form.id}`
      window.open(url)
    },
    handleViewField(field) {
      this.currentField = field
      this.viewField = true
    },
    handleDeleteRow(row) {
      const vm = this
      vm.$confirm('如子表被引用，删除后将影响表单功能。', '确定要删除关联子表吗？', {
        confirmButtonText: ' 确 定 ',
        cancelButtonText: ' 取 消 ',
        type: 'warning'
      }).then(() => {
        vm.$request.delete(`/form/associate/${row.id}`, {}).then(res => {
          if (res.data.success) {
            vm.$message.success('删除成功')
            vm.getAllFormList()
          } else {
            vm.$error(res.data.errorCode, res.data.errorMessage)
          }
        })
      }).catch(() => {
        // empty
      })
    },
    onConfirm() {
      this.$emit('change', true)
      this.onClose()
    },
    onClose() {
      this.$emit('update:visible', false)
    }
  }
}
</script>
<style lang="less">
  .engine-full-dialog {
    width: 100%;
    height: 100%;
    margin: 0 !important;

    .table-toolbar {
      padding: 5px 0;
    }
  }
</style>
