<template>
  <el-popover
    v-model="popupVisible"
    placement="left-start"
    trigger="click"
    popper-class="ve-popup ve-align-left ve-visible-normal ve-popup-loopdata"
  >
    <div class="ve-icon-button ve-icon-button-default ve-popup-close" @click="popupVisible=false">
      <svg-icon icon-class="lt-close" class-name="ve-svgicon" />
    </div>
    <div class="ve-popup-content">
      <div class="vs-rule-editor" style="width: 248px;">
        <div class="ve-field ve-inline-field">
          <div class="ve-field-head">
            <span class="ve-field-title"><b class="ve-word">启</b><b class="ve-word">用</b></span>
          </div>
          <div class="ve-field-body">
            <div class="ve-bool-control">
              <el-switch v-model="activeData.__validator__.required.enabled" :disabled="isDisabled" />
            </div>
          </div>
          <div class="engine-field-foot" />
        </div>
        <div class="ve-field ve-inline-field">
          <div class="ve-field-head">
            <span class="ve-field-title"><b class="ve-word">错</b><b class="ve-word">误</b><b class="ve-word">提</b><b class="ve-word">示</b></span>
          </div>
          <div class="ve-field-body">
            <div class="ve-text-control vs-i18n">
              <input v-model="activeData.__validator__.required.errorMessage" class="ve-input" placeholder="请输入" type="text">
            </div>
          </div>
          <div class="engine-field-foot" />
        </div>
      </div>
    </div>
    <div slot="reference" class="vs-validation-ruleitem">
      <div class="vs-ruleitem-body" @click="function($event) {$event.stopPropagation();}">必填</div>
      <div class="vs-ruleitem-actions">
        <div class="ve-icon-button ve-icon-button-default vs-action-edit" title="编辑">
          <svg-icon icon-class="vs-action-edit" />
        </div>
        <div
          title="启用"
          class="ve-icon-button ve-icon-button-default vs-action-check"
          :class="{'vs-checked': activeData.__validator__.required.enabled, ' active': activeData.__validator__.required.enabled, 'disabled': isDisabled}"
          @click="clickActionEnabled($event)"
        >
          <svg-icon v-if="!activeData.__validator__.required.enabled" icon-class="vs-action-check" />
          <svg-icon v-if="activeData.__validator__.required.enabled" icon-class="vs-action-checked" />
        </div>
      </div>
    </div>
  </el-popover>
</template>
<script>
export default {
  name: 'SValidateRequired',
  components: {},
  props: {
    formConf: {
      type: Object,
      required: true
    },
    activeData: {
      type: Object,
      required: true
    },
    field: {
      type: String,
      default: 'required'
    },
    title: {
      type: String,
      default: '必填'
    }
  },
  data() {
    return {
      popupVisible: false
    }
  },
  computed: {
    isDisabled() {
      return this.activeData.__field__ && this.activeData.__field__.notnull === true;
    }
  },
  methods: {
    clickActionEnabled($event) {
      if (!this.isDisabled) {
        const rawValue = this.activeData.__validator__[this.field].enabled;
        this.$set(this.activeData.__validator__[this.field], "enabled", !rawValue);
        $event.stopPropagation();
      }
    }
  }
}
</script>
