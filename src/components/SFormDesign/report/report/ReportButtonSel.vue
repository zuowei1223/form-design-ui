<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    custom-class="engine-uxcore-dialog"
    top="0"
    width="780px"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="engine-uxcore-dialog-header">
      <div class="engine-uxcore-dialog-title">设置按钮</div>
    </div>
    <div class="engine-uxcore-dialog-content" style="margin: 20px;">
      <div style="text-align: center">
        <el-transfer
          v-model="selections"
          class="grid-button-conf"
          style="text-align: left; display: inline-block; height: 300px;"
          :props="transferProps"
          :filterable="false"
          :filter-method="filterMethod"
          :titles="['报表按钮', '已选择按钮']"
          :format="{noChecked: '${total}', hasChecked: '${checked}/${total}'}"
          :data="dataList"
        >
          <span slot-scope="{ option }">{{ option.name }} - {{ option.code }}</span>
        </el-transfer>
      </div>
    </div>
    <div class="engine-uxcore-dialog-footer">
      <el-button type="default" @click="onClose">取消</el-button>
      <el-button type="primary" @click="onConfirm">确定</el-button>
    </div>
  </el-dialog>
</template>
<script>
import ReportButtonApi from "@/api/metadata/ReportButtonApi";

export default {
  name: "ReportButtonSel",
  props: {
    reportId: {
      type: String,
      default: ''
    },
    list: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      selections: [],
      dataList: [],
      allFieldList: [],
      transferProps: {
        key: 'id',
        label: 'label'
      }
    }
  },
  mounted() {
    this.selections = []
    if (this.list && this.list.length > 0) {
      this.list.forEach(e => {
        if (e && e.id) {
          this.selections.push(e.id);
        }
      })
    }
    ReportButtonApi.queryList({}, {}, {}, this.reportId).then(res => {
      this.allFieldList = res.data.rows || [];
      this.dataList = [...this.allFieldList];
    })
  },
  methods: {
    filterMethod(query, item) {
      return item.name.indexOf(query) > -1 || item.label.indexOf(query) > -1;
    },
    onConfirm() {
      this.selections.forEach(selId => {
        const selObj = this.allFieldList.find(field => selId === field.id);
        const index = this.list.findIndex(field => selObj.id === field.id);
        if (index === -1) {
          this.list.push(selObj);
        }
      });
      this.$emit('change', this.list);
      this.onClose();
    },
    onClose() {
      this.$emit('update:visible', false);
    }
  }
}
</script>
<style lang="less">
.grid-button-conf {

  .el-transfer__button:first-child {
    margin-bottom: 0
  }

  .el-transfer-panel {
    width: 280px;
  }

  .el-transfer__buttons {
    padding: 0 10px;

    &:first-child {
      margin-bottom: 0;
    }
  }

  .el-transfer-panel__body {
    height: 260px;

    .el-transfer-panel__filter {
      margin: 5px 5px 10px 5px;

      .el-input__inner {
        border-radius: 2px;
      }
    }

    .el-transfer-panel__list.is-filterable {
      height: 210px;
    }
  }
}
</style>
