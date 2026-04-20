<template>
  <el-alert
    class="s-alert"
    :title="title"
    :type="type"
    :description="description"
    :closable="closable"
    :center="center"
    :close-text="closeText"
    :show-icon="showIcon"
    :effect="effect"
  />
</template>
<script>
export default {
  name: 'SAlert',
  props: {
    'title': {
      type: String,
      default: ''
    },
    'type': {
      type: String,
      default: 'info' // success/warning/info/error
    },
    'description': {
      type: String,
      default: undefined // 辅助性文字。也可通过默认 slot 传入
    },
    'closable': {
      type: Boolean,
      default: false
    },
    'center': {
      type: Boolean,
      default: false
    },
    'closeText': {
      type: String,
      default: undefined
    },
    'showIcon': {
      type: Boolean,
      default: true
    },
    'effect': {
      type: String,
      default: 'light' // light/dark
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
.s-alert {
  padding: 0px 16px;
}
</style>
