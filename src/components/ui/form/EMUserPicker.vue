<template>
  <el-select
    v-model="selectedData"
    :multiple="multiple"
    clearable
    filterable
    :popper-append-to-body="false"
    style="width: 100%;"
    v-bind="$attrs"
    v-on="$listeners"
    @change="onChange"
  >
    <el-option v-for="item in userList" :key="item[idProp]" :label="item[labelProp]" :value="item[idProp]" />
  </el-select>
</template>
<script>
import UserApi from "@/api/system/UserApi";

export default {
  name: 'EMUserPicker',
  model: {
    prop: 'value',
    event: 'change'
  },
  props: {
    value: {
      type: [String, Array]
    },
    idProp: {
      type: String,
      default: 'id'
    },
    labelProp: {
      type: String,
      default: 'realname'
    },
    multiple: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      selectedData: null,
      userList: []
    };
  },
  computed: {
    isDisabledInput() {
      return this.disabledInput
    }
  },
  mounted() {
    this.selectedData = this.value || (this.multiple === true ? null : [])
    this.loadUserList()
  },
  methods: {
    loadUserList() {
      UserApi.queryList().then(res => {
        this.userList = res.data.rows || [];
      })
    },
    onChange() {
      this.$emit('change', this.selectedData)
    }
  }
}
</script>
<style lang="scss">
  .hide-popper {
    display: none;
  }

  .el-popper.organ-select-popper[x-placement^=bottom] {
    margin-top: 10px;
  }
</style>
