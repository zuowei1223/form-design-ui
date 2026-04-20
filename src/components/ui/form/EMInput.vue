<!-- 输入框 -->
<template>
  <div class="search-input">
    <el-input
      v-model="entity[item.__vModel__]"
      :disabled="isDisabledInput"
      :readonly="item.readonly===true"
      :placeholder="getPlaceholder(item)"
      :clearable="item.clearable"
      :maxlength="maxLength"
      :minlength="minLength"
      show-word-limit
      :prefix-icon="item['prefix-icon']"
      :suffix-icon="item['suffix-icon']"
      :rows="item.__config__.rows || 2"
      :type="item.type"
      @change="onChange"
    >
      <template v-if="item.__slot__.prepend" slot="prepend">{{ item.__slot__.prepend }}</template>
      <template v-if="item.__slot__.append" slot="append">{{ item.__slot__.append }}</template>
    </el-input>
  </div>
</template>
<script>
import EMField from "@/components/ui/form/js/EMField";

export default {
  name: "EMInput",
  mixins: [EMField],
  props: {},
  computed: {
    isDisabledInput() {
      return this.disabledInput || this.item.disabled === true
    }
  },
  mounted() {
  },
  methods: {
    getPlaceholder(item) {
      if ((item.readonly === true || item.disabled === true) &&
        item.__field__ && (item.__field__.type === 'CODE' || item.__field__.type === 'WBSCODE')) {
        return item.placeholder === '请输入' ? '自动生成' : item.placeholder
      }
      return item.placeholder
    },
    onChange(value) {
      if (this.item.type === 'number') {
        const decimals = this.item.__field__.decimals !== undefined ? this.item.__field__.decimals : 0
        if (decimals === 0) {
          this.$set(this.entity, this.item.__vModel__, Math.roundNumber(value))
        } else {
          this.$set(this.entity, this.item.__vModel__, Math.roundNumber(value, this.item.__field__.decimals))
        }
      }
      // 调用父类的change方法
      this.$nextTick(() => {
        this.onChangeBase(value)
      })
    }
  }
}
</script>
<style lang="scss">
.search-input {
  ::v-deep .el-form-item {
    .el-form-item__content {
      line-height: 36px !important;
    }
  }
}
</style>
