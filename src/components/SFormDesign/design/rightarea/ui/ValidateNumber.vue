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
          <div class="ve-field-head"><span class="ve-field-title"><b class="ve-word">启</b><b class="ve-word">用</b></span></div>
          <div class="ve-field-body">
            <div class="ve-bool-control">
              <el-switch v-model="activeData.__validator__[field].enabled" />
            </div>
          </div>
          <div class="engine-field-foot" />
        </div>
        <div class="ve-field ve-inline-field">
          <div class="ve-field-head">
            <span class="ve-field-title"><b class="ve-word">{{ title }}</b></span>
          </div>
          <div class="ve-field-body">
            <el-input-number
              v-model="activeData.__validator__[field].value"
              :placeholder="'请输入' + title"
              controls-position="right"
              size="mini"
              style="width: 100%;"
              :min="0"
            />
          </div>
          <div class="engine-field-foot" />
        </div>
        <div class="ve-field ve-inline-field">
          <div class="ve-field-head">
            <span class="ve-field-title">错误提示</span>
          </div>
          <div class="ve-field-body">
            <el-input
              v-model="activeData.__validator__[field].errorMessage"
              :placeholder="'请输入' + title"
              size="mini"
            />
          </div>
          <div class="engine-field-foot" />
        </div>
      </div>
    </div>
    <div slot="reference" class="vs-validation-ruleitem">
      <div class="vs-ruleitem-body" @click="function($event) {$event.stopPropagation();}">{{ title }}</div>
      <div class="vs-ruleitem-actions">
        <div class="ve-icon-button ve-icon-button-default vs-action-edit" title="编辑">
          <svg-icon icon-class="vs-action-edit" />
        </div>
        <div
          title="启用"
          class="ve-icon-button ve-icon-button-default vs-action-check"
          :class="{'vs-checked': checkState, ' active': checkState}"
          @click="setCheckState($event)"
        >
          <svg-icon v-if="!checkState" icon-class="vs-action-check" />
          <svg-icon v-if="checkState" icon-class="vs-action-checked" />
        </div>
      </div>
    </div>
  </el-popover>
</template>
<script>
export default {
  name: 'SValidateNumber',
  components: {},
  props: {
    formConf: {
      required: true,
      type: Object
    },
    activeData: {
      required: true,
      type: Object
    },
    field: {
      type: String,
      required: true
    },
    title: {
      type: String,
      default: null
    }
  },
  data() {
    return {
      popupVisible: false
    }
  },
  computed: {
    value() {
      return this.activeData.__validator__[this.field].value || undefined;
    },
    checkState() {
      return this.activeData.__validator__[this.field].enabled || undefined;
    }
  },
  methods: {
    setCheckState($event) {
      const checkState = this.activeData.__validator__[this.field].enabled;
      this.$set(this.activeData.__validator__[this.field], 'enabled', !checkState);
      $event.stopPropagation();
    },
    getFieldMaxLength(activeData) {
      switch (activeData.type) {
        case 'INTEGER':
        case 'DECIMAL':
        case 'NUMBER':
        case 'PRICE':
        case "CURRENCY":
        case "PERCENTAGE":
          return undefined
        case "DATETIME":
          return undefined
        case "CODE":
          return activeData.__field__ && activeData.__field__.length || 64
        case "TEXT":
        case "TEXTAREA": {
          const length = activeData.__field__ && activeData.__field__.length || 200
          return parseInt('' + length / 2)
        }
        default:
          return activeData.__field__ && activeData.__field__.length || 100
      }
    }
  }
}
</script>
