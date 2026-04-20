<template>
  <div class="lc-field lc-inline-field">
    <div class="lc-field-head">
      <lc-field-label :title="title" :tooltip="'属性：' + title" />
    </div>
    <div class="lc-field-body">
      <div class="ve-number-control">
        <input v-model.number="rawValue" type="number" class="ve-input" placeholder="" @change="changeRawValue">
        <div class="ve-ticks">
          <i class="ve-tick ve-tick-up" @click="tickClick('up')" />
          <i class="ve-tick ve-tick-down" @click="tickClick('down')" />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: 'NumberItem',
  components: {
  },
  props: {
    title: {
      type: String,
      default: null
    },
    value: {
      type: Number,
      default: null
    },
    min: {
      type: Number,
      default: null
    },
    max: {
      type: Number,
      default: null
    }
  },
  data() {
    return {
      rawValue: ''
    }
  },
  mounted() {
    this.rawValue = this.value;
  },
  methods: {
    changeRawValue() {
      if (this.rawValue !== this.value) {
        this.$emit('update:value', this.rawValue);
      }
    },
    tickClick(type) {
      const step = type === 'up' ? 1 : -1;
      let nextValue = isNaN(parseInt(this.rawValue)) ? 0 : parseInt(this.rawValue);
      nextValue = step + nextValue;
      if (this.max !== undefined && nextValue > this.max) {
        nextValue = this.max;
      } else if (this.min !== undefined && nextValue < this.min) {
        nextValue = this.min;
      }
      if (nextValue !== this.value) {
        this.$emit('update:value', nextValue);
      }
    }
  }
}
</script>
