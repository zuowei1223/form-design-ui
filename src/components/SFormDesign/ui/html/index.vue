<template>
  <div v-html="html" />
</template>
<script>
export default {
  name: 'SHtml',
  props: {
    'html': {
      type: String,
      default: ''
    }
  }
}
</script>
<style lang="scss" scoped>
</style>
