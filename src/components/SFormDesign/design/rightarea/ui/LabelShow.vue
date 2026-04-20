<template>
  <div class="lc-field lc-inline-field">
    <div class="lc-field-head">显示标题</div>
    <div class="lc-field-body">
      <el-radio-group v-model="activeData.__config__.showLabel" class="ve-choice-control ve-compact">
        <el-radio-button :label="true" class="ve-option">显示</el-radio-button>
        <el-radio-button :label="false" class="ve-option">隐藏</el-radio-button>
      </el-radio-group>
    </div>
  </div>
</template>
<script>
import handleClipboard from "@/utils/clipboard";

export default {
  name: 'SLabelShow',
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
    copyClipboard(event) {
      const componentId = this.activeData && this.activeData.__config__.componentId || '';
      handleClipboard(componentId, event);
    }
  }
}
</script>
