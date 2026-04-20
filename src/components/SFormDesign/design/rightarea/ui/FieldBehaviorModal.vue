<template>
  <el-dialog
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    top="0"
    width="1180px"
    custom-class="fx-dialog my-field-con-dialog"
    v-bind="$attrs"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="el-dialog__title">条件配置</div>
    <div class="fx-body-wrap">
      <div v-if="bindObject && isLoaded" class="fx-body-inner" style="height: 100%;">
        <FieldBehaviorCon ref="visible" :entity="entity" :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :field-list="fieldList" :behavior="bindObject.visible" />
        <FieldBehaviorCon ref="hidden" :entity="entity" :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :field-list="fieldList" :behavior="bindObject.hidden" />
        <FieldBehaviorCon v-if="!noReadonly" ref="readonly" :entity="entity" :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :field-list="fieldList" :behavior="bindObject.readonly" />
        <FieldBehaviorCon v-if="!noDisabled" ref="disable" :entity="entity" :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :field-list="fieldList" :behavior="bindObject.disable" />
        <FieldBehaviorCoder ref="coder" :entity="entity" :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :field-list="fieldList" :behavior="bindObject.coder" />
      </div>
    </div>
    <div slot="footer" class="dialog-footer">
      <el-button type="primary" :loading="loading" :disabled="!isLoaded" @click="onConfirm()">确定</el-button>
      <el-button type="default" :disabled="loading" @click="onClose()">取消</el-button>
    </div>
  </el-dialog>
</template>
<script>
import FieldBehaviorCon from "./FieldBehaviorCon";
import FieldBehaviorCoder from "./FieldBehaviorCoder";
import { deepClone } from "@/utils";

const igLayouts = ['gridDetailLayout', 'gridLayout', 'tabsLayout', 'tableLayout']

