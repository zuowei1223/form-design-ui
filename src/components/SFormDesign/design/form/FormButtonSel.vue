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
          :titles="['可选按钮', '已选择按钮']"
          :format="{noChecked: '${total}', hasChecked: '${checked}/${total}'}"
          :data="buttonList"
        >
          <span slot-scope="{ option }">{{ option.name }} - {{ option.code }}</span>
        </el-transfer>
      </div>
    </div>
    <div class="engine-uxcore-dialog-footer">
      <el-button type="default" @click="onClose">取消</el-button>
      <el-button type="primary" @click="onConfirm">添加按钮</el-button>
    </div>
  </el-dialog>
</template>
<script>
import FormButtonApi from "@/api/metadata/FormButtonApi";
import ReportButtonApi from "@/api/metadata/ReportButtonApi";

export default {
  name: "FormButtonSel",
  props: {
    formId: {
      type: String,
      default: ''
    },
    reportId: {
      type: String,
      default: ''
    },
    isReport: {
      type: Boolean,
      default: false
    },
    list: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      selections: [],
      buttonList: [],
      allButtonList: [],
      transferProps: {
        key: 'code',
        label: 'label'
      }
    }
  },
  mounted() {
    this.onPageLoad()
  },
  methods: {
    onPageLoad() {
      const vm = this
      vm.selections = []
      vm.allButtonList = []
      vm.buttonList = []
      if (vm.list && vm.list.length > 0) {
        vm.list.forEach(e => {
          vm.selections.push(e.code);
        })
      }
      if (vm.isReport) {
        ReportButtonApi.queryList({}, {}, {}, vm.reportId).then(res => {
          vm.allButtonList = res.data.rows || [];
          vm.buttonList = [...vm.allButtonList];
        })
      } else {
        FormButtonApi.queryList({}, {}, {}, vm.formId).then(res => {
          vm.allButtonList = res.data.rows || [];
          vm.buttonList = [...vm.allButtonList];
        })
      }
    },
    filterMethod(query, item) {
      return item.name.indexOf(query) > -1 || item.label.indexOf(query) > -1;
    },
    onConfirm() {
      const vm = this
      vm.selections.forEach(selId => {
        const selObj = vm.allButtonList.find(field => selId === field.code);
        if (selObj) {
          const index = vm.list.findIndex(field => selObj.code === field.code);
          if (index === -1) {
            vm.list.push(selObj);
          }
        }
      });
      vm.$emit('change', vm.list);
      vm.onClose();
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
