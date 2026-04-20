<template>
  <el-select
    :key="key"
    v-model="myModel"
    v-bind="$attrs"
    :default-first-option="defaultFirstOption"
    :multiple="multiple"
    :filterable="filterable"
    :clearable="clearable"
    style="width: 100%;"
    v-on="$listeners"
    @change="onChange()"
  >
    <el-option v-for="item in dictList" :key="item.id" :value="item[valueKey]" :label="item[labelKey]" />
  </el-select>
</template>
<script>
import { nanoid } from "@/utils"
import DictApi from "@/api/system/DictApi"

export default {
  name: 'EMDictPicker',
  model: {
    prop: 'value',
    event: 'change'
  },
  props: {
    dictKey: {
      required: true,
      type: String
    },
    labelKey: {
      type: String,
      default: 'label'
    },
    valueKey: {
      type: String,
      default: 'id'
    },
    filterable: {
      type: Boolean,
      default: true
    },
    clearable: {
      type: Boolean,
      default: true
    },
    multiple: {
      type: Boolean,
      default: false
    },
    defaultFirstOption: {
      type: Boolean,
      default: false
    },
    value: {
      type: Object | Array
    }
  },
  data() {
    return {
      myModel: null,
      key: nanoid(),
      dictList: []
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const that = this
      that.myModel = null
      DictApi.listByKey(this.dictKey).then(res => {
        that.dictList = res.data.rows || []
      })
      if (that.multiple) {
        that.myModel = []
        if (Array.isArray(that.value)) {
          that.myModel = that.value.map(item => item.id)
        }
      } else {
        that.myModel = that.value
      }
      if (that.myModel !== that.value) {
        that.onChange(that.myModel)
      }
    },
    onChange(value) {
      const item = this.dictList.find(item => item[this.valueKey] === value)
      this.$emit('change', item)
    }
  }
}
</script>
