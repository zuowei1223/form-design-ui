<template>
  <div id="@design-fieldSize" class="lc-field lc-inline-field">
    <div class="lc-field-head">
      <lc-field-label title="尺寸" tooltip="属性：size" />
    </div>
    <div class="lc-field-body">
      <el-radio-group v-model="activeData.size" class="ve-choice-control ve-compact">
        <el-radio-button label="mini" class="ve-option">小</el-radio-button>
        <el-radio-button label="small" class="ve-option">中</el-radio-button>
        <el-radio-button label="medium" class="ve-option">大</el-radio-button>
      </el-radio-group>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SFieldSize',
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
