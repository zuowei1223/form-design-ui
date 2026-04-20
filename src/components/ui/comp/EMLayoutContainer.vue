<template>
  <div :ref="item.__config__.componentId" :class="['em-container-layout', customClass]" :span="span">
    <div v-if="item.showHeader" class="header">
      <span class="title">
        <span class="left-border" />
        {{ item.__config__.label }}
      </span>
      <el-button v-show="false" type="text" circle icon="el-icon-refresh" title="刷新" />
    </div>
    <div :class="['content']" :style="customStyle">
      <slot />
    </div>
  </div>
</template>
<script>
export default {
  name: 'EMLayoutContainer',
  props: {
    item: {
      type: Object,
      required: true
    },
    customStyle: {
      type: [String, Object],
      default: ''
    },
    customClass: {
      type: String,
      default: ''
    },
    span: {
      type: Number,
      default: 24
    }
  },
  data() {
    return {}
  }
}
</script>

<style lang="scss" scoped>
  .em-container-layout {
    margin-bottom: 5px;

    .header {
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 0;
      margin-bottom: 8px;
      border-bottom: #dee1e6 1px solid;

      .title {
        flex: 1;
        padding: 8px 10px 4px 10px;

        .left-border {
          height: 24px;
          margin-right: 5px;
          border-left: 3px solid #1890ff;
        }
      }
    }

    .content {
      padding-top: 10px;
      margin: 0;
    }
  }
</style>
