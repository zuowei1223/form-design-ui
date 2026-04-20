<template>
  <el-divider :direction="direction" :content-position="contentPosition" :class="{ 'not-empty' : isNotEmpty }">{{ html }}</el-divider>
</template>
<script>
export default {
  name: 'SDivider',
  props: {
    'direction': {
      type: String,
      default: 'horizontal'
    },
    'contentPosition': {
      type: String,
      default: 'center'
    },
    'html': {
      type: String,
      default: undefined
    }
  },
  computed: {
    isNotEmpty() {
      return !!this.html
    }
  }
}
</script>
<style lang="scss" scoped>
  .el-divider--horizontal {
    margin: 10px 0;
  }
</style>
