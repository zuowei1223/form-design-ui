import { isString } from "@/utils";

export default {
  props: {
    canEdit: {
      type: Boolean,
      default: false
    },
    prop: {
      type: String,
      required: true
    },
    label: {
      type: String,
      required: true
    },
    displayField: {
      type: Array | String,
      default: null
    },
    type: {
      type: String,
      default: "TEXT"
    },
    decimals: {
      type: Number,
      default: 2
    },
    width: {
      type: String,
      default: null
    }
  },
  computed: {
    isDataNumber() {
      const d = this.type.toUpperCase()
      return ['NUMBER', 'PERCENTAGE', 'CURRENCY'].indexOf(d) > -1
    },
    isDataDate() {
      const d = this.type.toUpperCase()
      return ['DATE', 'DATETIME'].indexOf(d) > -1
    }
  },
  methods: {
    getDisplayValue(scope) {
      const property = scope.column.property
      if (this.displayField || this.displayField !== property) {
        if (isString(this.displayField)) {
          return scope.row[this.displayField]
        } if (Array.isArray(this.displayField)) {
          const values = []
          this.displayField.forEach(f => {
            if (scope.row[f] !== null && scope.row[f] !== undefined) {
              values.push(scope.row[f])
            }
          })
          return values.join(" ")
        }
      }
      return scope.row[property]
    },
    getDateFormat() {
      return this.format || 'yyyy-MM-dd'
    },
    getCellEditor(key) {
      return this.$refs[key]
    },
    onEdit($event, scope, type) {
      this.$emit('edit', $event, scope, type)
    }
  }
}
