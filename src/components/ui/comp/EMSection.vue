<template>
  <div class="fc_hd p-flex p-item-center">
    <div class="fc_all-btns p-flex p-item-center">
      <div>显示全部信息</div>
      <el-switch />
    </div>
    <div class="fc_auto-btns p-flex p-pointer">
      <div class="el-tooltip fc_auto-btn fc_auto-btn--active"><i class="p-unicode"></i></div>
      <div class="fc_btnline" />
      <div class="el-tooltip fc_auto-btn"><i class="p-unicode"></i></div>
    </div>
  </div>
</template>
<script>
export default {
  name: "EMSection",
  props: {},
  data() {
    return {}
  }
}
</script>
