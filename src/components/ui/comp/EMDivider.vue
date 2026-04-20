<template>
  <div>
    <span direction="vertical" class="span-divider" />
    <span style="float: left;font-size: 14px;">{{ title }}</span>
  </div>
</template>
<script>
export default {
  name: 'EMDivider',
  props: {
    title: {
      type: String,
      default: ''
    }
  }
}
</script>
<style>
  .span-divider {
    width: 2px;
    height: 18px;
    float: left;
    display: inline-block;
    margin: 0 10px 5px 0;
    vertical-align: middle;
    background-color: #dcdfe6;
  }
</style>
