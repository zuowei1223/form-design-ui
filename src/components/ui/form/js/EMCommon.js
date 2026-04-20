import Format from "@/utils/Format";
import EMScript from "@/components/ui/comp/js/EMScript";

export default {
  mixins: [EMScript],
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
    }
  },
  computed: {
    span() {
      return this.config.flex === true ? this.formConf.span : this.config.span;
    },
    required() {
      return this.item.behavior === 'NORMAL' && this.item.__validator__ && this.item.__validator__.required.enabled === true;
    },
    maxLength() {
      if (this.item.__validator__ && this.item.__validator__.maxLength && this.item.__validator__.maxLength.enabled === true) {
        return this.item.__validator__.maxLength.value;
      }
      return undefined;
    },
    minLength() {
      if (this.item.__validator__ && this.item.__validator__.minLength && this.item.__validator__.minLength.enabled === true) {
        return this.item.__validator__.minLength.value;
      }
      return undefined;
    },
    minValue() {
      if (this.item.__validator__ && this.item.__validator__.min && this.item.__validator__.min.enabled === true) {
        return this.item.__validator__.min.value;
      }
      return undefined;
    },
    maxValue() {
      if (this.item.__validator__ && this.item.__validator__.max && this.item.__validator__.max.enabled === true) {
        return this.item.__validator__.max.value;
      }
      return undefined;
    }
  },
  methods: {
    getRequiredMessage() {
      if (this.item.__validator__ && this.item.__validator__.required && this.item.__validator__.required.errorMessage !== undefined) {
        return this.item.__validator__.required.errorMessage;
      }
      return `请输入${this.item.__config__.label || ""}`;
    },
    setValidators(item) {
      const rules = [];
      if (item.__vModel__) {
        const label = this.config.label
        if (this.required) {
          const message = this.getRequiredMessage();
          if (item.type === 'ATTACHMENT' || item.type === 'PICTURE') {
            rules.push({ required: true, type: Array, message: message });
          } else {
            rules.push({ required: true, message: message });
          }
        }
        if (item.type === 'number') {
          const min = this.minValue
          const max = this.maxValue
          const decimals = item.__field__ && item.__field__.decimals || 2
          const rangeValue = function(rule, input, cb) {
            const value = Format.round(Number(input), decimals)
            if (min !== undefined && max !== undefined && (value < min || value > max)) {
              cb(new Error(rule.message))
            } else if (min !== undefined && value < min) {
              cb(new Error(rule.message))
            } else if (max !== undefined && value > max) {
              cb(new Error(rule.message))
            } else {
              return cb()
            }
          }
          let message = ''
          if (min !== undefined && max !== undefined) {
            const validator = this.getValidatorDefined('min')
            message = validator && validator.errorMessage || `请输入 ${min} 到 ${max} 之间的数`
          } else if (min !== undefined) {
            const validator = this.getValidatorDefined('min')
            message = message = validator && validator.errorMessage || `${label} 不能小于 ${min}`
          } else if (max !== undefined) {
            const validator = this.getValidatorDefined('max')
            message = message = validator && validator.errorMessage || `${label} 不能大于 ${max}`
          }
          rules.push({ validator: rangeValue, message: message, trigger: 'blur' });
        } else if (item.type === 'text' || item.type === 'textarea') {
          const min = this.minLength
          const max = this.maxLength
          if (min !== undefined && max !== undefined) {
            rules.push({ min: min, max: max, message: `长度在 ${min} 到 ${max} 个字符`, trigger: 'blur' });
          } else if (min !== undefined) {
            rules.push({ min: min, message: `长度必须大于 ${min} 个字符`, trigger: 'blur' });
          } else if (max !== undefined) {
            rules.push({ max: max, message: `长度必须小于 ${max} 个字符`, trigger: 'blur' });
          }
        }
      }
      this.rules = rules.length > 0 ? rules : null
    },
    setLinkageRule(item) {
      if (!item) {
        return
      }
      const valueType = item.__config__.valueType || null
      if (valueType === 'linkage') {
        const targetFieldName = item.__config__.refComponentModel
        const refFiledName = item.__config__.refComponentField
        if (targetFieldName && refFiledName) {
          if (!(item.__field__ && item.__field__.id)) {
            item.__vModel__ = `${targetFieldName}.${refFiledName}`
          } else {
            // 监控前值变化自动设置当前字段的值
            const drawingList = this.formConf.$rootScope.drawingList
            const refField = this.findComponentByName(drawingList, targetFieldName)
            if (refField) {
              refField.events.refChangeCode = `this.entity['${item.__vModel__}'] = this.entity['${targetFieldName}'] && this.entity['${targetFieldName}.${refFiledName}'];`
            }
          }
        }
      }
    },
    getValidatorDefined(type) {
      return this.item.__validator__ && this.item.__validator__[type] || null
    }
  }
}
