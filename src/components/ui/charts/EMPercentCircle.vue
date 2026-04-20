<template>
  <div
    class="b-percentdone-circle"
    :data-value="percentValue"
    role="presentation"
    :style="{'height': '30.75px', 'width': '30.75px', '--gantt-percentdone-angle': angle, 'background-image': percentValue === 100 ? colorDone : color}"
    v-bind="$attrs"
    v-on="$listeners"
  />
</template>
<script>
export default {
  name: "EMPercentCircle",
  props: {
    value: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      percentValue: 0,
      numberValue: 0,
      angle: '0turn',
      color: 'conic-gradient(#3183fe 0 var(--gantt-percentdone-angle), transparent var(--gantt-percentdone-angle) 1turn)',
      colorDone: 'conic-gradient(#00FF7F 0 var(--gantt-percentdone-angle), transparent var(--gantt-percentdone-angle) 1turn)'
    }
  },
  watch: {
    value(value) {
      this.onChangeValue()
    }
  },
  mounted() {
    this.onChangeValue()
  },
  methods: {
    onChangeValue() {
      this.percentValue = this.getCirclePercent(this.value)
      this.numberValue = this.percentValue / 100
      this.angle = this.numberValue + 'turn'
    },
    getCirclePercent(percent) {
      if (percent > 100) {
        percent = 100
      }
      if (percent < 0) {
        percent = 0
      }
      return Math.round(percent)
    }
  }
}
</script>
