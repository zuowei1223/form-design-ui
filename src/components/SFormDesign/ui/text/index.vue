<template>
  <div class="label">{{ varText }}</div>
</template>
<script>
export default {
  name: 'SText',
  props: {
    name: {
      type: String,
      default: ''
    },
    dataFullIndex: {
      type: String,
      default: ''
    }
  },
  computed: {
    varText() {
      const text = this.dataFullIndex || this.name || ''
      return text ? `\${${text}}` : ''
    }
  }
}
</script>
<style lang="scss" scoped>
  .label {
    width: 100%;
    height: 28px;
    border-bottom: #b3d4fc 1px solid;
    font-size: 12px;
  }
</style>
