<template>
  <div class="engine-field-foot">
    <div class="engine-field-variable-wrapper">
      <div>
        <i class="ve-icon-tip engine-field-variable-switcher " data-tip="绑定变量">
          <svg-icon class-name="ve-svgicon action-formula" icon-class="action-formula" style="width: 24px;height: 24px;" />
          <div data-role="tip" type="text/tip" data-position="bottom center" data-theme="default" style="display: none;">绑定变量</div>
        </i>
      </div>
    </div>
  </div>
</template>
<script>
import ValueDialog from "@/components/SFormDesign/formula/ValueDialog";

export default {
  name: "FieldVariableSwitcher",
  components: {
    ValueDialog
  },
  props: {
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
    isVariableBinded() {
      return this.valuePath && this.name && this.valuePath[this.name] && true;
    }
  },
  methods: {
    valueSetClick() {
      if (this.enableValueSet) {
        this.value = this.valuePath[this.name] || "";
        this.valueModalVisible = true;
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
