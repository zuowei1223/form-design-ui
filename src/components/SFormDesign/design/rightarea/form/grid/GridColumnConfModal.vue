<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    custom-class="engine-uxcore-dialog"
    width="780px"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="engine-uxcore-dialog-header">
      <div class="engine-uxcore-dialog-title">列表字段设置</div>
    </div>
    <div class="engine-uxcore-dialog-content" style="margin: 20px;">
      <div style="text-align: center">
        <el-transfer
          v-model="selections"
          class="grid-column-conf"
          style="text-align: left; display: inline-block; height: 400px;"
          filterable
          :props="transferProps"
          :filter-method="filterMethod"
          :titles="['表单字段', '已选择字段']"
          :format="{noChecked: '${total}', hasChecked: '${checked}/${total}'}"
          :data="dataList"
        >
          <span slot-scope="{ option }">{{ option.label }} - {{ option.name }}</span>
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
import FormFieldApi from "@/api/metadata/FormFieldApi";
import { createGridColumn } from "@/components/SFormDesign/config/form/Grid";

export default {
  name: "SGridColumnConf",
  props: {
    formConf: {
      required: true,
      type: Object
    },
    drawingList: {
      required: true,
      type: Array
    },
    activeData: {
      required: true,
      type: Object
    },
    entity: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      selections: [],
      dataList: [],
      transferProps: {
        key: 'id',
        label: 'label'
      }
    }
  },
  mounted() {
    this.selections = [];
    const conf = this.activeData.__config__;
    conf.children.forEach((item, index) => {
      if (item.__field__ && item.__field__.id) {
        this.selections.push(item.__field__.id);
      }
    });
    const associateForm = this.activeData.__associate_form__;
    if (associateForm && associateForm.form) {
      FormFieldApi.queryList({}, {}, {}, associateForm.form.id).then(res => {
        this.dataList = res.data.rows || [];
      })
    }
  },
  methods: {
    filterMethod(query, item) {
      return item.name.indexOf(query) > -1 || item.label.indexOf(query) > -1;
    },
    onConfirm() {
      const conf = this.activeData.__config__;
      this.selections.forEach((fieldId) => {
        const index = conf.children.findIndex((item) => item.__field__ && item.__field__.id === fieldId);
        // 元素不存在则创建
        if (index < 0) {
          const field = this.dataList.find(e => e.id === fieldId);
          if (field) {
            conf.children.push(createGridColumn(this.formConf, this.activeData, field));
          }
        }
      });
      this.$emit('update:visible', false);
    },
    onClose() {
      this.$emit('update:visible', false);
    }
  }
}
</script>
<style lang="less">
  .grid-column-conf {
    .el-transfer-panel {
      width: 280px;
    }

    .el-transfer__buttons {
      padding: 0 10px;

      .el-transfer__button:first-child {
        margin-bottom: 0
      }
    }

    .el-transfer-panel__body {
      height: 360px;

      .el-transfer-panel__filter {
        margin: 5px 5px 10px 5px;

        .el-input__inner {
          border-radius: 4px;
        }
      }

      .el-transfer-panel__list.is-filterable {
        height: 310px;
      }
    }
  }
</style>
