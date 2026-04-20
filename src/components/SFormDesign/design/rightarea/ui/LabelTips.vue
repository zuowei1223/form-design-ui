<template>
  <div class="lc-field lc-inline-field">
    <div class="lc-field-head">
      <lc-field-label title="标题提示" tooltip="属性：labelTipsTypes" />
    </div>
    <div class="lc-field-body">
      <div class="lc-setter-mixed">
        <el-radio-group v-model="activeData.labelTips" class="ve-choice-control ve-compact">
          <el-radio-button label="none" class="ve-option">无</el-radio-button>
          <el-radio-button label="text" class="ve-option">文本</el-radio-button>
          <el-radio-button label="render" class="ve-option">自定义</el-radio-button>
        </el-radio-group>
        <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="labelTipsBind" />
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: 'SLabelTips',
  components: {
  },
  props: {
    formConf: {
      required: true,
      type: Object
    },
    activeData: {
      required: true,
      type: Object
    }
  },
  data() {
    return {}
  },
  computed: {
  },
  methods: {
  }
}
</script>
