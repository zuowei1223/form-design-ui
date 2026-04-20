<template>
  <div class="lc-field lc-inline-field">
    <div class="lc-field-head">{{ title }}</div>
    <div class="lc-field-body">
      <el-input-number v-model="activeData.__field__.decimals" size="mini" :min="0" :max="10" controls-position="right" />
    </div>
  </div>
</template>

<script>
export default {
  name: 'SPrecision',
  components: {
  },
  props: {
    formConf: {
      required: true,
      type: Object
    },
    activeData: {
      required: true,
      type: Object
    },
    title: {
      type: String,
      default: '小数位数'
    }
  },
  data() {
    return {
      min: 0,
      max: 10
    }
  },
  computed: {},
  methods: {
    tickClick(type) {
      const step = type === 'up' ? 1 : -1;
      let nextValue = isNaN(parseInt(this.activeData.precision)) ? 0 : parseInt(this.activeData.precision);
      nextValue = step + nextValue;
      if (this.max !== undefined && nextValue > this.max) {
        nextValue = this.max;
      } else if (this.min !== undefined && nextValue < this.min) {
        nextValue = this.min;
      }
      this.activeData.precision = nextValue;
    }
  }
}
</script>
