<template>
  <el-select
    ref="select"
    v-model="textStr"
    :placeholder="placeholder"
    :filterable="true"
    :remote="true"
    :remote-method="remoteMethod"
    :clearable="clearable"
    :popper-append-to-body="false"
    size="mini"
    class="user-select-tree"
    style="width: 100%"
    @clear="clearSelect"
    @visible-change="visibleChange"
  >
    <el-option v-model="value" style="height: 100%; max-height: 200px; overflow-y: auto; padding: 0; background-color: #ffffff;">
      <el-tree
        ref="selectTree"
        :data="treeList"
        :props="treeProps"
        :current-node-key="currentKey"
        :node-key="valueProp"
        :filter-node-method="filterNode"
        :check-strictly="true"
        :check-on-click-node="true"
        :show-checkbox="true"
        :expand-on-click-node="false"
        highlight-current
        default-expand-all
        @node-click="handleTreeClick"
      >
        <span
          slot-scope="{ data }"
          :title="data[treeProps.label]"
          class="ellipsis"
        >
          {{ data[treeProps.label] }}
        </span>
      </el-tree>
    </el-option>
  </el-select>
</template>

<script>
import OrganApi from "@/api/system/OrganApi";

export default {
  name: 'EMOrganTree',
  props: {
    value: {
      type: String
    },
    defaultSelect: {
      // 默认选择
      type: Boolean,
      default: true
    },
    clearable: {
      type: Boolean,
      default: true
    },
    placeholder: {
      type: String,
      default: '请选择'
    },
    valueProp: {
      type: String,
      default: 'id'
    },
    labelProp: {
      type: String,
      default: 'name'
    },
    multiple: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      selectData: '',
      textStr: '',
      filterText: '',
      currentKey: '',
      treeProps: {
        children: 'children',
        label: this.labelProp || 'name'
      }, // 树形配置
      treeList: []
    }
  },
  watch: {
    filterText(val) {
      this.$refs.selectTree.filter(val)
    }
  },
  mounted() {
    this.treeList = []
    OrganApi.getTree().then(res => {
      this.treeList = res.data.children || []
      this.$nextTick(() => {
        if (this.value) {
          this.selectData = this.value
        } else {
          if (this.defaultSelect) {
            this.selectData = this.treeList[0][this.valueProp]
          }
        }
        this.setEdit(this.selectData)
      })
    })
  },
  methods: {
    setEdit(value) {
      const node = this.$refs.selectTree.getNode(value)
      if (value && node) {
        this.textStr = node.data[this.labelProp]
        this.$nextTick(() => {
          this.currentKey = this.selectData
          this.$refs.selectTree.setCurrentKey(this.currentKey)
          this.$refs.selectTree.setCheckedKeys([this.currentKey])
        })
      }
    },
    visibleChange() {
      this.filterText = ''
    },
    filterNode(value, data) {
      if (!value) return true
      return data[this.treeProps.label].indexOf(value) !== -1
    },
    remoteMethod(query) {
      setTimeout(() => {
        this.filterText = query
      }, 100)
    },
    // 设备类型点击赋值
    handleTreeClick(data, checked) {
      this.filterText = ''
      if (checked) {
        // //判断是否是父子
        this.selectData = data[this.valueProp]
        this.textStr = data[this.labelProp]
        this.$forceUpdate()
        this.currentKey = this.selectData
        this.$emit('update:value', this.selectData)
        this.$refs.selectTree.setCheckedKeys([this.selectData])
        this.$refs.select.blur()
      }
    },
    clearSelect() {
      this.selectData = null
      this.textStr = ''
      this.$refs.selectTree.setCurrentKey()
      this.$emit('update:value', this.selectData)
    }
  }
}
</script>
