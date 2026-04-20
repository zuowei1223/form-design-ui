<template>
  <el-dialog
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    custom-class="engine-uxcore-dialog project-choose-dialog"
    width="70%"
    v-bind="$attrs"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="engine-uxcore-dialog-header">
      <div class="engine-uxcore-dialog-title">
        选择{{ formDef ? formDef.name : "" }}：{{ selectedHeader }}
      </div>
    </div>
    <div
      class="engine-uxcore-dialog-content"
      style="padding: 0 10px;height: 60vh; overflow-y: auto;"
    >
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
          v-el-table-infinite-scroll="onInfiniteLoad"
          :infinite-scroll-disabled="infinite.disabled && !tableLoading"
          element-loading-background="rgba(0, 0, 0, 0.2)"
          :data="infinite.data"
          :height="tableHeight"
          row-key="id"
          size="mini"
          class="nowrap"
          border
          :class="['selector-table', 'nowrap']"
          style="width: 100%;"
          @row-click="handleRowClick"
        >
          <template>
            <el-table-column
              v-if="multiple"
              type="selection"
              :width="40"
              align="center"
            />
            <el-table-column v-else label="" type="selection" :width="40">
              <template slot-scope="scope">
                <el-radio
                  v-model="selectRadio"
                  :label="scope.row.id"
                  class="el-table-radio"
                  @change="handleSelected(scope.row)"
                />
              </template>
            </el-table-column>
          </template>
          <el-table-column
            type="index"
            label="#"
            header-align="center"
            align="right"
            :width="40"
          />
          <el-table-column label="项目编码" prop="code" />
          <el-table-column label="项目名称" prop="name" />
          <el-table-column label="备注" prop="comment" />
          <!-- <el-table-column label="流程状态" prop="workflowStatus" align="center" :width="100">
            <template slot-scope="scope">
              <EMWorkflowStatus type="span" :value="scope.row['workflow.status']" />
            </template>
          </el-table-column>
          <el-table-column label="审核状态" prop="comment" align="center" :width="100">
            <template slot-scope="scope">
              <el-tag size="mini" :type="scope.row.auditorId ? 'success' : 'info'">{{ scope.row.auditorId ? '已审核' : '未审核' }}</el-tag>
            </template>
          </el-table-column> -->
        </el-table>
        <EmPagination
          v-if="page"
          :page="page"
          :pagingbar="pagingbar"
          :form-code="formCode"
          :list="tableData"
          class="pagination"
          @change="loadData"
        />
      </div>
    </div>
    <div
      class="engine-uxcore-dialog-footer"
      style="margin-right: 10px;display: flex;justify-content: flex-end;align-items: center;"
    >
      <el-button
        :disabled="required && !selected"
        type="primary"
        style="width: 80px;"
        @click="onConfirm"
        >确定</el-button
      >
      <el-button
        v-if="!required"
        type="warning"
        style="width: 90px; margin-left: 10px;"
        @click="onClear"
        >清除选项</el-button
      >
      <el-button type="default" @click="onClose">取消</el-button>
    </div>
  </el-dialog>
</template>
<script>
import BizChoosen from "./js/BizChoosen";
import EmTermBatch from "@/views/components/EmTermBatch";
import EmPagination from "@/views/components/EmPagination";

export default {
  name: "EMProjectChoose",
  componentName: "EMProjectChoose",
  components: {
    EmTermBatch,
    EmPagination
  },
  mixins: [BizChoosen],
  data() {
    return {
      formCode: "Project",
      searchFields: [],
      fuzzyFields: ["code", "name", "comment"]
    };
  },
  computed: {
    selectedHeader() {
      if (this.multiple) {
        return this.selection.length > 0
          ? `已选择 ${this.selection.length} 个项目`
          : "未选择";
      }
      return this.selected
        ? `${this.selected.name}(${this.selected.code})`
        : "未选择";
    }
  },
  mounted() {
    this.onLoad();
  }
};
</script>

<style lang="scss">
.project-choose-dialog {
  .el-input__suffix {
    .el-input__icon.el-input__validateIcon {
      display: none !important;
    }
  }
}
</style>
