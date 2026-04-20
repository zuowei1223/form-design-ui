<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    top="0"
    width="1180px"
    custom-class="fx-dialog my-field-con-dialog"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="el-dialog__title">数据过滤条件配置</div>
    <div class="fx-body-wrap">
      <div v-if="isLoaded" class="fx-body-inner" style="height: 100%;">
        <div class="flow-condition">
          <div class="data-filter-header">
            <div class="data-label">数据范围：</div>
            <div style="flex: 1;">
              <div style="flex: 1; display: flex;">
                <div v-if="field && field.type==='USER'" style="flex: 1; display: flex;">
                  <el-checkbox v-model="myFilter.withUserScope" label="all" style="margin-right: 30px;" @change="onChangeUserScope">限制用户范围</el-checkbox>
                  <el-checkbox-group v-if="myFilter.withUserScope" v-model="myFilter.userScopes" class="data-selector" style="display: flex;">
                    <el-checkbox v-for="scope in userScopes" :key="scope.value" :label="scope.value">{{ scope.label }}</el-checkbox>
                  </el-checkbox-group>
                </div>
                <el-radio-group v-else v-model="myFilter.isAudited" class="data-selector" style="display: flex;">
                  <el-radio :label="false">所有数据</el-radio>
                  <el-radio :label="true">已审核数据</el-radio>
                </el-radio-group>
                <template v-if="!!myFilter.isAudited">
                  <div class="data-label">审核字段：</div>
                  <el-select v-model="myFilter.auditField" placeholder="请选择审核字段" class="data-field-input" size="mini">
                    <el-option v-for="item in auditFieldList" :key="item.__path_name__" :label="item.__path_label__" :value="item.__path_name__" />
                  </el-select>
                </template>
              </div>
            </div>
          </div>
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
                            <!--<el-select v-model="andItem.field" size="mini" filterable default-first-option @change="onFieldChange(andItem)">
                              <el-option v-for="(field, index) in formFieldList" :key="index" :label="field.label" :value="field.id" />
                            </el-select>-->
                            <ElSelectTree
                              ref="fieldSelect"
                              v-model="andItem.field"
                              :data="fieldTreeList"
                              :props="fieldTreeProps"
                              :node-key="fieldTreeProps.idField"
                              :value-key="fieldTreeProps.idField"
                              :show-checkbox="true"
                              :highlight-current="true"
                              :check-on-click-node="true"
                              :check-strictly="true"
                              :expand-on-click-node="false"
                              :default-expand-all="false"
                              :clearable="true"
                              :filterable="true"
                              :multiple="false"
                              :remote="false"
                              :popper-append-to-body="false"
                              size="mini"
                              class="user-select-tree"
                              style="width: 100%"
                              @change="onFieldChange(andItem)"
                            />
                          </div>
                          <!-- 操作类型 -->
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
                          <!-- 数据值类型选择框 -->
                          <template v-if="andItem.op && andItem.op !== 'notnull' && andItem.op !== 'isnull'">
                            <div class="and-item fieldValueType">
                              <el-select v-model="andItem.valueType" size="mini" :default-first-option="true">
                                <el-option label="手动输入" value="" />
                                <el-option label="系统变量" value="variable" />
                                <el-option label="表单字段" value="entity" :disabled="false" />
                              </el-select>
                            </div>
                          </template>
                          <!-- 数据值输入框 -->
                          <template v-if="andItem.op && andItem.op !== 'notnull' && andItem.op !== 'isnull'">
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
                                  v-if="andItem.op==='in'||andItem.op==='notin'||andItem.op==='mix'||andItem.op==='notmix'"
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
                          </template>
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
    <div slot="footer" class="dialog-footer">
      <el-button type="primary" :loading="loading" :disabled="!isLoaded" @click="onConfirm()">确定</el-button>
      <el-button type="default" :disabled="loading" @click="onClose()">取消</el-button>
    </div>
  </el-dialog>
</template>
<script>
import ElSelectTree from 'el-select-tree';
import { nanoid, isObject, deepClone } from '@/utils'
import { getOperators } from "@/fx/Operation";
import { round } from "@/utils/Format";
import { UserScopes } from "@/fx/data/UserScope";
import { isDateType, isNumberType, isDictType, isOptionType, isObjectType } from "@/components/SFormDesign/config/Data";
import FormFieldApi from "@/api/metadata/FormFieldApi";
import { WFSConditionField } from "@/views/admin/workflow/libs/WFSCondition";

