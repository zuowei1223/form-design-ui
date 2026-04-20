<!-- 单选框 -->
<template>
  <div class="my-radio-box">
    <el-radio-group
      v-model="entity[item.__vModel__]"
      :disabled="isDisabledInput"
      :readonly="item.readonly===true"
      :class="{'radio-group-vertical' : item.itemDirection === 'ver'}"
      style="width: 100%;"
      @change="onChange"
    >
      <el-radio
        v-for="(option, index) in list"
        :key="index"
        :label="_getOptionLabel(option)"
        :border="border"
      >
        {{ _getOptionText(option) }}
      </el-radio>
    </el-radio-group>
  </div>
</template>
<script>
import EMField from "@/components/ui/form/js/EMField";

export default {
  name: "EMRadioGroup",
  mixins: [EMField],
  props: {
    valueField: {
      type: String,
      default: 'id'
    },
    labelField: {
      type: String,
      default: 'label'
    },
    border: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      list: []
    }
  },
  computed: {
    isDisabledInput() {
      return this.disabledInput || (this.item.disabled === true || this.item.enabled === false)
    }
  },
  mounted() {
    this.getOptionData()
  },
  methods: {
    _getOptionLabel(option) {
      return option[this.item.__config__.valueField || this.valueField]
    },
    _getOptionText(option) {
      return option[this.item.__config__.labelField || this.labelField]
    },
    onChange(value) {
      // 调用父类的change方法
      this.onChangeBase(value)
    }
  }
}
</script>
<style scoped lang="scss">
.radio-group-vertical {
  display: flex;
  flex-direction: column;
  ::v-deep .el-radio {
    min-height: 28px;
  }
}
.my-radio-box {
  ::v-deep .el-radio {
    margin-bottom: 0;
    .el-radio__label {
      padding-right: 10px !important;
    }
  }
  ::v-deep .el-form-item__content {
      line-height: 36px !important;
    }
}
</style>
