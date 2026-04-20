<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    custom-class="engine-uxcore-dialog"
    top="0"
    width="812px"
    v-on="$listeners"
    @opened="onOpened"
    @close="onClose"
  >
    <div slot="title" class="engine-uxcore-dialog-header">
      <div class="engine-uxcore-dialog-title">业务关联规则</div>
    </div>
    <div class="engine-uxcore-dialog-content">
      <el-form size="mini" label-width="120px" label-position="top" style="padding: 30px 20px;">
        <el-form-item label="标题">
          <el-input v-model="editingItem.name" />
        </el-form-item>
        <el-form-item label="单据创建后">
          <el-input v-model="editingItem.saveRule.text" @click.native="openFormulaModal(editingItem.saveRule)" />
        </el-form-item>
        <el-form-item label="单据编辑后">
          <el-input v-model="editingItem.updateRule.text" @click.native="openFormulaModal(editingItem.updateRule)" />
        </el-form-item>
        <el-form-item label="单据删除后">
          <el-input v-model="editingItem.deleteRule.text" @click.native="openFormulaModal(editingItem.deleteRule)" />
        </el-form-item>
      </el-form>
      <div class="engine-uxcore-dialog-footer">
        <button type="button" class="engine-uxcore-button engine-uxcore-button-secondary engine-uxcore-button-sm" @click="onClose">取消</button>
        <button type="button" class="engine-uxcore-button engine-uxcore-button-primary engine-uxcore-button-sm" @click="onConfirm">确定</button>
      </div>
    </div>
    <!-- 公式编辑器 -->
    <formula-modal
      v-if="formulaModalVisible"
      :visible.sync="formulaModalVisible"
      :form-conf="formConf"
      :value.sync="currentRule.text"
      usage="association"
      @change="changeFormulaCode"
    />
    <div tabindex="0" style="width: 0px; height: 0px; overflow: hidden;">&ZeroWidthSpace;</div>
  </el-dialog>
</template>
<script>
import FormulaModal from "@/components/SFormDesign/formula/FormulaModal";

export default {
  name: "AssociationModal",
  components: {
    FormulaModal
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
      type: Object,
      default: null
    },
    editingItem: {
      required: true,
      type: Object
    }
  },
  data() {
    return {
      formulaModalVisible: false,
      currentRule: {}
    }
  },
  mounted() {
  },
  methods: {
    openFormulaModal(rule) {
      this.currentRule = rule;
      this.formulaModalVisible = true;
    },
    changeFormulaCode(formula, text) {
      if (formula && text) {
        Object.assign(this.currentRule, {
          formula: formula,
          text: text
        });
      }
    },
    onOpened() {
    },
    onConfirm() {
      this.$emit('change', this.editingItem);
      this.onClose();
    },
    onClose() {
      this.formulaModalVisible = false;
      this.$emit('update:visible', false);
    }
  }
}
</script>
