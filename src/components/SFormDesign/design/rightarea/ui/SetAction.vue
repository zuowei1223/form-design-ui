<template>
  <div class="lc-setter-actions" style="height: 28px;" v-bind="$attrs" v-on="$listeners" @click="valueSetClick()">
    <div :class="['lc-title only-icon', {'variable-binded': isVariableBind}]" style="font-weight: bold; height: 100%;">
      <svg-icon class-name="ve-svgicon action-formula" icon-class="action-formula" style="width: 24px;height: 100%;" />
    </div>
    <JsFunction
      v-if="valueModalVisible && enableValueSet && value && entity && true"
      :visible.sync="valueModalVisible"
      :form-conf="formConf"
      :form="entity.form"
      :active-data="activeData"
      :action-prop="value"
      :unbind="true"
      @change="changeValueBind"
      @unbind="unbindValue"
    />
  </div>
</template>

<script>
import JsFunction from "@/components/ui/coder/JsFunction";
import { createNewAction } from "@/components/SFormDesign/config/PageAction";

export default {
  name: "SetAction",
  components: {
    JsFunction
  },
  props: {
    entity: {
      required: false,
      type: Object,
      default: () => ({})
    },
    formConf: {
      required: true,
      type: Object
    },
    activeData: {
      type: Object,
      default: null
    },
    valuePath: {
      type: Object,
      default: null
    },
    name: {
      type: String,
      default: ""
    }
  },
  data() {
    return {
      value: null,
      valueModalVisible: false
    }
  },
  computed: {
    enableValueSet() {
      return this.valuePath && this.name && true;
    },
    isVariableBind() {
      return this.valuePath && this.name && this.valuePath[this.name] && true;
    }
  },
  methods: {
    valueSetClick() {
      const vm = this
      if (vm.enableValueSet) {
        if (vm.valuePath[vm.name]) {
          vm.value = vm.valuePath[vm.name]
        } else {
          vm.value = createNewAction(vm.name)
          vm.value.code = ''
        }
        vm.valueModalVisible = true
      }
    },
    changeValueBind(valueCode) {
      this.value = this.$set(this.valuePath, this.name, valueCode);
    },
    unbindValue() {
      this.value = null;
      this.$set(this.valuePath, this.name, null);
    }
  }
}
</script>

<style lang="scss" scoped>
  .variable-binded {
    background: #006cff;
    background: var(--color-brand, #006cff);
    color: #fff !important;
    border-radius: 3px
  }
</style>
