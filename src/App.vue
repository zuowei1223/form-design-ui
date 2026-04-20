<template>
  <div id="design-app" class="app-wrapper">
    <router-view />
  </div>
</template>

<script>

export default {
  name: 'App',
  data() {
    return {
      version: '1.0.0'
    }
  },
  created() {
  },
  mounted() {
    this.version = process.env.VUE_APP_VERSION
  }
}
</script>
<style>
.app-wrapper {
  width: 100%;
  height: 100%;
  min-width: 1200px;
}
</style>
