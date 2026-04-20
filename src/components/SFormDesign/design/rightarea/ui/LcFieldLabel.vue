<template>
  <div class="lc-label" :class="{ 'underline': underline }">
    <!--<el-tooltip v-if="!!tooltip" placement="top">
      <div slot="content">{{ tooltip }}</div>
      <div class="lc-field-title"><span class="lc-title" v-html="title" /></div>
    </el-tooltip>
    <div class="lc-field-title"><span v-if="!tooltip" class="lc-title">{{ title }}</span></div>-->
    <div class="lc-field-title"><span class="lc-title" v-html="title" /></div>
  </div>
</template>
<script>
export default {
  name: 'LcFieldLabel',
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
