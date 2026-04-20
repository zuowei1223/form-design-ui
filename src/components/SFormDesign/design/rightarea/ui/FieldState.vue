<template>
  <div class="lc-field lc-inline-field">
    <div class="lc-field-head">
      <lc-field-label title="状态" tooltip="属性：state" />
    </div>
    <div class="lc-field-body">
      <div class="lc-setter-mixed">
        <el-radio-group v-model="activeData.state" class="ve-choice-control ve-compact">
          <el-radio-button label="normal" class="ve-option">正常</el-radio-button>
          <el-radio-button label="error" class="ve-option">失败</el-radio-button>
          <el-radio-button label="loading" class="ve-option">加载中</el-radio-button>
          <el-radio-button label="success" class="ve-option">成功</el-radio-button>
        </el-radio-group>
      </div>
    </div>
  </div>
</template>
<script>

export default {
  name: 'SFieldState',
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
