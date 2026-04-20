<!-- 下拉选择框 -->
<template>
  <div
    class="em-object-form-select"
    v-bind="$attrs"
    v-on="$listeners"
  >
    <EMSelectTree
      v-if="item.isTree && item.treeProps"
      :ref="elSelectName"
      :key="item.__config__.componentId"
      :item="item"
      :config="item.__config__"
      :form-conf="formConf"
      :entity="entity"
      :drawing-list="drawingList"
      :list="list"
      @change="onChange"
    />
    <template v-else>
      <!-- todo： label 回显存在拼接 el-select-v2 不支持 -->
      <el-select-v2
        v-if="list && list.length > 500"
        :ref="elSelectName"
        :key="item.__config__.componentId"
        v-model="entity[item.__vModel__]"
        :disabled="isDisabledInput"
        :readonly="item.readonly===true"
        :placeholder="item.placeholder"
        :clearable="item.clearable"
        :filterable="item.filterable"
        :remote="item.filterLocal !== true"
        :multiple="item.__field__.multiple"
        :popper-class="selectPopperClass"
        no-match-text=""
        style="width: 100%"
        :options="list"
        :value-key="dataKey"
        :label-key="getOptionLabel()"
        @change="onChange"
        @focus="onFocus($event)"
      >
        <template #default="{ item }">
          <span v-if="item.enabled !== false" :style="getOptionStyle(item)">{{ _getOptionLabel(item) }}</span>
        </template>
      </el-select-v2>
      <el-select
        v-else
        :ref="elSelectName"
        :key="item.__config__.componentId"
        v-model="entity[item.__vModel__]"
        :disabled="isDisabledInput"
        :readonly="item.readonly===true"
        :placeholder="item.placeholder"
        :clearable="item.clearable"
        :filterable="item.filterable"
        :remote="item.filterLocal !== true"
        :multiple="item.__field__.multiple"
        :popper-class="selectPopperClass"
        no-match-text=""
        style="width: 100%"
        @change="onChange"
        @focus="onFocus($event)"
      >
        <template v-for="(option) in list">
          <el-option
            v-if="option.enabled !== false"
            :key="option[dataKey]"
            :label="_getOptionLabel(option)"
            :value="option[dataKey]"
            :style="getOptionStyle(option)"
          />
        </template>
      </el-select>
    </template>

    <el-button
      v-if="showChooseButton"
      :disabled="isDisabledInput"
      size="mini"
      type="default"
      icon="el-icon-more"
      class="choose-button"
      style="height: 28px"
      @click="handleChooseDialog"
    />
    <el-button
      v-if="showCreateButton"
      :disabled="isDisabledInput"
      size="mini"
      type="default"
      icon="el-icon-plus"
      class="choose-button"
      style="height: 28px"
      @click="handleCreateDialog"
    />
    <template v-if="isLoaded">
      <EMCustomerChoose
        v-if="showChooseDialog && chooseDialogId === 'customer'"
        :visible.sync="showChooseDialog"
        :query-page="page"
        :value="entity[item.__vModel__]"
        :required="required"
        :multiple="item.__field__.multiple"
        :item="item"
        :config="config"
        :form-conf="formConf"
        :entity="entity"
        :is-search-form="isSearchForm"
        @choose="onChooseDialog"
      />
      <EMSupplierChoose
        v-if="showChooseDialog && chooseDialogId === 'supplier'"
        :visible.sync="showChooseDialog"
        :query-page="page"
        :value="entity[item.__vModel__]"
        :required="required"
        :multiple="item.__field__.multiple"
        :item="item"
        :config="config"
        :form-conf="formConf"
        :entity="entity"
        :is-search-form="isSearchForm"
        @choose="onChooseDialog"
      />
      <EMProjectChoose
        v-if="showChooseDialog && chooseDialogId === 'project'"
        :visible.sync="showChooseDialog"
        :value="entity[item.__vModel__]"
        :required="required"
        :multiple="item.__field__.multiple"
        :query-page="page"
        :item="item"
        :config="config"
        :form-conf="formConf"
        :entity="entity"
        :is-search-form="isSearchForm"
        @choose="onChooseDialog"
      />
      <EMDictChoose
        v-if="showChooseDialog && chooseDialogId === 'dictionarylist'"
        :visible.sync="showChooseDialog"
        :value="entity[item.__vModel__]"
        :required="required"
        :multiple="item.__field__.multiple"
        :query-page="page"
        :item="item"
        :config="config"
        :form-conf="formConf"
        :entity="entity"
        :is-search-form="isSearchForm"
        @choose="onChooseDialog"
      />
      <ObjectEditModal v-if="showCreateDialog" :visible.sync="showCreateDialog" :is-add="true" :target-form-code="createFormCode" @change="onLoad" />
    </template>
  </div>
