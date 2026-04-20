<template>
  <div id="@sosen-FormContainer-validators" class="lc-field lc-block-field">
    <div class="lc-field-head">
      <lc-field-label title="公式校验" tooltip="属性：validators" />
    </div>
    <div class="lc-field-body">
      <div class="vs-form-validator">
        <div v-if="formConf.validators && formConf.validators.length > 0" class="vs-list vs-list-thin vs-validator-list">
          <div class="ve-sortable vs-list-box">
            <draggable class="ve-sortable-card" group="SFormValidatorsGroup" :animation="340" :list="formConf.validators || []">
              <div v-for="item in formConf.validators" :key="item.id" :data-id="item.id" class="vs-listitem">
                <div draggable="true" class="ve-icon-button ve-icon-button-default vs-listitem-handler">
                  <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                </div>
                <div class="vs-listitem-body" v-html="item.text" />
                <div class="vs-listitem-actions">
                  <div class="ve-icon-button ve-icon-button-default vs-action-edit" title="编辑" @click="editValidator(item)">
                    <svg-icon icon-class="vs-action-edit" class-name="ve-svgicon" />
                  </div>
                  <div class="ve-icon-button ve-icon-button-default vs-action-remove" title="删除" @click="deleteValidator(item)">
                    <svg-icon icon-class="vs-action-delete" class-name="ve-svgicon" />
                  </div>
                </div>
              </div>
            </draggable>
          </div>
        </div>
        <div class="vs-action">
          <button type="button" class="vs-action-button" @click="addValidator">添加公式</button>
        </div>
      </div>
    </div>
    <!-- 公式编辑器 -->
    <formula-modal
      v-if="formulaModalVisible"
      :visible.sync="formulaModalVisible"
      :form-conf="formConf"
      :value.sync="currentValidator.text"
      usage="validator"
      @change="changeFormulaCode"
    />
  </div>
</template>
<script>
import draggable from 'vuedraggable'
import FormulaModal from "@/components/SFormDesign/formula/FormulaModal";
import { deepClone } from "@/utils";

export default {
  name: "FormValidators",
  components: {
    draggable,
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
    }
  },
  data() {
    return {
      formulaModalVisible: false,
      currentValidator: {}
    }
  },
  methods: {
    addValidator() {
      const id = this.nextId();
      const item = {
        id: id,
        text: "",
        formula: ""
      };
      this.currentValidator = item;
      this.openFormulaModal();
    },
    editValidator(validator) {
      this.currentValidator = deepClone(validator);
      this.openFormulaModal();
    },
    deleteValidator(validator) {
      this.currentValidator = {}
      const index = this.formConf.validators.findIndex(item => validator.id === item.id)
      if (index > -1) {
        this.formConf.validators.splice(index, 1)
      }
    },
    changeFormulaCode(formula, text) {
      if (formula && text) {
        Object.assign(this.currentValidator, {
          formula: formula,
          text: text
        });
        const index = this.formConf.validators.findIndex(item => this.currentValidator.id === item.id);
        if (index > -1) {
          // update
          this.formConf.validators.splice(index, 1, this.currentValidator);
        } else {
          // create
          this.formConf.validators.push(this.currentValidator);
        }
      }
    },
    openFormulaModal() {
      this.formulaModalVisible = true;
    },
    nextId() {
      let id = 0;
      this.formConf.validators.forEach(item => {
        id = item.id > id ? item.id : id;
      });
      return ++id;
    }
  }
}
</script>
<style lang="less">
  .vs-form-validator {
    white-space: nowrap;
  }
</style>
