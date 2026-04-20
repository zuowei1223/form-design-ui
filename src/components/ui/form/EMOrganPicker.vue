<template>
  <el-popover
    ref="popover"
    v-bind="$attrs"
    placement="bottom-start"
    :width="popoverWidth"
    :offset="0"
    :visible-arrow="true"
    trigger="click"
    popper-class="organ-select-popper"
    v-on="$listeners"
  >
    <!--<el-input v-model="search" prefix-icon="el-icon-search" style="margin-bottom: 5px;"></el-input>-->
    <el-tree
      ref="tree"
      :node-key="idProp"
      :show-checkbox="true"
      :check-strictly="true"
      :check-on-click-node="true"
      :default-expand-all="true"
      :expand-on-click-node="false"
      :default-checked-keys="currentNodeKey"
      :data="organList"
      :props="treeProps"
      :highlight-current="true"
      @node-click="onNodeClick"
    />
    <el-select
      ref="select"
      slot="reference"
      v-model="selectedData"
      :multiple="multiple"
      :popper-append-to-body="false"
      popper-class="hide-popper"
      style="width: 100%;"
      @clear="clearSelect"
    >
      <el-option v-for="item in options" :key="item[idProp]" :label="item[labelProp]" :value="item" />
    </el-select>
  </el-popover>
</template>
<script>
import OrganApi from "@/api/system/OrganApi";

export default {
  name: 'EMOrganPicker',
  props: {
    value: {
      type: [String, Object]
    },
    idProp: {
      type: String,
      default: 'id'
    },
    labelProp: {
      type: String,
      default: 'name'
    },
    popoverWidth: {
      type: [Number, String],
      default: 350
    },
    multiple: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      search: "",
      organList: [],
      selectedData: null,
      popoverVisible: false,
      treeProps: {
        children: 'children',
        label: this.labelProp
      },
      currentNodeKey: [],
      options: []
    };
  },
  watch: {
    "value": {
      handler(value) {
        if (this.multiple === true) {
          this.options = value || [];
        } else {
          this.options = value ? [value] : [];
          this.currentNodeKey = value ? [value.id] : [];
        }
        this.selectedData = value;
      }
    }
  },
  mounted() {
    this.selectedData = this.value || null;
    this.loadOrganList();
  },
  methods: {
    loadOrganList() {
      OrganApi.getTree().then(res => {
        this.organList = res.data.children || [];
      });
    },
    onNodeClick(data, node) {
      this.currentNode = data;
      if (this.multiple === true) {
        // todo:
      } else {
        this.$refs.tree.setCheckedKeys([data.id]);
        this.$emit('update:value', data);
        this.$refs.popover.doClose();
      }
    },
    clearSelect() {
      if (this.multiple === true) {
      } else {
        this.$emit('update:value', null);
      }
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
    padding: 0;
  }
</style>
