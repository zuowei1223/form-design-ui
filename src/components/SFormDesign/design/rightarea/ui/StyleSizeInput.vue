<template>
  <div class="ve-number-control vs-style-layout-size ve-has-units" v-bind="$attrs" v-on="$listeners">
    <input v-model="size.value" type="text" class="ve-input" placeholder="auto" @change="changeValue">
    <div class="ve-units" @click="clickUnit"><span class="ve-units-selected">{{ size.unit }}</span></div>
    <div class="vu-layer ve-units-layer" :class="{'vu-visible': unitPopoverVisible}">
      <div class="vu-layer-content">
        <div class="ve-unit-item" @click="changeUnit('px')">px</div>
        <div class="ve-unit-item" @click="changeUnit('%')">%</div>
        <div v-if="isVertical" class="ve-unit-item" @click="changeUnit('vh')">vh</div>
      </div>
    </div>
    <div class="ve-ticks">
      <i class="ve-tick ve-tick-up" @click="add" />
      <i class="ve-tick ve-tick-down" @click="sub" />
    </div>
  </div>
</template>
<script>
export default {
  name: "StyleSizeInput",
  props: {
    size: {
      type: Object,
      default: null
    },
    isVertical: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      unitPopoverVisible: false
    }
  },
  computed: {
    minValue() {
      return 0;
    },
    maxValue() {
      return this.size.unit === '%' ? 100 : 2000;
    }
  },
  methods: {
    add() {
      this.changeValue(++this.size.value);
    },
    sub() {
      this.changeValue(--this.size.value);
    },
    changeValue() {
      if (this.size.value !== '' && this.size.value !== 'auto') {
        let value = Number.parseInt(this.size.value);
        value = isNaN(value) ? 0 : value;
        if (value > this.maxValue) {
          value = this.maxValue;
        }
        if (value < this.minValue) {
          value = this.minValue;
        }
        this.$set(this.size, 'value', value);
        this.$emit('change', this.size);
      }
    },
    clickUnit() {
      this.unitPopoverVisible = true;
    },
    changeUnit(unit) {
      this.unitPopoverVisible = false;
      this.$set(this.size, 'unit', unit);
      this.$emit('change', this.size);
    }
  }
}
</script>
<style lang="less">
  .vu-layer {
    z-index: 100000;
    position: absolute;
    background: #fff;
    color: #333;
    right: 0;
    top: 20px;
    transform: translate(-100%, -100%);
    visibility: hidden;
    pointer-events: none;
    min-width: 80px;

    &.vu-visible {
      pointer-events: auto;
      transform: none;
      visibility: visible;
    }
    .vu-layer-content {
      min-height: 20px;
    }
  }
  .ve-units-layer .ve-unit-item {
    text-transform: lowercase;
    padding: 5px 8px;
    cursor: pointer;
    color: rgba(0,0,0,.6);
    font-family: Monaco,monospace;
    font-size: 12px;
  }
</style>
