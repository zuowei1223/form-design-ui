import FormFieldApi from "@/api/metadata/FormFieldApi";
import DictApi from "@/api/system/DictApi";
import QueryObjectApi from "@/api/object/QueryObjectApi";
import { getDefaultPage } from "@/utils/Pagination";
import EMScript from "@/components/ui/comp/js/EMScript";

export default {
  mixins: [EMScript],
  methods: {
    getOptionLabelProp(column, option) {
      const prop = column.__field__ && column.__field__['labelField'] || 'label'
      const labelFieldCode = column.__config__.labelFieldBind ? column.__config__.labelFieldBind.code : null
      if (labelFieldCode) {
        const code = labelFieldCode
        const scope = {
          column: option,
          row: option
        }
        return this.runScriptForRow(code, scope)
      } else {
        return option[prop]
      }
    },
    getOptionValueProp(column, option) {
      const prop = column.__field__ && column.__field__['valueField'] || 'value'
      return option[prop]
    },
    getColumnOptionRemotePromise(column) {
      const vm = this
      // 过滤条件
      const setQueryFilter = function(page) {
        const params = vm.buildDefaultFilters(column.queryParams)
        page.searchInfo.orFilters.push(...params.orFilters)
        page.searchInfo.filters.push(...params.andFilter)
        page.fetchFields.push(...params.fetchFields)
      }
      // 更多加载字段
      const setFetchFields = function(page) {
        if (Array.isArray(column.fetchFields)) {
          column.fetchFields.forEach(fetch => {
            if (fetch.path_name && fetch.path_name.indexOf('.') > 0) {
              page.fetchFields.push(fetch.path_name)
            }
          })
        }
      }
      // 设置排序
      const setOrders = function(page) {
        if (Array.isArray(column.sorts)) {
          column.sorts.forEach(o => {
            page.searchInfo.orders.push({
              prop: o.prop,
              order: o.order
            })
          })
        }
      }
      let promiseObj = null;
      const data = this.storeData[column.dataKey]
      let field = column.__field__
      if (field && field.type) {
        switch (field.type) {
          case 'BOOLEAN':
            promiseObj = new Promise((resolve) => FormFieldApi.getById(field.id).then(res => {
              if (res.data.success) {
                field = column.__field__ = res.data.model
                if (field.options) {
                  data.data = JSON.parse(field.options)
                } else {
                  data.data = [{ label: '是', value: true }, { label: '否', value: false }]
                }
                data.isLoaded = true
              }
              resolve([])
            }, () => {
              resolve([])
            }))
            break
          case "SELECT":
          case "RADIO":
          case "CHECKBOX":
          case "DICT":
          case "ENUMS":
            // 加载下拉选项的内容
            if (field.isDict) {
              promiseObj = new Promise((resolve) => DictApi.listByKey(field.dictKey).then(res => {
                data.data = res.data.rows || [];
                data.isLoaded = true
                resolve([])
              }, () => {
                resolve([])
              }));
            } else {
              promiseObj = new Promise((resolve) => FormFieldApi.getById(field.id).then(res => {
                if (res.data.success) {
                  field = column.__field__ = res.data.model
                  if (field.options) {
                    data.data = JSON.parse(field.options)
                  }
                  data.isLoaded = true
                }
                resolve([])
              }, () => {
                resolve([])
              }));
            }
            break
          case "ASSOCIATION":
          case "USER":
          case "ORGAN":
          case "ROLE":
          case "CUSTOMER":
          case "PROJECT":
            if (field.associatedForm) {
              const page = getDefaultPage()
              // 默认不分页
              page.pagination = false
              // 设置排序
              setOrders(page)
              // 设置加载数据
              setFetchFields(page)
              // 设置过滤条件
              setQueryFilter(page)
              // 自定义数据源
              const ds = column.__config__.dataSource
              if (ds && ds.isCustom && ds.list && ds.list.code) {
                const code = ds.list.code
                promiseObj = new Promise((resolve) => {
                  vm.runScriptForRow(code, {
                    formCode: field.associatedForm.id,
                    page,
                    data });
                  resolve([])
                })
              } else {
                promiseObj = new Promise((resolve) => QueryObjectApi.queryList(field.associatedForm.id, page).then(res => {
                  data.data = res.data.rows || []
                  data.isLoaded = true
                  resolve([])
                }, () => {
                  resolve([])
                }));
              }
            }
            break
          default:
            promiseObj = new Promise((resolve) => {
              resolve([])
            })
            break
        }
      }
      return promiseObj
    },
    getColumnOptionRemote(column) {
      const vm = this
      // 过滤条件
      const setQueryFilter = function(page) {
        const params = vm.buildDefaultFilters(column.queryParams)
        page.searchInfo.orFilters.push(...params.orFilters)
        page.searchInfo.filters.push(...params.andFilter)
        page.fetchFields.push(...params.fetchFields)
      }
      // 更多加载字段
      const setFetchFields = function(page) {
        if (Array.isArray(column.fetchFields)) {
          column.fetchFields.forEach(fetch => {
            if (fetch.path_name && fetch.path_name.indexOf('.') > 0) {
              page.fetchFields.push(fetch.path_name)
            }
          })
        }
      }
      // 设置排序
      const setOrders = function(page) {
        if (Array.isArray(column.sorts)) {
          column.sorts.forEach(o => {
            page.searchInfo.orders.push({
              prop: o.prop,
              order: o.order
            })
          })
        }
      }
      const data = this.storeData[column.dataKey]
      if (!data.isLoaded) {
        let field = column.__field__
        if (field && field.type) {
          switch (field.type) {
            case 'BOOLEAN':
              FormFieldApi.getById(field.id).then(res => {
                if (res.data.success) {
                  field = column.__field__ = res.data.model
                  if (field.options) {
                    data.data = JSON.parse(field.options)
                  } else {
                    data.data = [{ label: '是', value: true }, { label: '否', value: false }]
                  }
                  data.isLoaded = true
                }
              })
              break
            case "SELECT":
            case "RADIO":
            case "CHECKBOX":
            case "DICT":
            case "ENUMS":
              // 加载下拉选项的内容
              if (field.isDict) {
                DictApi.listByKey(field.dictKey).then(res => {
                  data.data = res.data.rows || [];
                  data.isLoaded = true
                });
              } else {
                FormFieldApi.getById(field.id).then(res => {
                  if (res.data.success) {
                    field = column.__field__ = res.data.model
                    if (field.options) {
                      data.data = JSON.parse(field.options)
                    }
                    data.isLoaded = true
                  }
                })
              }
              break
            case "ASSOCIATION":
            case "USER":
            case "ORGAN":
            case "ROLE":
            case "CUSTOMER":
            case "PROJECT":
              if (field.associatedForm) {
                const page = getDefaultPage()
                // 默认不分页
                page.pagination = false
                // 设置排序
                setOrders(page)
                // 设置加载数据
                setFetchFields(page)
                // 设置过滤条件
                setQueryFilter(page)
                // 自定义数据源
                const ds = column.__config__.dataSource
                if (ds && ds.isCustom && ds.list && ds.list.code) {
                  const code = ds.list.code
                  vm.runScriptForRow(code, {
                    formCode: field.associatedForm.id,
                    page,
                    data })
                } else {
                  vm.loadSelectData(field.associatedForm.id, page, data)
                }
              }
              break
            default:
              this.$message.error('验证代码，请联系开发解决')
              break
          }
        }
      }
    },
    loadSelectData(formCode, page, dataStore) {
      QueryObjectApi.queryList(formCode, page).then(res => {
        dataStore.data = res.data.rows || []
        dataStore.isLoaded = true
      })
    }
  }
}
