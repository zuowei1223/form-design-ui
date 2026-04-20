<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    custom-class="engine-uxcore-dialog"
    width="80%"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="engine-uxcore-dialog-header">
      <div class="engine-uxcore-dialog-title">选择报表字段</div>
    </div>
    <div v-if="isLoaded" class="engine-uxcore-dialog-content" style="padding: 10px;height: 60vh; overflow-y: auto;">
      <el-table
        :data="allFieldList"
        border
        stripe
        size="mini"
        style="width: 100%;"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" header-align="center" align="center" />
        <el-table-column type="index" label="#" />
        <el-table-column label="字段名称" prop="name" />
        <el-table-column label="字段类型" prop="type" />
        <el-table-column label="数据类型" prop="column_type" />
        <el-table-column label="关联字段" prop="comments" width="200">
          <template slot-scope="scope">
            <el-button size="mini" type="text" @click="handleLinkField(scope)">
              {{ scope.row.refField ? (scope.row.refField.label + ': ' + scope.row.refField.name) : '设置关联字段' }}
            </el-button>
          </template>
        </el-table-column>
        <el-table-column label="备注" prop="comments" width="160" />
      </el-table>
      <EMReportFieldMapper
        v-if="showLinkDialog && currentField"
        :visible.sync="showLinkDialog"
        :entity="entity"
        :form-list="formList"
        :field="currentField"
        @select="onSelectLinkField"
      />
    </div>
    <div class="engine-uxcore-dialog-footer">
      <el-button type="primary" @click="onConfirm">确定</el-button>
      <el-button type="default" @click="onClose">取消</el-button>
    </div>
  </el-dialog>
</template>
<script>
import { deepClone } from "@/utils/index.js"
import EMReportFieldMapper from "./EMReportFieldMapper";

export default {
  name: "EMReportFieldModal",
  components: {
    EMReportFieldMapper
  },
  props: {
    entity: {
      type: Object,
      default: () => {}
    },
    allFieldList: {
      type: Array,
      default: () => []
    },
    formList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      isLoaded: true,
      selection: [],
      currentField: null,
      showLinkDialog: false
    }
  },
  mounted() {
  },
  methods: {
    handleSelectionChange(val) {
      this.selection = val;
    },
    handleLinkField(scope) {
      this.currentField = scope.row
      this.showLinkDialog = true
    },
    onSelectLinkField(field) {
      const refField = deepClone(field)
      if (refField) {
        delete refField.children
      }
      this.$set(this.currentField, 'refField', refField)
    },
    onConfirm() {
      this.$emit('select', this.selection)
      this.onClose()
    },
    onClose() {
      this.$emit('update:visible', false)
    }
  }
}
</script>
