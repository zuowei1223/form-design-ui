<template>
  <el-card class="em-group">
    <div v-if="item.showHeader" slot="header" class="header">
      <span class="title">{{ item.__config__.label }}</span>
      <el-button type="text" circle icon="el-icon-refresh" title="刷新" />
    </div>
    <div class="content">
      <slot />
    </div>
  </el-card>
</template>
<script>
export default {
  name: 'EMGroup',
  props: {
    item: {
      type: Object,
      required: true
    }
  },
  data() {
    return {}
  },
  mounted() {
  }
}
</script>
<style lang="scss">

</style>
