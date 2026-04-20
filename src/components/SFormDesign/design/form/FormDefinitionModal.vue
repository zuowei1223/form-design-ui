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
    @opened="onOpened"
    @close="onClose"
  >
    <div slot="title" class="engine-uxcore-dialog-header">
      <div class="engine-uxcore-dialog-title">表单设置</div>
    </div>
    <div class="engine-uxcore-dialog-content" style="margin: 10px;">
      <div class="table-toolbar">
        <el-input v-model="search" size="mini" placeholder="请输入查询内容" prefix-icon="el-icon-search" clearable style="width: 350px;" />
        <span style="float:right;">
          <el-button size="mini" type="primary" @click="handleAddRow()">新建字段</el-button>
        </span>
      </div>
      <el-table
        :data="fieldList"
        size="mini"
        style="width:100%;"
        :height="tableHeight"
        border
        highlight-current-row
      >
        <el-table-column prop="orderNo" label="#" width="50" />
        <el-table-column prop="label" label="字段名称">
          <template slot-scope="scope">
            <span v-if="scope.row.notnull === true" style="color:red;">*{{ scope.row.label }}</span>
            <span v-else>{{ scope.row.label }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="name" label="Name" />
        <el-table-column prop="type" label="字段类型" />
        <el-table-column prop="creationDate" label="创建时间" :formatter="dateFormatter" />
        <el-table-column prop="enabled" label="状态" width="90" />
        <el-table-column label="操作" width="120">
          <template slot-scope="scope">
            <a style="color:blue;" @click="handleEditRow(scope.$index, scope.row)">编辑</a>
            <a v-if="scope.row.reserved !== true" style="color:red;" @click="handleDeleteRow(scope.$index, scope.row)">删除</a>
          </template>
        </el-table-column>
      </el-table>
      <div class="engine-uxcore-dialog-footer">
        <button type="button" class="engine-uxcore-button engine-uxcore-button-secondary engine-uxcore-button-sm" @click="onClose">取消</button>
        <button type="button" class="engine-uxcore-button engine-uxcore-button-primary engine-uxcore-button-sm" @click="onConfirm">确定</button>
      </div>
    </div>
    <FormFieldEdit
      v-if="selectedField"
      :visible.sync="formFieldModalVisible"
      :form-conf="formConf"
      :form-id="entity.form.id"
      :entity="entity"
      :editing-field="selectedField"
      @change="loadTable()"
    />
    <div tabindex="0" style="width: 0px; height: 0px; overflow: hidden;">&ZeroWidthSpace;</div>
  </el-dialog>
</template>
<script>
import draggable from "vuedraggable";
import FormFieldEdit from "@/views/admin/form/FormFieldEdit";

export default {
  name: "FormDefinitionModal",
  components: {
    draggable,
    FormFieldEdit
  },
  props: {
    formConf: {
      required: true,
      type: Object
    },
    activeForm: {
      type: Object,
      default: null
    },
    entity: {
      required: true,
      type: Object
    }
  },
  data() {
    return {
      selectedField: null,
      formFieldModalVisible: false,
      allFieldList: [],
      search: ""
    }
  },
  computed: {
    tableHeight() {
      return window.innerHeight - 150;
    },
    fieldList() {
      let search = this.search && this.search.trim() || "";
      search = search.toLowerCase();
      if (search) {
        const list = [];
        this.allFieldList.forEach(field => {
          if (field.name.toLowerCase().indexOf(search) > -1 ||
              field.label && field.label.toLowerCase().indexOf(search) > -1 ||
              field.type && field.type.toLowerCase().indexOf(search) > -1) {
            list.push(field);
          }
        });
        return list;
      }
      return this.allFieldList;
    }
  },
  mounted() {
  },
  methods: {
    handleAddRow() {
    },
    handleEditRow(index, row) {
      this.selectedField = row;
      this.formFieldModalVisible = true;
    },
    handleDeleteRow(index, row) {
    },
    dateFormatter(row, column, cellValue, index) {
      return window.moment(cellValue || row[column.property]).format("YYYY-MM-DD HH:mm")
    },
    loadTable() {
      this.allFieldList = [];
      if (this.activeForm) {
        this.$request.post(`/form/${this.activeForm.id}/field/query`, null, { pagination: false }).then(res => {
          this.allFieldList = res.data.rows || []
        });
      }
    },
    onOpened() {
      this.loadTable();
    },
    onConfirm() {
      this.$emit('change', true);
      this.onClose();
    },
    onClose() {
      this.$emit('update:visible', false);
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
