<template>
  <div class="ve-number-control vs-style-layout-size ve-has-units">
    <input type="text" class="ve-input" placeholder="1431" value="100">
    <div class="ve-units"><span class="ve-units-selected">%</span></div>
    <div class="ve-ticks"><i class="ve-tick ve-tick-up" /><i class="ve-tick ve-tick-down" /></div>
  </div>
</template>
<script>
export default {
  name: 'VeNumber',
  props: {
    units: {
      type: Array,
      default: function() { return [] }
    }
  }
}
</script>
