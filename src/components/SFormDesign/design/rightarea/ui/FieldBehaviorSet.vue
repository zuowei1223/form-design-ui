<template>
  <div class="lc-setter-actions lc-behavior-settings" v-bind="$attrs" v-on="$listeners" @click="valueSetClick()">
    <span class="lc-title only-icon">
      <b :class="[{'variable-binded': isVariableBind}]">
        <svg-icon class-name="ve-svgicon action-formula" icon-class="action-formula" style="width: 24px;height: 24px;" />
      </b>
    </span>
    <FieldBehaviorModal
      v-if="isVisible && behaviorBind"
      :visible.sync="isVisible"
      :entity="entity"
      :form-conf="formConf"
      :drawing-list="drawingList"
      :active-data="activeData"
      :behavior-bind="behaviorBind"
      :no-disabled="noDisabled"
      :no-readonly="noReadonly"
      @confirm="onBind"
    />
  </div>
</template>

<script>
import FieldBehaviorModal from "./FieldBehaviorModal";
import { deepClone } from "@/utils";

export default {
  name: "FieldBehavior",
  components: {
    FieldBehaviorModal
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
    noReadonly: {
      type: Boolean,
      default: false
    },
    noDisabled: {
      type: Boolean,
      default: false
    },
    varName: {
      type: String,
      default: 'behaviorBind'
    }
  },
  data() {
    return {
      isVisible: false,
      behaviorBind: null
    }
  },
  computed: {
    isVariableBind() {
      return this.activeData[this.varName] && this.activeData[this.varName].enabled && true
    }
  },
  methods: {
    valueSetClick() {
      const vm = this
      if (!vm.activeData[this.varName]) {
        vm.behaviorBind = vm.getDefaultBehaviorBind()
        vm.$set(vm.activeData, this.varName, vm.behaviorBind)
      } else {
        vm.behaviorBind = deepClone(vm.activeData[this.varName])
      }
      vm.isVisible = true
    },
    getDefaultBehaviorBind() {
      return {
        enabled: false,
        visible: {
          enabled: false,
          title: '条件显示',
          conditions: []
        },
        hidden: {
          enabled: false,
          title: '条件隐藏',
          conditions: []
        },
        readonly: {
          enabled: false,
          title: '条件只读',
          conditions: []
        },
        disable: {
          enabled: false,
          title: '条件禁用',
          conditions: []
        },
        coder: {
          enabled: false,
          title: '代码控制',
          code: ''
        }
      }
    },
    onBind(data) {
      this.$set(this.activeData, this.varName, data)
    }
  }
}
</script>

<style lang="scss">
  .lc-behavior-settings {
    .variable-binded {
      background: #006cff;
      background: var(--color-brand, #006cff);
      color: #fff !important;
      border-radius: 3px
    }
  }
</style>
