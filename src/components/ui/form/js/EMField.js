import { isFunction } from "@/utils";
import DictApi from "@/api/system/DictApi";
import Format from "@/utils/Format";
import EMScript from "@/components/ui/comp/js/EMScript";
import FormFieldApi from "@/api/metadata/FormFieldApi";
import { buildClientTree } from "@/fx/data/Tree";
import { ObjectApi as ObjectApiClass } from "@/api/object/ObjectApi"

const ObjectApi = new ObjectApiClass();

export default {
  mixins: [EMScript],
  data() {
    return {
      isFormField: true,
      disabledInput: false,
      page: {
        formCode: '',
        targetId: '',
        targetFormCode: '',
        // Fetch fields
        fetchFields: [],
        // 查询条件
        searchInfo: {
          // 排序
          orders: [],
          defaultOrders: [],
          // 过滤条件
          filters: [],
          orFilters: [],
          havingFilters: []
        }
      }
    }
  },
  props: {
    item: {
      type: Object,
      required: true
    },
    config: {
      type: Object,
      required: true
    },
    formConf: {
      type: Object,
      required: true
    },
    drawingList: {
      type: Array,
      default: () => []
    },
    entity: {
      type: Object,
      required: true
    },
    isSearchForm: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    span() {
      return this.config.flex === true ? this.formConf.span : this.config.span;
    },
    maxLength() {
      if (this.item.__validator__ && this.item.__validator__.maxLength && this.item.__validator__.maxLength.enabled === true) {
        return this.item.__validator__.maxLength.value;
      }
      return Math.floor((this.item.__field__.length || 0) / 2);
    },
    minLength() {
      if (this.item.__validator__ && this.item.__validator__.minLength && this.item.__validator__.minLength.enabled === true) {
        return this.item.__validator__.minLength.value;
      }
      return 0;
    }
  },
  methods: {
    getValue() {
      return this.entity[this.item.__vModel__]
    },
    setValue(value) {
      const vm = this
      vm.$set(vm.entity, vm.item.__vModel__, value)
      if (vm.onChange && isFunction(vm.onChange)) {
        vm.onChange(value)
      }
    },
    setFieldValue(value) {
      this.setValue(value)
    },
    triggerChangeEvent() {
      const value = this.entity[this.item.__vModel__]
      if (this.onChange && isFunction(this.onChange)) {
        this.onChange(value)
      }
    },
    /**
     * 允许、禁止输入
     * @param enabled
     */
    setEnableInput(enabled) {
      this.disabledInput = !enabled
    },
    /**
     * 允许、禁止输入
     * @param disabled
     */
    setDisableInput(disabled) {
      this.disabledInput = disabled
    },
    getOptionData() {
      const that = this
      if (that.item.__field__) {
        const type = that.item.__field__.type || ""
        switch (type) {
          case "USER":
          case "ORGAN":
          case "ROLE":
          case "PROJECT":
          case "ASSOCIATION":
            if (this.isDict) {
              that.getOptions()
            } else {
              if (that.item.__field__.associatedFormId) {
                that.getRemoteOptions(that.item.__field__.associatedFormId)
              } else {
                that.getOptions()
              }
            }
            break
          default:
            that.getOptions()
            break
        }
      } else {
        that.getOptions()
      }
    },
    getOptions() {
      const that = this
      const field = that.item.__field__
      if (field) {
        if (field.isDict) {
          // 查询字典
          DictApi.listByKey(field.dictKey).then(res => {
            that.list = res.data.rows || []
          })
        } else {
          FormFieldApi.getById(field.id).then(res => {
            if (res.data.success) {
              if (field.options) {
                try {
                  that.list = JSON.parse(field.options)
                } catch (e) {
                  that.list = that.item.__slot__.options || []
                }
              }
            } else {
              that.list = []
            }
          })
        }
      }
      that.isLoaded = true
    },
    getDisplayValue(item) {
      const field = item.__field__
      const type = field && field.type || ''
      const propertyName = field ? field.__path_name__ : item.__vModel__
      let value = this.entity[propertyName]
      let rawValue = value
      let displayField = ''
      switch (type) {
        case "ID":
        case "TEXT":
        case "TEXTAREA":
        case "CODE":
          rawValue = value || ''
          break
        case "INTEGER":
          rawValue = Format.number(value, 0)
          break
        case "DECIMAL":
          rawValue = Format.number(value, (typeof field.decimals === 'undefined' || field.decimals === null) ? 2 : field.decimals)
          break
        case "NUMBER":
        case "PRICE":
        case "CURRENCY":
          rawValue = value ? Format.number(value, Format.getGlobalAccuracy(field.type + '_ACCURACY') || ((typeof field.decimals === 'undefined' || field.decimals === null) ? 2 : field.decimals)) : '0'
          break
        case "CURRENCYW":
          // 格式化？
          rawValue = value ? Format.number(value, field.decimals) : '0'
          break
        case "PERCENTAGE":
          // 格式化？
          rawValue = value || ''
          break
        case "DATETIME":
          rawValue = value ? Format.date(value, item.format) : ''
          break
        case "RADIO":
        case "CHECKBOX":
        case "SELECT":
        case "ENUMS":
          if (field.isDict) {
            rawValue = this.entity[field.column_name + ".label"] || "--"
          } else {
            try {
              const options = JSON.parse(field.options)
              if (field.multiple) {
                value = Array.isArray(value) ? value : value.split(',')
                const displayValues = []
                value.forEach(v => {
                  const item = options.find(e => e.value === v)
                  if (item && item.label) {
                    displayValues.push(item.label)
                  }
                })
                rawValue = displayValues.join("、")
              } else {
                const item = options.find(e => e.value === value)
                rawValue = item && item.label || rawValue
              }
            } catch (e) {
              // Empty
            }
          }
          break
        case "BOOLEAN":
          value = (value === true || value === 'true' || value === 1) && true
          rawValue = value === true ? "是" : "否"
          try {
            const options = JSON.parse(field.options)
            const item = options.find(e => e.value === value)
            rawValue = item && item.label || rawValue
          } catch (e) {
            // Empty
          }
          break
        case "PICTURE":
          // 图片
          break
        case "FILE":
          // 附件
          break
        case "WORKFLOW":
          // 流程状态？
          break
        case "DICT":
        case "USER":
        case "ROLE":
        case "ORGAN":
        case "CUSTOMER":
        case "COMPANY":
        case "PROJECT":
        case "CONTRACT":
        case "ACCOUNT":
        case "AUDITOR":
        case "POSITION":
        case "CONTRACTSUB":
        case "ASSOCIATION":
          displayField = item.__vModel__ + "." + item.__config__.labelField
          rawValue = this.entity[displayField] || ''
          break
        case "DETAIL":
        default:
          break
      }
      rawValue = rawValue || value
      return Array.isArray(rawValue) ? rawValue.join("、") : rawValue
    },
    getRemoteOptions() {
      const vm = this
      const field = vm.item.__field__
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
      const ds = vm.item.__config__.dataSource
      if (ds.isCustom === true && ds.list && ds.list.code) {
        vm.executeScript(ds.list.code)
      } else {
        vm.loadData()
      }
    },
    loadData() {
      // 查询
      const vm = this
      ObjectApi.queryForSelection(vm.page).then(res => {
        if (res.data.success === true) {
          const treeProps = vm.item.treeProps
          if (vm.item.isTree && !treeProps.isServerTree) {
            vm.list = buildClientTree(treeProps, res.data.rows || [])
          } else {
            vm.list = res.data.rows || []
          }
          vm.setFetchFieldData(vm.getValue())
          vm.isLoaded = true
        } else {
          vm.$error(res.data.errorCode, res.data.errorMessage, vm.item.__config__.label)
          vm.isLoaded = true
        }
      }, () => {
        vm.isLoaded = true
      })
    },
    loadDataSource(dsName) {
      if (!dsName) {
        this.$message.error('请指定数据源')
        return
      }
      const ds = this.formConf.datapools.find(e => e.id === dsName || e.name === dsName)
      if (ds.remoteFunc) {
        const { id, name } = ds.remoteFunc
        this.page.querySource = {
          type: 'remote',
          enabled: true,
          id,
          name
        }
        this.loadData()
      } else {
        this.$message.error(`数据源=${dsName}，不存在`)
      }
    },
    setFetchFieldData(value, isChange = false) {
      const vm = this
      if (vm.item.fetchFields && vm.item.fetchFields.length > 0) {
        const field = vm.item.__field__
        const config = vm.item.__config__
        if (field.multiple) {
          // todo: 多选
          vm.$message.error(`Fetch field不支持多选对象，字段=${config.label}`)
        } else {
          const data = vm.list.find(e => e.id === value)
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
              // 通过找到Component， 设置Value
              input.setFieldValue(v)
            }
          })
        }
      }
    },
    // event
    onChangeBase(value, params) {
      const changes = this.item.events && this.item.events.onChange && this.item.events.onChange.items || []
      if (changes.length > 0) {
        changes.forEach(chg => {
          if (chg.code) {
            try {
              const func = new Function(chg.code)
              func.call(this, value, params)
            } catch (e) {
              console.error(chg.code, e)
            }
          }
        })
      }
      if (this.isSearchForm) {
        this.$emit('change', value)
      }
    },

    isLinkTargetForm(item) {
      const { formCode, __path_name__, type, name } = item.__field__
      return formCode &&
      (type === 'CODE' || name === 'name' || name === 'code') &&
      this.formConf.formCode !== formCode &&
      __path_name__.indexOf(".") > 0 &&
      __path_name__.lastIndexOf(".") === __path_name__.indexOf(".")
    },
    isNormalText(item) {
      return this.item.__field__.type === 'CLOB' || this.item.__field__.type === 'TEXT' || this.item.__field__.type === 'TEXTAREA'
    },
    isRichText(item) {
      return item.__field__.type === 'CLOB';
    },
    isImage(currentItem) {
      return currentItem.__config__.tag === 'el-upload' && currentItem.type === 'upload-image'
    },
    isFile(currentItem) {
      return currentItem.__config__.tag === 'el-upload' && currentItem.type !== 'upload-image'
    },
    isLink(item) {
      return item.__config__.isLink;
    },
    handleLinkClick(item) {
      if (item.events && item.events.onClick && item.events.onClick.items[0]) {
        this.runScriptForRow(item.events.onClick.items[0].code, this.scope)
      }
    }
  }
}
