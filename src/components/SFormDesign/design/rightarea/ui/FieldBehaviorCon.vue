<template>
  <div class="panel" v-bind="$attrs" v-on="$listeners">
    <div class="panel-hdr">
      <h2 style="font-size: 14px;">
        {{ behavior.title }}
        <el-switch v-model="behavior.enabled" style="margin-left: 10px;" />
      </h2>
      <div class="panel-toolbar">
        <div class="custom-control d-flex" />
      </div>
    </div>
    <div class="panel-container show">
      <div class="panel-content">
        <div v-if="behavior.enabled" class="flow-condition">
          <el-button size="mini" type="text" icon="el-icon-plus" @click="addOrCondition">添加条件</el-button>
          <div class="condition-content">
            <template v-for="orItem in conditions">
              <div v-if="orItem.items.length > 0" :key="orItem.id" class="oritem">
                <div class="oritem-content">
                  <el-button type="text" size="mini" class="j-button-scope" icon="el-icon-remove-outline" @click="onDeleteOrItem(orItem)" />
                  <div class="oritem-label">且(AND)</div>
                  <div class="oritem-wrapper">
                    <div class="oritem-elem">
                      <div v-for="andItem in orItem.items" :key="andItem.id" class="anditem">
                        <div class="and-item-elem">
                          <div class="and-item fieldSelect">
                            <el-select
                              v-model="andItem.field"
                              size="mini"
                              filterable
                              default-first-option
                              @change="onFieldChange(andItem)"
                            >
                              <el-option v-for="(field, index) in fieldList" :key="index" :label="field.label" :value="field.id">
                                <span style="float: left">{{ field.label }}</span>
                                <span style="float: right; color: #8492a6; font-size: 13px">{{ field.name }}</span>
                              </el-option>
                            </el-select>
                          </div>
                          <div class="and-item fieldRelation">
                            <el-select v-model="andItem.op" size="mini" :default-first-option="true" @change="onOpChange(andItem)">
                              <el-option
                                v-for="op in getOperationList(andItem)"
                                :key="op.value"
                                :label="op.label"
                                :value="op.value"
                              />
                            </el-select>
                          </div>
                          <div class="and-item fieldValueType">
                            <el-select v-model="andItem.valueType" size="mini" :default-first-option="true">
                              <el-option label="手动输入" value="" />
                              <el-option label="系统变量" value="variable" />
                              <el-option label="表单字段" value="entity" :disabled="false" />
                            </el-select>
                          </div>
                          <div v-if="andItem.valueType==='entity'" class="and-item fieldRightSide">
                            <el-select :key="andItem.id + 'entity'" v-model="andItem.valueField" size="mini" filterable>
                              <el-option v-for="field in valueFieldList" :key="field.column_name" :label="field.label" :value="field.column_name">
                                <span style="float: left">{{ field.label }}</span>
                                <span style="float: right; color: #8492a6; font-size: 13px">{{ field.column_name }}</span>
                              </el-option>
                            </el-select>
                          </div>
                          <div v-else-if="andItem.valueType==='variable'" class="and-item fieldRightSide">
                            <el-select :key="andItem.id + 'variable'" v-model="andItem.variableName" size="mini" filterable>
                              <el-option label="登录用户" value="$currentUser" />
                              <el-option label="登录用户角色" value="$currentRole" />
                              <el-option label="登录用户部门" value="$currentOrgan" />
                              <el-option label="系统时间" value="$currentDate" />
                            </el-select>
                          </div>
                          <div v-else class="and-item fieldRightSide">
                            <el-date-picker
                              v-if="isDateType(andItem.field)"
                              v-model="andItem.value"
                              :disabled="!andItem.field"
                              type="date"
                              size="mini"
                              @change="onChangeValue(andItem, 'date')"
                            />
                            <el-input
                              v-else-if="isNumberType(andItem.field)"
                              v-model="andItem.value"
                              :disabled="!andItem.field"
                              type="number"
                              size="mini"
                              @change="onChangeValue(andItem, 'number')"
                            />
                            <template v-else-if="isDictType(andItem.field) || isOptionType(andItem.field) || isObjectType(andItem.field)">
                              <el-select
                                v-if="andItem.op==='in'||andItem.op==='notin'"
                                :key="andItem.id + 'list'"
                                v-model="andItem.list"
                                :disabled="!andItem.field"
                                multiple
                                filterable
                                size="mini"
                                @change="onChangeValue(andItem, 'list')"
                              >
                                <el-option v-for="op in getOptionList(andItem)" :key="op.value" :label="op.label" :value="op.value" />
                              </el-select>
                              <el-select
                                v-else
                                :key="andItem.id"
                                v-model="andItem.value"
                                :disabled="!andItem.field"
                                filterable
                                size="mini"
                                @change="onChangeValue(andItem, 'object')"
                              >
                                <el-option v-for="op in getOptionList(andItem)" :key="op.value" :label="op.label" :value="op.value" />
                              </el-select>
                            </template>
                            <el-input
                              v-else
                              v-model="andItem.value"
                              :disabled="!andItem.field"
                              size="mini"
                              @change="onChangeValue(andItem, 'string')"
                            />
                          </div>
                        </div>
                        <el-button type="text" class="trash-icon" icon="el-icon-delete" @click="onDeleteAndItem(orItem, andItem)" />
                      </div>
                    </div>
                    <div class="add-and-condition">
                      <el-button
                        type="text"
                        size="mini"
                        class="j-button-scope"
                        icon="el-icon-circle-plus-outline"
                        @click="addAndCondition(orItem)"
                      />
                    </div>
                  </div>
                </div>
                <div class="oritem-or"><span>或(OR)</span></div>
              </div>
            </template>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { round } from "@/utils/Format";
