<template>
  <div class="mobile-list-row">
    <div v-if="false" class="selection">
      <el-checkbox />
    </div>
    <div class="list-row">
      <div class="label">{{ item.title }}</div>
      <div class="content">----</div>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    item: {
      type: Object,
      required: true
    }
  },
  data() {
    return {}
  }
}
</script>
<style lang="scss">
  .vc-table-mobile {
    position: relative;
    width: 100%;
    padding: 5px 0;

    .mobile-list-row {
      min-height: 2rem;
      padding-bottom: 0.1rem;
      border-bottom: 1px solid #c0c4cc;
      display: flex;
      align-items: center;
      justify-content: center;

      .selection {
        padding: 0.5rem;
      }

      .list-row {
        flex: 1;
        text-align:left;
        padding: 0.5rem 1rem;
        display: flex;
        align-items: center;

        .label {
          width: 10rem;
        }

        .content {
          flex: 1;
        }
      }
    }
  }
</style>
