<template>
  <div class="layout-container">
    <div class="layout-main">
      <router-view />
    </div>
  </div>
</template>

<script>
export default {
  name: 'Layout'
}
</script>

<style scoped>
.layout-container {
  width: 100%;
  height: 100vh;
}
.layout-main {
  width: 100%;
  height: 100%;
}
</style>
