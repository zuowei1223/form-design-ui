<!-- 单选框 -->
<template>
  <div class="my-checkbox">
    <!--<el-checkbox label="all" style="width: 80px; float: left; margin-right: 15px;">全部</el-checkbox>-->
    <el-checkbox-group
      v-if="isLoaded"
      v-model="entity[item.__vModel__]"
      :disabled="isDisabledInput"
      :readonly="item.readonly===true"
      @change="onChange"
    >
      <el-checkbox
        v-for="(option, index) in list"
        :key="index"
        :label="_getOptionLabel(option)"
        :border="border"
      >
        {{ _getOptionText(option) }}
        <!-- <div class="tag" v-if="entity[item.__vModel__].includes(option.id)">
          <i class="el-icon-check" style="color: #fff;top: -16px;position: relative;left: -3px;"></i>
        </div> -->
      </el-checkbox>
    </el-checkbox-group>
  </div>
</template>
<script>
import EMField from "@/components/ui/form/js/EMField";

export default {
  name: "EMCheckboxGroup",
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
      isLoaded: false,
      list: []
    }
  },
  computed: {
    isDisabledInput() {
      return this.disabledInput || (this.item.disabled === true || this.item.enabled === false)
    },
    
  },
  mounted() {
    if (!Array.isArray(this.entity[this.item.__vModel__])) {
      this.entity[this.item.__vModel__] = []
    }
    this.getOptionData()
  },
  methods: {
    _getOptionLabel(option) {
      return option[this.item.__config__.valueField || this.valueField]
    },
    _getOptionText(option) {
      return option[this.item.__config__.labelField || this.labelField]
    },
    currentIndex(list, value) {
      list.find((element, index) => 
      {
        if(element.id === value) {
          return index
        }
      })
    },
    onChange(value) {
      // 调用父类的change方法
      this.onChangeBase(value)
    }
  }
}
</script>

<style lang="scss" scoped>
  .my-checkbox {
    .tag {
      position: absolute;
      right: 0;
      top: 0;
      width: 0;
      height: 0;
      border-color: #588BFF #588BFF transparent transparent;
      border-style: solid;
      border-width: 7px;
      color: #fff;
    }
  }
</style>
