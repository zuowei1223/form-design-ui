<template>
  <div class="ve-label" :class="{ 'underline': underline }">
    <el-tooltip v-if="!!tooltip" placement="top">
      <div slot="content">{{ tooltip }}</div>
      <div class="ve-field-title"><span class="ve-title">{{ title }}</span></div>
    </el-tooltip>
    <div class="ve-field-title"><span v-if="!tooltip" class="ve-title">{{ title }}</span></div>
  </div>
</template>
<script>
export default {
  name: 'VeFieldLabel',
  props: {
    title: {
      type: String,
      default: null
    },
    tooltip: {
      type: String,
      default: null
    },
    underline: {
      type: Boolean,
      default: false
    }
  }
}
</script>
<style>
  .underline {
    border-bottom: #999 1px dashed;
  }
</style>