</template>
<script>
import DictApi from "@/api/system/DictApi"
import FormFieldApi from "@/api/metadata/FormFieldApi";
import EMField from "@/components/ui/form/js/EMField"
import EMSelectTree from "./EMSelectTree"
import ObjectEditModal from "@/views/xpm/object/ObjectEditModal";
import PermissionApi from "@/api/system/PermissionApi";

const defaultOptions = [
  {
    value: true,
    label: '是',
    isDefault: true
  },
  {
    value: false,
    label: '否',
    isDefault: false
  }
];

export default {
  name: "EMSelect",
  components: {
    ObjectEditModal,
    EMSelectTree
  },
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
    required: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      elSelectName: '',
      selectPopperClass: null,
      clientWidth: 0,
      list: [],
      isLoaded: false,
      showChooseButton: false,
      showChooseDialog: false,
      chooseDialogId: null,

      showCreateButton: false,
      showCreateDialog: false,
      createFormCode: null,

      labelFieldCode: null
    }
  },
  computed: {
    dataKey() {
      return this.item.__config__.valueField || this.valueField
    },
    labelKey() {
      return this.item.__config__.labelField || this.labelField
    },
    isDisabledInput() {
      return this.disabledInput || this.item.disableOptions === true || (this.item.disabled === true || this.item.enabled === false) || (this.formConf.isProjectHome === true && this.item.__field__ && this.item.__field__.type === 'PROJECT')
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const vm = this
      vm.showChooseButton = false
      vm.showCreateButton = false
      vm.labelFieldCode = vm.item.__config__.labelFieldBind ? vm.item.__config__.labelFieldBind.code : null
      vm.elSelectName = vm.item.__config__.componentId + 'input'
      vm.selectPopperClass = `spc_${vm.item.__config__.componentId}`
      if (vm.item.__field__.isDict) {
        vm.item.__field__.associatedFormCode = vm.item.__field__.associatedForm && vm.item.__field__.associatedForm.code || null
        vm.item.__field__.associatedFormId = vm.item.__field__.associatedForm && vm.item.__field__.associatedForm.id || null
      }
      if (vm.item.__field__.associatedFormId) {
        // 查找关联表单的数据
        vm.showChooseButton = vm.item.showDialog && vm.item.chooseDialogId && true
        vm.chooseDialogId = (vm.item.chooseDialogId || "").toLowerCase()
        vm.showCreateButton = false
        if (vm.item.hasCreateBtn && vm.item.__field__.associatedFormCode) {
          // 如果显示新增按钮，需要判定是否有该按钮的权限
          PermissionApi.hasPermissionButton(vm.item.__field__.associatedFormCode, 'btn_add_default').then(res => {
            if (res.data.success === true) {
              vm.showCreateButton = res.data.model && true
            } else {
              console.log(res.data.errorCode + ": " + res.data.errorMessage)
            }
          })
        }
        vm.createFormCode = vm.item.__field__.associatedFormCode
        const type = (vm.item.__field__.type || "ASSOCIATION").toUpperCase()
        switch (type) {
          case "USER":
          case "ORGAN":
          case "ROLE":
          case "PROJECT":
          case "CUSTOMER":
          case "CONTRACT":
          case "ACCOUNT":
          case "ASSOCIATION":
          default:
            // 其他相关表单
            if (vm.item.__field__) {
              const field = vm.item.__field__
              const assFormCode = (field.associatedFormCode || "").toLowerCase()
              switch (assFormCode) {
                case 'project':
                case 'customer':
                case 'supplier':
                  // 项目、客户、供应商选择对话框
                  if (!vm.item.chooseDialogId) {
                    vm.showChooseButton = true
                    vm.item.showDialog = true
                    vm.chooseDialogId = vm.item.chooseDialogId = assFormCode
                  }
                  break
              }
              if (vm.item.__field__.isDict) {
                vm.chooseDialogId = vm.item.chooseDialogId = assFormCode
              }
              if (vm.isDisabledInput && vm.showChooseButton) {
                vm.page.disabledInput = true
                const selected = vm.entity[vm.item.__vModel__]
                if (vm.multiple) {
                  vm.page.selected = Array.isArray(selected) ? selected : []
                } else {
                  vm.page.selected = selected ? [selected] : []
                }
              }
              Object.assign(vm.page, {
                formCode: field.associatedFormCode,
                targetId: field.id,
                targetFormCode: vm.formConf.formCode
              })
              if (Array.isArray(field.sorts)) {
                field.sorts.forEach(o => {
                  vm.page.searchInfo.orders.push({
                    prop: o.prop,
                    order: o.order
                  })
                })
              }
              // fetch fields
              if (Array.isArray(vm.item.fetchFields) && vm.item.fetchFields.length > 0) {
                vm.item.fetchFields.forEach(fetch => {
                  if (fetch.path_name && fetch.path_name.indexOf('.') > 0) {
                    vm.page.fetchFields.push(fetch.path_name)
                  }
                })
              }
              if (vm.item.isTree) {
                vm.page.isTree = true
                vm.page.tree = vm.item.treeProps
              }
              // 查询条件
              const params = vm.buildDefaultFilters(vm.item.queryParams)
              vm.page.searchInfo.orFilters.push(...params.orFilters)
              vm.page.searchInfo.filters.push(...params.andFilter)
              vm.page.fetchFields.push(...params.fetchFields)
              if (params.withUserScope !== undefined && params.userScopes !== undefined) {
                vm.page.searchInfo.withUserScope = params.withUserScope
                vm.page.searchInfo.userScopes = params.userScopes
              }
              if (vm.item.__field__.isDict === true) {
                vm.chooseDialogId = 'dictionarylist'
                DictApi.listByKey(vm.item.__field__.dictKey).then(res => {
                  vm.list = res.data.rows || []
                  vm.isLoaded = true
                })
              } else {
                const ds = vm.item.__config__.dataSource
                if (ds.isCustom === true && ds.list && ds.list.code) {
                  vm.showChooseButton = false
                  vm.executeScript(ds.list.code)
                } else {
                  vm.loadData()
                }
              }
            }
            break
        }
      } else {
        vm.showChooseButton = false
        if (vm.item.__field__.isDict === true) {
          vm.chooseDialogId = 'dictionarylist'
          DictApi.listByKey(vm.item.__field__.dictKey).then(res => {
            vm.list = res.data.rows || []
            vm.isLoaded = true
          })
        } else {
          // get remote field
          const fieldId = vm.item.__field__ && vm.item.__field__.id
          if (fieldId) {
            FormFieldApi.getById(fieldId).then(res => {
              if (res.data.success) {
                const field = res.data.model
                const options = field && field.options
                vm.item.__field__ = field
                if (options) {
                  try {
                    vm.list = JSON.parse(options)
                    vm.isLoaded = true
                  } catch (e) {
                    // Empty
                  }
                } else {
                  if (field.type === 'BOOLEAN') {
                    vm.list = defaultOptions
                  }
                }
              }
            })
          } else {
            vm.list = vm.item.__slot__.options || []
            vm.isLoaded = true
          }
        }
      }
    },
    setFieldValue(value) {
      const vm = this
      const timeout = vm.isLoaded ? 10 : 2000
      setTimeout(() => {
        vm.onChange(value)
      }, timeout)
    },
    onChange(value) {
      const vm = this
      let selected = null
      if (vm.item.__field__.multiple) {
        selected = []
        if (Array.isArray(value)) {
          value.forEach(v => {
            const rec = vm.list.find(e => e.id === v)
            if (rec) {
              selected.push(rec)
            }
          })
        }
      } else {
        vm.setFetchFieldData(value, true)
        selected = vm.list.find(e => e.id === value)
      }
      const chgCode = vm.item.events.refChangeCode
      if (chgCode) {
        try {
          const func = new Function(chgCode)
          func.call(vm, value, { data: selected })
        } catch (e) {
          console.error(chgCode, { data: selected })
        }
      }
      // 调用父类的change方法
      vm.onChangeBase(value, selected)
    },
    getOptionStyle(option) {
      if (option.color !== undefined && option.isBackground !== undefined) {
        return {
          'color': option.isBackground ? '#999' : option.color,
          'backgroundColor': option.isBackground ? option.color : ''
        }
      }
    },
    getOptionLabel() {
      const that = this
      if (that.labelFieldCode) {
        return that.labelFieldCode
      } else {
        // 取第一个为select label
        const labelKeys = that.item.__config__.labelFieldList
        if (Array.isArray(labelKeys) && labelKeys.length > 0) {
          return labelKeys[0]
        } else {
          return that.labelKey
        }
      }
    },
    _getOptionLabel(option) {
      const that = this
      if (that.labelFieldCode) {
        const code = that.labelFieldCode
        const scope = {
          column: option,
          row: option
        }
        return that.runScriptForRow(code, scope)
      } else {
        const labelKeys = that.item.__config__.labelFieldList
        if (Array.isArray(labelKeys) && labelKeys.length > 0) {
          const displayValues = []
          labelKeys.forEach(labelKey => {
            const label = option[labelKey]
            if (label !== null && label !== '' && label !== undefined) {
              displayValues.push(label)
            }
          })
          return displayValues.join(" - ")
        } else {
          return option[that.labelKey]
        }
      }
    },
    handleChooseDialog() {
      const that = this
      if (that.chooseDialogId) {
        switch (that.chooseDialogId) {
          case "organ":
          case "role":
          case "user":
            break
          case "dictionarylist":
            that.showChooseDialog = true
            break
          case "project":
          case "customer":
          case "supplier":
            that.showChooseDialog = true
            break
          default:
            that.openDialog(that.chooseDialogId, (data, dialog) => {
              that.onChange(data[0].id);
              that.entity[that.item.__vModel__] = data[0].id;
              dialog.onClose();
            });
        }
      }
    },
    onChooseDialog(records) {
      const that = this
      // that.list = [...records]
      if (that.item.__field__.multiple) {
        const value = []
        records.forEach(rec => {
          value.push(rec[that.valueField])
        })
        that.$set(that.entity, that.item.__vModel__, value)
        that.onChange(value)
      } else {
        const value = records && records.length > 0 ? records[0][that.valueField] : null
        that.$set(that.entity, that.item.__vModel__, value)
        that.onChange(value)
      }
    },
    handleCreateDialog() {
      this.showCreateDialog = true
    },
    onFocus($event) {
      this.clientWidth = $event.target.clientWidth + 2 + 'px'
      window.jQuery(`.${this.selectPopperClass}`).width(this.clientWidth)
    }
  }
}
</script>

<style lang="scss" scoped>
  .em-object-form-select {
    width: 100%;
    display: flex;

    ::v-deep {
      .el-button + .el-button {
        margin-left: 0;
      }
    }
  }
</style>
