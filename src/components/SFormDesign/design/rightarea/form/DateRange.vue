<template>
  <div v-if="activeData.type==='daterange'" id="@design-DateRange-conf" v-bind="$attrs" style="margin: 12px 0;">
    <div class="lc-field lc-inline-field">
      <div class="lc-field-head">选择范围时<br>的分隔符</div>
      <div class="lc-field-body">
        <el-select v-model="activeData.rangeSeparator" size="mini">
          <el-option label="到" value="到" />
          <el-option label="-" value="-" />
        </el-select>
      </div>
    </div>
    <div class="lc-field lc-inline-field">
      <div class="lc-field-head">显示快捷选项</div>
      <div class="lc-field-body">
        <el-switch v-model="activeData.shortcuts" />
      </div>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    formConf: {
      required: true,
      type: Object
    },
    drawingList: {
      required: true,
      type: Array
    },
    activeData: {
      required: true,
      type: Object
    },
    entity: {
      required: true,
      type: Object
    }
  }
}
</script>
