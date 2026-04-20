<template>
  <div class="mobile-apps">
    <div class="menu-list" />
  </div>
</template>
<script>
export default {
  name: 'SMobileApps',
  props: {
    formConf: {
      required: true,
      type: Object
    },
    entity: {
      type: Object,
      default: null
    },
    value: {
      type: String,
      default: "home"
    }
  },
  data() {
    return {}
  },
  mounted() {
  },
  methods: {
    handleActive(active) {
      this.$emit('update:value', active)
    }
  }
}
</script>
