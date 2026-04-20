<template>
  <div style="display: flex; height: 32px;">
    <span style="width: 90px; line-height: 20px;">签订/暂估金额</span>
    <div style="flex: 1;">
      <el-progress
        :stroke-linecap="item.strokeLinecap"
        :text-inside="item.textInside"
        :stroke-width="item.strokeWidth"
        :percentage="percentage"
        class="em-progress-bar"
      />
    </div>
  </div>
</template>
<script>
export default {
  name: 'EMProgressBar',
  props: {
    item: Object
  },
  data() {
    return {
      percentage: 0
    }
  }
}
</script>
<style lang="scss">
  .el-progress.el-progress--line.em-progress-bar {
    .el-progress-bar {
      .el-progress-bar__outer,
      .el-progress-bar__inner {
        border-radius: 2px;
      }
    }

    .el-progress__text {
      font-size: 14px !important;
    }
  }
</style>