export default {
  name: 'EMFieldCondition',
  components: {
    ElSelectTree
  },
  props: {
    formConf: {
      required: true,
      type: Object
    },
    formCode: {
      type: String,
      default: null
    },
    valueFormCode: {
      type: String,
      default: null
    },
    field: {
      type: Object,
      default: null
    },
    con: {
      type: Array,
      default: () => []
    },
    conFilter: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      isLoaded: false,
      loading: false,
      conditions: [],

      formFieldList: [],
      fieldTreeList: [],
      auditFieldList: [],
      valueFieldList: [],
      myFilter: {
        isAudited: false,
        auditField: null,
        auditFieldName: null,
        withUserScope: false,
        userScopes: []
      },
      fieldTreeProps: {
        idField: 'id',
        label: 'label',
        children: 'children'
      }
    }
  },
  computed: {
    userScopes() {
      return UserScopes.filter(scope => scope.value !== 'all')
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const vm = this
      if (vm.conFilter && isObject(vm.conFilter)) {
        const { auditField, isAudited, withUserScope, userScopes } = vm.conFilter
        Object.assign(vm.myFilter, {
          auditField,
          isAudited,
          withUserScope,
          userScopes
        })
      }
      vm.conditions = Array.isArray(vm.con) ? deepClone(vm.con) : []
      if (vm.field && vm.field.type === 'USER') {
        vm.$set(vm.myFilter, 'isAudited', false)
        if (vm.myFilter.withUserScope === undefined) {
          vm.$set(vm.myFilter, 'withUserScope', false)
        }
        if (!Array.isArray(vm.myFilter.userScopes)) {
          vm.$set(vm.myFilter, 'userScopes', [])
        }
      }
      vm.formFieldList = []
      vm.fieldTreeList = []
      FormFieldApi.getFieldTree(vm.formCode, 3).then(res => {
        vm.auditFieldList = []
        vm.fieldTreeList = vm.getTreeList(res.data.children || [])
        // 表单
        if (vm.formConf.isForm) {
          vm.fieldTreeList.push(...WFSConditionField)
          vm.formFieldList.push(...WFSConditionField)
        }
        vm.isLoaded = true
      })
      FormFieldApi.getFieldTree(vm.valueFormCode, 1).then(res => {
        vm.valueFieldList = res.data.children || []
      })
    },
    getTreeList(list, parent) {
      list.forEach(item => {
        item.id = parent ? `${parent.id}.${item.id}` : item.id
        const path_name = parent ? `${parent.__path_name__}.${item.column_name}` : item.column_name
        const path_label = parent ? `${parent.__path_label__}->${item.label}` : item.label
        Object.assign(item, {
          __path_name__: path_name,
          __path_label__: path_label
        })
        if (item.name === 'auditorId') {
          this.auditFieldList.push(item)
        }
        this.formFieldList.push(item)
        if (item.children && item.children.length > 0) {
          this.getTreeList(item.children, item)
        }
      })
      return list
    },
    onChangeUserScope() {
      const vm = this
      if (!vm.myFilter.withUserScope) {
        vm.myFilter.userScopes = []
      }
    },
    getOperationList(andItem) {
      const field = this.formFieldList.find(e => e.id === andItem.field)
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
      const field = this.formFieldList.find(e => e.id === andItem.field)
      Object.assign(andItem, {
        op: null,
        value: null,
        list: [],
        name: field.__path_name__,
        fieldLabel: (field && field.label || null),
        opLabel: null,
        valueLabels: []
      })
      // andItem.optionList = this.getOptionList(andItem, true)
    },
    onOpChange(andItem) {
      const op = andItem.op ? this.getOperationList(andItem).find(e => e.value === andItem.op) : null
      andItem.opLabel = op && op.label || null
    },
    onChangeValue(andItem, type) {
      let curOptions = []
      let item
      const field = this.formFieldList.find(e => e.id === andItem.field)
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
      const vm = this
      let options = []
      const field = vm.formFieldList.find(e => e.id === andItem.field)
      if (field) {
        if (isDictType(field)) {
          // 字典
          vm.$request.ajax({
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
          if (field.options) {
            try {
              options = JSON.parse(field.options)
            } catch (e) {
              options = []
            }
          } else {
            if (field.type === 'BOOLEAN') {
              options = [{ value: true, label: '是' }, { value: false, label: '否' }]
            }
          }
        } else if (isObjectType(field)) {
          // 关联单据
          switch (field.type) {
            case 'USER':
              vm.$request.ajax({
                url: `/user/query`,
                method: 'post',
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
              vm.$request.ajax({
                url: `/role/query`,
                method: 'post',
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
              vm.$request.ajax({
                url: `/organ/query/for/selection`,
                method: 'post',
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
              vm.$request.ajax({
                url: `/dict/rootKey/${field.dictKey}`,
                method: 'post',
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
                vm.$request.ajax({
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
      const field = this.formFieldList.find(e => e.id === value)
      return isDateType(field && field.type || '')
    },
    isNumberType(value) {
      const field = this.formFieldList.find(e => e.id === value)
      return isNumberType(field && field.type || '')
    },
    isOptionType(value) {
      const field = this.formFieldList.find(e => e.id === value)
      return isOptionType(field)
    },
    isDictType(value) {
      const field = this.formFieldList.find(e => e.id === value)
      return isDictType(field)
    },
    isObjectType(value) {
      const field = this.formFieldList.find(e => e.id === value)
      return isObjectType(field)
    },
    onConfirm() {
      const vm = this
      // 保存条件
      const conditions = []
      if (vm.myFilter.isAudited && !vm.myFilter.auditField) {
        vm.$message.error('请选择审核字段')
        return
      }
      if (vm.field && vm.field === 'USER') {
        vm.myFilter.isAudited = false
      } else {
        if (vm.myFilter.isAudited) {
          const field = vm.auditFieldList.find(e => e.__path_name__ === vm.myFilter.auditField)
          vm.myFilter.auditFieldName = field && field.__path_label__
        }
      }
      // console.log(vm.myFilter)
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
      const felContent = vm.getFelContent(conditions, vm.formFieldList)
      vm.$emit('change', vm.myFilter, conditions, felContent)
      vm.onClose()
    },
    onClose() {
      this.$emit('update:visible', false)
    },
    getFelContent(conditions, formFieldList) {
      const orConditions = []
      conditions.forEach(orItem => {
        const andConditions = []
        orItem.items.forEach(e => {
          const field = formFieldList.find(f => f.id === e.field)
          const value = e.op === 'notin' || e.op === 'in' || e.op === 'notmix' || e.op === 'mix' ? e.list : this.getWrapValue(field, e.value)
          andConditions.push(`Fx.func.${e.op}(${field.column_name}, ${JSON.stringify(value)})`)
        })
        if (andConditions.length > 0) {
          orConditions.push(`Fx.func.or(${andConditions.join(",")})`)
        }
      })
      if (orConditions.length > 0) {
        return `Fx.func.and(${orConditions.join(",")})`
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
<style lang="scss">
  .my-field-con-dialog {
    height: 85vh;

    .fx-body-wrap {
      height: calc(85vh - 100px);
      max-height: calc(85vh - 100px) !important;
    }

    .flow-condition {
      height: 100%;
      width: 100%;

      .data-filter-header {
        display: flex;
        line-height: 28px;
        width: 100%;
        text-align: center;
        color: #999;
        border-bottom: 1px dashed #ccc;
        margin-bottom: 10px;
        padding-bottom: 10px;

        .data-label {
          width: 90px;
        }

        .data-selector {
          width: 260px;

          label {
            height: 28px;
            line-height: 28px;
          }
        }

        .data-field-input {
          width: 200px;
        }
      }

      .condition-content {
        display: block;
        padding-top: 10px;
        border-top: 1px dashed #eee;
        border-bottom: none;
        border-radius: 3px;
        margin-top: 5px;

        .oritem {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: center;

          .oritem-content {
            flex: 1;
            position: relative;
            display: flex;
            flex-direction: row;
            align-items: center;

            .oritem-label {
              min-width: 55px;
              margin-left: 10px;
            }

            .oritem-wrapper {
              width: 90%;
              margin-left: 25px;
              position: relative;

              &:before {
                content: "";
                width: 19px;
                border-left: 1px solid #ddd;
                position: absolute;
                top: 24px;
                bottom: 9px;
                left: -18px;
              }

              .oritem-elem {
                position: relative;
              }

              .add-and-condition {
                height: 32px;
                padding: 5px 0;
                position: relative;
                clear: both;

                &:before {
                  content: "";
                  width: 19px;
                  height: 1px;
                  border-top: 1px solid #ddd;
                  position: absolute;
                  top: 21px;
                  left: -18px;
                }

                .j-button-scope {
                  padding-top: 5px;
                  padding-left: 10px;
                }
              }

              .anditem {
                position: relative;
                clear: both;

                &:before {
                  content: "";
                  width: 19px;
                  height: 1px;
                  border-top: 1px solid #ddd;
                  position: absolute;
                  top: 50%;
                  left: -18px;
                }

                .and-item-elem {
                  height: 48px;
                  padding: 10px 0;
                }
              }
            }
          }

          .oritem-or {
            width: 100%;
            text-align: center;
            color: #999;
            border-bottom: 1px dashed #ccc;
            margin-bottom: 10px;

            span {
              position: relative;
              top: 10px;
              padding: 0 10px;
              background: #fff;
            }
          }

          .el-select__tags {
            max-height: 34px;
            text-overflow: ellipsis;
            overflow: hidden;
            flex-wrap: nowrap;
          }

          .j-button-scope {
            width: 22px;
            height: 22px;
            padding: 0;

            i {
              font-size: 16px;
            }
          }

          .trash-icon {
            position: absolute;
            top: 14px;
            right: 10px;
            padding: 0;

            i {
              font-size: 16px;
            }
          }
        }

        .and-item {
          width: 220px;
          margin-left: 10px;
          display: inline-block;
          position: relative;
          vertical-align: middle;

          .el-select {
            width: 100%;
          }

          &.fieldRelation {
            width: 100px;
          }

          &.fieldValueType {
            width: 100px;
          }

          &.fieldRightSide {
            width: 280px;
          }
        }
      }
    }
  }
</style>
