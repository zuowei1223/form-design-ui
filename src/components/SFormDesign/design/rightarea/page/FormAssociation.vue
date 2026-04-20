<template>
  <div id="@sosen-FormContainer-associationRules" class="lc-field lc-block-field">
    <div class="lc-field-head">
      <lc-field-label title="公式执行" tooltip="属性：associationRules" />
    </div>
    <div class="lc-field-body">
      <div class="vs-form-validator">
        <div v-if="formConf.associationRules && formConf.associationRules.length > 0" class="vs-list vs-list-thin vs-validator-list">
          <div class="ve-sortable vs-list-box">
            <draggable class="ve-sortable-card" group="SFormAssociationRulesGroup" :animation="340" :list="formConf.associationRules || []">
              <div v-for="item in formConf.associationRules" :key="item.id" :data-id="item.id" class="vs-listitem">
                <div draggable="true" class="ve-icon-button ve-icon-button-default vs-listitem-handler">
                  <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                </div>
                <div class="vs-listitem-body" v-html="item.name" />
                <div class="vs-listitem-actions">
                  <div class="ve-icon-button ve-icon-button-default vs-action-edit" title="编辑" @click="editAssociation(item)">
                    <svg-icon icon-class="vs-action-edit" class-name="ve-svgicon" />
                  </div>
                  <div class="ve-icon-button ve-icon-button-default vs-action-remove" title="删除" @click="deleteAssociation(item)">
                    <svg-icon icon-class="vs-action-delete" class-name="ve-svgicon" />
                  </div>
                </div>
              </div>
            </draggable>
          </div>
        </div>
        <div class="vs-action">
          <button type="button" class="vs-action-button" @click="addRule">添加业务关联规则</button>
        </div>
      </div>
    </div>
    <association-modal
      v-if="!!currentRule"
      :visible.sync="associationModalVisible"
      :form-conf="formConf"
      :drawing-list="drawingList"
      :entity="entity"
      :editing-item="currentRule"
      @change="changeAssociation"
    />
  </div>
</template>
<script>
import draggable from 'vuedraggable'
import AssociationModal from "./AssociationModal";
import { deepClone } from "@/utils";

export default {
  name: "FormAssociation",
  components: {
    draggable,
    AssociationModal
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
      associationModalVisible: false,
      currentRule: null
    }
  },
  methods: {
    addRule() {
      const id = this.nextId();
      const item = {
        id: id,
        name: "函数调用-" + id,
        description: "",
        saveRule: {
          formula: null,
          text: ""
        },
        updateRule: {
          formula: null,
          text: ""
        },
        deleteRule: {
          formula: null,
          text: ""
        }
      };
      this.currentRule = item;
      this.openAssModal();
    },
    editAssociation(association) {
      this.currentRule = deepClone(association)
      this.openAssModal()
    },
    deleteAssociation(association) {
      this.currentRule = null
      const index = this.formConf.associationRules.findIndex(item => association.id === item.id)
      if (index > -1) {
        this.formConf.associationRules.splice(index, 1)
      }
    },
    changeAssociation() {
      const index = this.formConf.associationRules.findIndex(item => this.currentRule.id === item.id);
      if (index > -1) {
        // update
        this.formConf.associationRules.splice(index, 1, this.currentRule);
      } else {
        // create
        this.formConf.associationRules.push(this.currentRule);
      }
    },
    openAssModal() {
      this.associationModalVisible = true;
    },
    nextId() {
      let id = 0;
      this.formConf.associationRules.forEach(item => {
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

    .vs-validator-list {
      .vs-listitem {
        .vs-listitem-body {
          margin: 0 70px 0 5px;
          line-height: 30px;
          flex: 1 1;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }
    }
  }
</style>
