<template>
  <el-date-picker
    v-model="value"
    :type="type"
    :range-separator="rangeSeparator"
    :start-placeholder="startPlaceholder"
    :end-placeholder="endPlaceholder"
    :format="format"
    :value-format="valueFormat"
    :clearable="clearable"
    :disabled="disabled"
    :placeholder="placeholder"
    @change="handleChange"
  />
</template>

<script>
export default {
  name: 'EMDatePicker',
  props: {
    value: {
      type: [String, Date, Array],
      default: ''
    },
    type: {
      type: String,
      default: 'date'
    },
    rangeSeparator: {
      type: String,
      default: '至'
    },
    startPlaceholder: {
      type: String,
      default: '开始日期'
    },
    endPlaceholder: {
      type: String,
      default: '结束日期'
    },
    format: {
      type: String,
      default: 'yyyy-MM-dd'
    },
    valueFormat: {
      type: String,
      default: 'yyyy-MM-dd'
    },
    clearable: {
      type: Boolean,
      default: true
    },
    disabled: {
      type: Boolean,
      default: false
    },
    placeholder: {
      type: String,
      default: '选择日期'
    }
  },
  methods: {
    handleChange(val) {
      this.$emit('input', val);
      this.$emit('change', val);
    }
  }
}
</script>