export default {
  name: 'FieldBehaviorModal',
  components: {
    FieldBehaviorCon,
    FieldBehaviorCoder
  },
  props: {
    entity: {
      type: Object,
      required: true
    },
    formConf: {
      type: Object,
      required: true
    },
    drawingList: {
      type: Array,
      required: true
    },
    activeData: {
      type: Object,
      required: true
    },
    behaviorBind: {
      type: Object,
      required: true
    },
    noReadonly: {
      type: Boolean,
      default: false
    },
    noDisabled: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      isLoaded: true,
      loading: false,
      bindObject: null,

      fieldList: []
    }
  },
  computed: {
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const vm = this
      vm.bindObject = deepClone(vm.behaviorBind)
      if (typeof vm.bindObject.coder !== 'object') {
        vm.$set(vm.bindObject, 'coder', {
          enabled: false,
          title: '代码控制',
          code: ''
        })
      }
      vm.getDrawingItemList(vm.drawingList)
      vm.isLoaded = true
    },
    getDrawingItemList(drawingList) {
      const vm = this
      drawingList.forEach(item => {
        if (item) {
          const config = item.__config__
          const field = item.__field__
          if (config && config.layout === 'formItemLayout' && igLayouts.indexOf(config.layout) < 0) {
            const uniqueName = field.__path_name__ || item.__vModel__ || field.column_name
            const data = {
              field_id: field.id,
              id: config.componentId,
              label: config.label,
              title: config.label,
              type: field.type,
              fieldType: 'entity',
              name: item.__vModel__,
              column_name: field.column_name,
              uniqueName: uniqueName,
              fullPath: field.__path_name__,
              fullLabel: field.__path_label__
            }
            vm.fieldList.push(data)
          }
          if (config.children && config.children.length > 0) {
            vm.getDrawingItemList(config.children)
          }
        }
      })
    },
    onConfirm() {
      const vm = this
      // 保存条件
      vm.behaviorBind.coder = deepClone(vm.bindObject.coder);
      if (vm.bindObject.coder.enabled) {
        vm.behaviorBind.coder.code = vm.$refs.coder && vm.$refs.coder.getCode();
      }

      vm.behaviorBind.visible = deepClone(vm.bindObject.visible)
      vm.behaviorBind.visible.conditions = vm.$refs['visible'].conditions
      vm.behaviorBind.visible.fxcon = vm.$refs['visible'].onConfirm()

      vm.behaviorBind.hidden = deepClone(vm.bindObject.hidden)
      vm.behaviorBind.hidden.conditions = vm.$refs['hidden'].conditions
      vm.behaviorBind.hidden.fxcon = vm.$refs['hidden'].onConfirm()

      if (!vm.noReadonly) {
        vm.behaviorBind.readonly = deepClone(vm.bindObject.readonly)
        vm.behaviorBind.readonly.conditions = vm.$refs['readonly'].conditions
        vm.behaviorBind.readonly.fxcon = vm.$refs['readonly'].onConfirm()
      }

      if (!vm.noDisabled) {
        vm.behaviorBind.disable = deepClone(vm.bindObject.disable)
        vm.behaviorBind.disable.conditions = vm.$refs['disable'].conditions
        vm.behaviorBind.disable.fxcon = vm.$refs['disable'].onConfirm()
      }

      vm.behaviorBind.enabled = vm.behaviorBind.coder.enabled || vm.behaviorBind.visible.enabled || vm.behaviorBind.hidden.enabled || (!vm.noReadonly && vm.behaviorBind.readonly.enabled) || (!vm.noDisabled && vm.behaviorBind.disable.enabled)

      this.$emit('confirm', vm.behaviorBind)
      this.$emit('update:visible', false)
    },
    onClose() {
      this.$emit('update:visible', false)
    }
  }
}
</script>
<style lang="scss">
  .my-field-con-dialog {
    height: 85vh;

    .fx-body-wrap {
      height: calc(85vh - 100px);
      max-height: calc(85vh - 100px) !important;
    }

    .flow-condition {
      height: 100%;
      width: 100%;

      .data-filter-header {
        display: flex;
        line-height: 28px;
        width: 100%;
        text-align: center;
        color: #999;
        border-bottom: 1px dashed #ccc;
        margin-bottom: 10px;
        padding-bottom: 10px;

        .data-label {
          width: 90px;
        }

        .data-selector {
          width: 260px;

          label {
            height: 28px;
            line-height: 28px;
          }
        }

        .data-field-input {
          width: 200px;
        }
      }

      .condition-content {
        display: block;
        padding-top: 10px;
        border-top: 1px dashed #eee;
        border-bottom: none;
        border-radius: 3px;
        margin-top: 5px;

        .oritem {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: center;

          .oritem-content {
            flex: 1;
            position: relative;
            display: flex;
            flex-direction: row;
            align-items: center;

            .oritem-label {
              min-width: 55px;
              margin-left: 10px;
            }

            .oritem-wrapper {
              width: 90%;
              margin-left: 25px;
              position: relative;

              &:before {
                content: "";
                width: 19px;
                border-left: 1px solid #ddd;
                position: absolute;
                top: 24px;
                bottom: 9px;
                left: -18px;
              }

              .oritem-elem {
                position: relative;
              }

              .add-and-condition {
                height: 32px;
                padding: 5px 0;
                position: relative;
                clear: both;

                &:before {
                  content: "";
                  width: 19px;
                  height: 1px;
                  border-top: 1px solid #ddd;
                  position: absolute;
                  top: 21px;
                  left: -18px;
                }

                .j-button-scope {
                  padding-top: 5px;
                  padding-left: 10px;
                }
              }

              .anditem {
                position: relative;
                clear: both;

                &:before {
                  content: "";
                  width: 19px;
                  height: 1px;
                  border-top: 1px solid #ddd;
                  position: absolute;
                  top: 50%;
                  left: -18px;
                }

                .and-item-elem {
                  height: 48px;
                  padding: 10px 0;
                }
              }
            }
          }

          .oritem-or {
            width: 100%;
            text-align: center;
            color: #999;
            border-bottom: 1px dashed #ccc;
            margin-bottom: 10px;

            span {
              position: relative;
              top: 10px;
              padding: 0 10px;
              background: #fff;
            }
          }

          .el-select__tags {
            max-height: 34px;
            text-overflow: ellipsis;
            overflow: hidden;
            flex-wrap: nowrap;
          }

          .j-button-scope {
            width: 22px;
            height: 22px;
            padding: 0;

            i {
              font-size: 16px;
            }
          }

          .trash-icon {
            position: absolute;
            top: 14px;
            right: 10px;
            padding: 0;

            i {
              font-size: 16px;
            }
          }
        }

        .and-item {
          width: 220px;
          margin-left: 10px;
          display: inline-block;
          position: relative;
          vertical-align: middle;

          .el-select {
            width: 100%;
          }

          &.fieldRelation {
            width: 100px;
          }

          &.fieldValueType {
            width: 100px;
          }

          &.fieldRightSide {
            width: 280px;
          }
        }
      }
    }
  }
</style>
