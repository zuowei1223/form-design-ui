<template>
  <div v-if="formConf.simulatorMode==='desktop' && false" id="@design-labelPosition" class="lc-field lc-inline-field">
    <div class="lc-field-head">
      <lc-field-label title="标题位置" tooltip="属性：labelPosition" :underline="false" />
    </div>
    <div class="lc-field-body">
      <el-radio-group v-model="formConf.labelPosition" class="ve-choice-control ve-compact">
        <el-radio-button label="left" class="ve-option">左侧</el-radio-button>
        <el-radio-button label="right" class="ve-option">右侧</el-radio-button>
        <el-radio-button label="top" class="ve-option">上</el-radio-button>
        &lt;!&ndash;<el-radio-button label="inline" class="ve-option">内</el-radio-button>&ndash;&gt;
      </el-radio-group>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SLabelPosition',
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
