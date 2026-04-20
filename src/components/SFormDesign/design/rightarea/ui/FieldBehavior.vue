<template>
  <div style="width: 100%;" v-bind="$attrs" v-on="$listeners">
    <div id="@design-field-behavior" class="lc-field lc-inline-field">
      <div class="lc-field-head">显示状态</div>
      <div class="lc-field-body">
        <div class="lc-setter-mixed">
          <el-radio-group v-model="activeData.behavior" class="ve-choice-control ve-compact" :disabled="isDisabled" @change="behaviorChange">
            <el-radio-button label="NORMAL" class="ve-option">显示</el-radio-button>
            <el-radio-button v-if="!noDisabled" label="DISABLED" class="ve-option">禁用</el-radio-button>
            <el-radio-button v-if="!noReadonly" label="READONLY" class="ve-option">只读</el-radio-button>
            <el-radio-button label="HIDDEN" class="ve-option">隐藏</el-radio-button>
          </el-radio-group>
          <FieldBehaviorSet :entity="entity" :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :no-disabled="noDisabled" :no-readonly="noReadonly" />
        </div>
      </div>
    </div>
    <div id="@design-field-mobileHide" class="lc-field lc-inline-field">
      <div class="lc-field-head">隐藏字段（移动端）</div>
      <div class="lc-field-body">
        <el-switch v-model="activeData.hideMobile" />
      </div>
    </div>
  </div>
</template>

<script>
import FieldBehaviorSet from "./FieldBehaviorSet";

export default {
  name: 'SFieldBehavior',
  components: {
    FieldBehaviorSet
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
    }
  },
  data() {
    return {}
  },
  computed: {
    isDisabled() {
      return !this.noDisabled && this.activeData.__field__ && this.activeData.__field__.disabled === true
    }
  },
  mounted() {
    // console.log(this.activeData.behavior)
  },
  methods: {
    behaviorChange(val) {
      this.$set(this.activeData, 'disabled', val === 'DISABLED');
      this.$set(this.activeData, 'readonly', val === 'READONLY');
      this.$set(this.activeData, 'hidden', val === 'HIDDEN');
    }
  }
}
</script>
