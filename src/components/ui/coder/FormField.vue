<template>
  <div v-bind="$attrs" class="apl-form-pane" v-on="$listeners">
    <div class="table_filter">
      <el-select
        v-model="currentForm"
        filterable
        :filter-method="filterAssociateList"
        value-key="id"
        size="mini"
        style="width: 150px;"
        @change="onChangeForm"
      >
        <el-option v-for="item in associateList" :key="item.id" :label="item.name" :value="item">
          <span style="float: left">{{ item.name }}</span>
          <span style="float: right; color: #8492a6; font-size: 13px">{{ item.code }}</span>
        </el-option>
      </el-select>
      <span class="object-field-copy">
        <el-button type="text" size="mini" icon="el-icon-copy-document" @click="copyClipboard($event, currentForm.code, currentForm.name)" />
      </span>
      <el-input v-model="searchField" size="mini" placeholder="查询字段" suffix-icon="el-icon-search" style="padding-left: 10px; width: 160px;" />
    </div>
    <el-table :data="tableData" size="mini" border class="nowrap el-table--scrollable-y" style="height: 100%;">
      <el-table-column label="字段名称" prop="label" />
      <el-table-column label="Name" prop="column_name">
        <template slot-scope="scope">
          <el-button type="text" size="mini" icon="el-icon-copy-document" @click="copyClipboard($event, scope.row.column_name, scope.row.label)" />
          {{ scope.row.column_name }}
        </template>
      </el-table-column>
      <el-table-column label="数据类型" prop="type" width="90px" />
    </el-table>
  </div>
</template>
<script>
import FormDefinitionApi from "@/api/metadata/FormDefinitionApi";
import { FormFieldApi } from "@/api/metadata/FormFieldApi";
import handleClipboard from "@/utils/clipboard";

export default {
  props: {
    form: {
      type: Object
    }
  },
  data() {
    return {
      currentForm: null,
      allAssociateList: [],
      associateList: [],
      allTableData: [],
      searchField: ''
    }
  },
  computed: {
    formCode() {
      return this.currentForm && this.currentForm.code || ''
    },
    tableData() {
      if (this.searchField) {
        const filter = this.searchField.toLowerCase()
        return this.allTableData.filter(data => data.label.toLowerCase().includes(filter) || data.name.toLowerCase().includes(filter))
      }
      return this.allTableData
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      this.currentForm = this.form
      FormDefinitionApi.queryList().then(res => {
        this.associateList = this.allAssociateList = res.data.rows || [];
        this.doLoadTable()
      })
    },
    doLoadTable() {
      if (this.currentForm && this.currentForm) {
        new FormFieldApi(this.currentForm.id).queryList().then(res => {
          this.allTableData = res.data.rows || []
        })
      }
    },
    filterAssociateList(search) {
      if (search) {
        search = search.toLowerCase()
        this.associateList = this.allAssociateList.filter(form => form.code.toLowerCase().indexOf(search) !== -1 || form.name.indexOf(search) !== -1)
      } else {
        this.associateList = this.allAssociateList
      }
    },
    onChangeForm() {
      this.doLoadTable()
    },
    copyClipboard(event, value, description) {
      handleClipboard(`${value}/*${description}*/`, event);
    }
  }
}
</script>
<style lang="scss">
  .apl-form-pane {
    position: absolute;
    width: 100%;
    height: 100%;
    background: #ffffff;
    display: flex;
    flex-direction: column;
    border-left: 1px solid #ebeef5;
    font-size: 12px;

    .table_filter {
      padding: 8px;
    }

    .object-field-copy {
      margin-left: 5px;
    }

    .el-table {
      position: relative;
      overflow: hidden;
      box-sizing: border-box;
      flex: 1;
      width: 100%;
      max-width: 100%;
      font-size: 12px;
      color: #606266;
      border-left: none;
    }

    .el-table--scrollable-y {
      .el-table__header-wrapper {
        height: 28px;
      }

      .el-table__body-wrapper {
        overflow-y: auto;
        height: calc(100% - 28px);
      }
    }
  }
</style>
