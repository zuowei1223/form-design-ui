<template>
  <el-dialog
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    custom-class="engine-uxcore-dialog customer-choose-dialog"
    width="70%"
    v-bind="$attrs"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="engine-uxcore-dialog-header">
      <div class="engine-uxcore-dialog-title">选择字典</div>
    </div>
    <div class="engine-uxcore-dialog-content" style="padding: 0 10px;height: 60vh; overflow-y: auto;">
      <div class="my-tb-frame">
        <EmTermBatch
          ref="EmTermBatch"
          :form-code="formCode"
          :is-final-form="false"
          :show-help-icon="false"
          :search-fields="searchFields"
          @click="handleTbClick"
          @change="handleTbChange"
        />
        <el-table
          :ref="elMyTable"
          v-loading="tableLoading"
          :data="tableData"
          :height="tableHeight"
          row-key="id"
          size="mini"
          class="nowrap"
          border
          :class="['selector-table', 'nowrap']"
          style="width: 100%;"
          @row-click="handleRowClick"
          @selection-change="handleSelectionChange"
        >
          <template>
            <el-table-column v-if="multiple" type="selection" :width="40" align="center" />
            <el-table-column v-else label="" type="selection" :width="40">
              <template slot-scope="scope">
                <el-radio v-model="selectRadio" :label="scope.row.id" class="el-table-radio" @change="handleSelected(scope.row)" />
              </template>
            </el-table-column>
          </template>
          <el-table-column type="index" label="#" header-align="center" align="right" :width="40" />
          <el-table-column label="显示名称" prop="label" />
          <el-table-column label="分类名称" prop="value" />
        </el-table>
        <EmPagination
          v-if="page"
          :page="page"
          :form-code="formCode"
          :list="tableData"
          class="pagination"
          @change="loadData"
        />
      </div>
    </div>
    <div class="engine-uxcore-dialog-footer" style="margin-right: 10px;">
      <el-button :disabled="disabledConfirm" type="primary" style="width: 80px;" @click="onConfirm">确定</el-button>
      <el-button v-if="!required" type="warning" style="width: 90px; margin-left: 10px;" @click="onClear">清除选项</el-button>
      <el-button type="default" @click="onClose">取消</el-button>
    </div>
  </el-dialog>
</template>
<script>
import BizChoosen from "./js/BizChoosen";
import EmTermBatch from "@/views/components/EmTermBatch";
import EmPagination from "@/views/components/EmPagination";

export default {
  name: 'EMDictChoose',
  componentName: 'EMDictChoose',
  components: {
    EmTermBatch,
    EmPagination
  },
  mixins: [BizChoosen],
  data() {
    return {
      formCode: "Customer",
      searchFields: [],
      fuzzyFields: ['code', 'name', 'comments']
    }
  },
  computed: {
    selectedHeader() {
      if (this.multiple) {
        return this.selection.length > 0 ? `已选择 ${this.selection.length} 个选项` : '未选择'
      }
      return this.selected ? `${this.selected.name}(${this.selected.code})` : '未选择'
    }
  },
  mounted() {
    this.onLoad()
  }
}
</script>

<style lang="scss">
  .customer-choose-dialog {
    .el-input__suffix {
      .el-input__icon.el-input__validateIcon {
        display: none !important;
      }
    }
  }
</style>
