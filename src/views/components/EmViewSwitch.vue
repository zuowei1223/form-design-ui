<template>
  <div v-if="formConf" class="xpm-view-switch" style="display: flex;">
    <div title="舒适" :class="['x-vs', 'x-single', {'active' : viewSize === 'x-single'}]" @click="handleViewSize('x-single')">
      <span />
    </div>
    <div title="舒适" :class="['x-vs', 'x-large', {'active' : viewSize === 'x-large'}]" @click="handleViewSize('x-large')">
      <span />
      <span />
    </div>
    <div title="紧凑" :class="['x-vs', 'x-middle', {'active' : viewSize === 'x-middle'}]" @click="handleViewSize('x-middle')">
      <span />
      <span />
      <span />
    </div>
    <div title="紧凑" :class="['x-vs', 'x-mini', {'active' : viewSize === 'x-mini'}]" @click="handleViewSize('x-mini')">
      <span />
      <span />
      <span />
      <span />
    </div>
  </div>
</template>
<script>
import { getFormSpan } from "@/components/SFormDesign/config/form/form";

export default {
  name: 'EmViewSwitch',
  props: {
    formConf: Object
  },
  data() {
    return {}
  },
  computed: {
    viewSize() {
      return this.$store.state.app.viewSize;
    }
  },
  methods: {
    handleViewSize(viewSize) {
      this.formConf.span = getFormSpan(viewSize);
      this.$store.state.app.viewSize = viewSize;
    }
  }
}
</script>
<style lang="less">
  .xpm-view-switch {
    display: -webkit-box;
    display: -webkit-flex;
    display: -ms-flexbox;
    display: flex;
    margin-right: 8px;
    -webkit-border-radius: 3px;
    border-radius: 3px;
    background-color: #fff;
    border: 1px solid #dee1e6;

    span {
      width: 2px;
      height: 14px;
      margin: 0 1px;
      background: #737881;
    }

    .x-vs {
      display: -webkit-box;
      display: -webkit-flex;
      display: -ms-flexbox;
      display: flex;
      width: 26px;
      height: 26px;
      -webkit-box-align: center;
      -webkit-align-items: center;
      -ms-flex-align: center;
      align-items: center;
      -webkit-box-pack: center;
      -webkit-justify-content: center;
      -ms-flex-pack: center;
      justify-content: center;
      cursor: pointer;
      -webkit-box-sizing: border-box;
      box-sizing: border-box;

      &.x-large,
      &.x-middle,
      &.x-mini {
        border-left: 1px solid #dee1e6;
      }

      &.active {
        background: #fff3eb;

        span {
          background: #ff8000;
        }
      }
    }

  }
</style>
