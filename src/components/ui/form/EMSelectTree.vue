<template>
  <ElSelectTree
    v-if="isLoaded"
    ref="select"
    v-model="entity[item.__vModel__]"
    :data="list"
    :props="treeProps"
    :node-key="treeProps.idField"
    :value-key="treeProps.idField"
    :show-checkbox="true"
    :highlight-current="true"
    :check-on-click-node="true"
    :check-strictly="true"
    :expand-on-click-node="false"
    :default-expand-all="item.treeProps.isExpandAll"

    :disabled="isDisabled"
    :readonly="item.readonly===true"
    :placeholder="item.placeholder"
    :clearable="item.clearable"
    :filterable="item.filterable"
    :multiple="item.__field__.multiple"
    :remote="item.filterLocal !== true"

    :popper-class="selectPopperClass"
    :popper-append-to-body="false"
    size="mini"
    class="user-select-tree"
    style="width: 100%"
    @change="onChange"
    @focus="onFocus($event)"
  />
</template>
<script>
import ElSelectTree from 'el-select-tree';
import EMField from '@/components/ui/form/js/EMField'

export default {
  name: 'EMSelectTree',
  components: {
    ElSelectTree
  },
  mixins: [EMField],
  props: {
    list: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      isLoaded: false,
      treeProps: null,
      clientWidth: 0,
      selectPopperClass: null
    }
  },
  computed: {
    isDisabled() {
      const name = this.item.__field__.column_name || ''
      return this.disabledInput === true || this.item.disabled === true || (this.formConf.isProjectHome === true && name.toLowerCase() === 'project')
    }
  },
  mounted() {
    this.onPageLoad()
  },
  methods: {
    onPageLoad() {
      const that = this
      const treeProps = that.item.treeProps
      const treeLabel = treeProps.treeFieldBind && treeProps.treeFieldBind.code ? that.getTreeLabel : treeProps.treeField
      that.treeProps = {
        idField: treeProps.idField || 'id',
        label: treeLabel || 'label',
        labelJsCode: treeProps.treeFieldBind && treeProps.treeFieldBind.code || "",
        children: treeProps.childrenField || 'children'
      }
      that.selectPopperClass = `spc_${that.item.__config__.componentId}`
      that.isLoaded = true
    },
    getTreeLabel(data, node) {
      const that = this
      const code = that.treeProps.labelJsCode
      const scope = {
        column: node,
        row: data
      }
      return that.runScriptForRow(code, scope)
    },
    onChange(value) {
      this.setFetchFieldData(value, true)
      const chgCode = this.item.events.refChangeCode
      if (chgCode) {
        try {
          const func = new Function(chgCode)
          func.apply(this)
        } catch (e) {
          console.error(chgCode, e)
        }
      }
      // 调用父类的change方法
      this.onChangeBase(value)
    },
    setFetchFieldData(value, isChange = false) {
      const vm = this
      if (vm.item.fetchFields && vm.item.fetchFields.length > 0) {
        if (!vm.item.__field__.multiple) {
          const data = vm.findTreeRecord(vm.list, value)
          vm.item.fetchFields.forEach(fetch => {
            const v = data && data[fetch.path_name] || null
            const prop = vm.item.__vModel__ + "." + fetch.path_name
            if (isChange) {
              vm.$set(vm.entity, prop, v)
            } else {
              vm.entity[prop] = v
            }
            // 加载linkage数据
            const itemConf = vm.findComponentByRefName(vm.drawingList, prop)
            if (itemConf) {
              const input = vm.getComponentById(itemConf.__config__.componentId)
              input.setFieldValue(v)
            }
          })
        }
      }
    },
    findTreeRecord(list, value) {
      const that = this
      let record = list.find(e => e.id === value)
      if (!record) {
        for (let i = 0; i < list.length; i++) {
          const r = list[i]
          if (r && Array.isArray(r[that.treeProps.children])) {
            record = that.findTreeRecord(r[that.treeProps.children], value)
            if (record) {
              return record
            }
          }
        }
      }
      return record
    },
    onFocus($event) {
      this.clientWidth = $event.target.clientWidth + 2 + 'px'
      $(`.${this.selectPopperClass}`).width(this.clientWidth)
    }
  }
}
</script>
