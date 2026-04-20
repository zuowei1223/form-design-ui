<template>
  <div class="empty">
    <img src="/static/app/img/empty.png" alt="暂无数据" style="height: 140px;">
    <span class="text">{{ text }}</span>
  </div>
</template>

<script>
export default {
  name: "EMTableEmpty",
  props: {
    text: {
      type: String,
      default: '暂无数据'
    }
  },
  data() {
    return {}
  },
  methods: {

  }
}
</script>

<style lang="scss" scoped>
  .empty {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    img {
      width: 140px;
    }
  }
</style>