import { nanoid } from '@/utils'
import { getOperators } from "@/fx/Operation";
import { isDateType, isNumberType, isDictType, isOptionType, isObjectType } from "@/components/SFormDesign/config/Data";

export default {
  name: 'FieldBehaviorCon',
  props: {
    entity: {
      type: Object,
      required: true
    },
    formConf: {
      type: Object,
      required: true
    },
    drawingList: {
      type: Array,
      required: true
    },
    activeData: {
      type: Object,
      required: true
    },
    fieldList: {
      type: Array,
      required: true
    },
    behavior: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      valueFieldList: [],
      conditions: []
    }
  },
  computed: {
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const vm = this
      vm.conditions = vm.behavior.conditions.filter(e => e.id && e.items && e.items.length > 0)
    },
    getOperationList(andItem) {
      const field = this.fieldList.find(e => e.id === andItem.field)
      return getOperators(field ? field.type : 'ALL', false)
    },
    addOrCondition() {
      const orItem = {
        id: nanoid(11),
        items: []
      }
      this.addAndCondition(orItem)
      this.conditions.push(orItem)
    },
    addAndCondition(orItem) {
      orItem.items.push({
        id: nanoid(11),
        field: null,
        valueField: null,
        variableName: null,
        op: null,
        value: null,
        list: [],
        fieldLabel: null,
        opLabel: null,
        valueLabels: []
      })
    },
    onDeleteOrItem(orItem) {
      const index = this.conditions.findIndex(e => e.id === orItem.id)
      this.conditions.splice(index, 1)
    },
    onDeleteAndItem(orItem, andItem) {
      const index = orItem.items.findIndex(e => e.id === andItem.id)
      orItem.items.splice(index, 1)
    },
    onFieldChange(andItem) {
      const field = this.fieldList.find(e => e.id === andItem.field)
      Object.assign(andItem, {
        op: null,
        value: null,
        list: [],
        name: field.__path_name__ || field.column_name,
        fieldLabel: (field && field.label || null),
        opLabel: null,
        valueLabels: []
      })
    },
    onOpChange(andItem) {
      const op = andItem.op ? this.getOperationList(andItem).find(e => e.value === andItem.op) : null
      andItem.opLabel = op && op.label || null
    },
    onChangeValue(andItem, type) {
      let curOptions = []
      let item
      const field = this.fieldList.find(e => e.id === andItem.field)
      switch (type) {
        case "string":
        case "number":
          andItem.valueLabels = andItem.value ? [andItem.value] : []
          break
        case "date":
          andItem.valueLabels = andItem.value ? [window.moment(andItem.value).format(field.format || 'YYYY-MM-DD')] : []
          break
        case "object":
          curOptions = this.getOptionList(andItem)
          item = andItem.value !== undefined ? curOptions != null && curOptions.find(e => e.value === andItem.value) : null
          andItem.valueLabels = item && [item.label] || []
          break
        case "list":
          curOptions = this.getOptionList(andItem)
          andItem.valueLabels = []
          andItem.list.forEach(x => {
            const item = x ? curOptions != null && curOptions.find(y => x === y.value) : null
            item ? andItem.valueLabels.push(item.label) : null
          })
      }
    },
    getOptionList(andItem, reload) {
      let options = []
      const field = this.fieldList.find(e => e.id === andItem.field)
      if (field) {
        if (isDictType(field)) {
          // 字典
          this.$request.ajax({
            url: `/dict/rootKey/${field.dictKey}`,
            callback: (data) => {
              options = data.rows || []
              options.forEach(e => {
                e.value = e.id
              })
            }
          })
        } else if (isOptionType(field)) {
          // 普通Select
          options = []
          // 重新加载field
          this.$request.ajax({
            method: 'get',
            url: `/form/null/field/${field.field_id}`,
            callback: (data) => {
              const jsonOptions = data.model && data.model.options
              if (jsonOptions) {
                try {
                  options = JSON.parse(jsonOptions)
                } catch (e) {
                  options = []
                }
              } else {
                if (field.type === 'BOOLEAN') {
                  options = [{ value: true, label: '是' }, { value: false, label: '否' }]
                }
              }
            }
          })
        } else if (isObjectType(field)) {
          // 关联单据
          switch (field.type) {
            case 'USER':
              this.$request.ajax({
                url: `/user/query`,
                data: { pagination: false },
                callback: (data) => {
                  options = data.rows || []
                  options.forEach(e => {
                    e.label = e.realname
                    e.value = e.id
                  })
                }
              })
              break
            case 'ROLE':
              this.$request.ajax({
                url: `/role/query`,
                data: { pagination: false },
                callback: (data) => {
                  options = data.rows || []
                  options.forEach(e => {
                    e.label = e.name_cn
                    e.value = e.id
                  })
                }
              })
              break
            case 'ORGAN':
              this.$request.ajax({
                url: `/organ/query/for/selection`,
                data: { pagination: false },
                callback: (data) => {
                  options = data.rows || []
                  options.forEach(e => {
                    e.label = e.fullName
                    e.value = e.id
                  })
                }
              })
              break
            case 'DICT':
              this.$request.ajax({
                url: `/dict/rootKey/${field.dictKey}`,
                callback: (data) => {
                  options = data.rows || []
                  options.forEach(e => {
                    e.value = e.id
                  })
                }
              })
              break
            case 'PROJECT':
            case 'CUSTOMER':
            case 'ASSOCIATION':
              if (field.associatedForm) {
                const page = this.buildQueryField(field)
                this.$request.ajax({
                  url: `/xpm/object/queryList`,
                  data: page,
                  callback: (data) => {
                    options = data.rows || []
                    options.forEach(e => {
                      e.value = e.id
                      e.label = (e.label || e.name || e.code || e.id)
                    })
                  }
                })
              }
              break
          }
        }
      }
      this.options = options
      return options
    },
    buildQueryField(field) {
      const assForm = field.associatedForm
      const page = {
        formCode: assForm.code,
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
      return page
    },
    isDateType(value) {
      const field = this.fieldList.find(e => e.id === value)
      return isDateType(field && field.type || '')
    },
    isNumberType(value) {
      const field = this.fieldList.find(e => e.id === value)
      return isNumberType(field && field.type || '')
    },
    isOptionType(value) {
      const field = this.fieldList.find(e => e.id === value)
      return isOptionType(field)
    },
    isDictType(value) {
      const field = this.fieldList.find(e => e.id === value)
      return isDictType(field)
    },
    isObjectType(value) {
      const field = this.fieldList.find(e => e.id === value)
      return isObjectType(field)
    },
    onConfirm() {
      const vm = this
      // 保存条件
      const conditions = []
      if (Array.isArray(vm.conditions)) {
        vm.conditions.forEach(orItem => {
          const andItems = orItem.items.filter(e => {
            if (e.field && e.op) {
              if (e.valueType === 'entity') {
                e.value = undefined
                e.list = undefined
                e.variableName = undefined
                return true
              } else if (e.valueType === 'variable') {
                e.value = undefined
                e.list = undefined
                e.valueField = undefined
                return true
              } else {
                e.valueField = undefined
                e.variableName = undefined
                if (e.op === 'notin' || e.op === 'in' || e.op === 'notmix' || e.op === 'mix') {
                  e.value = null
                  return Array.isArray(e.list) && e.list.length > 0
                } else {
                  e.list = []
                  // return !!e.value
                  return e.value !== undefined
                }
              }
            }
            return false
          })
          if (andItems.length > 0) {
            conditions.push({
              id: orItem.id,
              items: andItems
            })
          }
        })
      }
      const felContent = vm.getFelContent(conditions, vm.fieldList)
      return felContent
    },
    getFelContent(conditions, fieldList) {
      const orConditions = []
      conditions.forEach(orItem => {
        const andConditions = []
        orItem.items.forEach(e => {
          const field = fieldList.find(f => f.id === e.field)
          const value = e.op === 'notin' || e.op === 'in' || e.op === 'notmix' || e.op === 'mix' ? e.list : this.getWrapValue(field, e.value)
          if (field.fieldType === 'entity') {
            andConditions.push(`Fx.func.${e.op}(this.entity.${field.uniqueName}, ${JSON.stringify(value)})`)
          }
        })
        if (andConditions.length > 0) {
          orConditions.push(`Fx.func.or(${andConditions.join(",")})`)
        }
      })
      if (orConditions.length > 0) {
        return `return Fx.func.and(${orConditions.join(",")})`
      }
      return null
    },
    getWrapValue(field, value) {
      switch (field.type) {
        case "BOOLEAN":
          return !!value
        case 'DATETIME':
          return value ? new Date(value).getTime() : null
        case 'NUMBER':
        case "CURRENCY":
        case "PERCENTAGE":
          return round(value, field.decimals)
        default:
          return value
      }
    }
  }
}
</script>
