import FormAplApi from "@/api/metadata/FormAplApi";
import { isObject } from "@/utils";
import PopupManager from 'element-ui/lib/utils/popup/popup-manager';

export default {
  data() {
    return {
      page_jsCodeCache: {}
    }
  },
  computed: {
    nextZIndex() {
      return PopupManager.nextZIndex()
    }
  },
  methods: {
    handleCustomAction({ selection, command, item, type }) {
      this.handleCustomActionScript({ selection, command, item, type })
    },

    /**
     * Grid控件-执行自定义函数接口
     *
     * @param command {String}  动作名称
     * @param item    {Control} 注册动作的所属控件对象
     * @param selection 选择器对象，包含已选择的数据
     * @param type      执行类型
     */
    handleCustomActionScript({ selection, command, item, type }) {
      function applyCode(codeMap, type, selection) {
        let code = codeMap['before'] && codeMap['before'].aplCode
        if (code && (type === 'before' || type === 'all')) {
          this.executeScript(code, selection)
        }
        code = codeMap['execute'] && codeMap['execute'].aplCode
        if (code && (type === 'execute' || type === 'all')) {
          this.executeScript(code, selection)
        }
        code = codeMap['after'] && codeMap['after'].aplCode
        if (code && (type === 'after' || type === 'all')) {
          this.executeScript(code, selection)
        }
        code = codeMap['jump'] && codeMap['jump'].aplCode
        if (code && (type === 'jump' || type === 'all')) {
          this.executeScript(code, selection)
        }
        this.page_jsCodeCache[command] = codeMap
      }

      if (item && item.code_lang === 'Javascript' && isObject(item.events)) {
        const codes = this.getCodeMap(item)
        if (codes && codes.length > 0) {
          if (this.page_jsCodeCache[command]) {
            applyCode.call(this, this.page_jsCodeCache[command], type, selection)
          } else {
            FormAplApi.getCodeMap(codes).then(res => {
              if (res.data.success) {
                const codeMap = res.data.model
                applyCode.call(this, codeMap, type, selection)
              }
            })
          }
        }
      }
      this.doLayoutTable && this.doLayoutTable()
    },
    /**
     * 执行函数接口
     * @param code {String} 代码片段
     */
    executeScript(code, selection) {
      try {
        this.scope = this
        if (code) {
          const func = new Function(code)
          return func.apply(this, selection)
        }
      } catch (e) {
        console.error(code, e)
      }
    },
    /**
     * 执行函数接口（表格行）
     * @param code
     * @param scope
     * @return {*}
     */
    runScriptForRow2(btn, code, scope) {
      if (code) {
        try {
          this.scope = scope
          this.btn = btn
          const func = new Function(code)
          return func.apply(this)
        } catch (e) {
          console.error(code, e)
        }
      }
    },
    /**
     * 执行函数接口（表格行）
     * @param code
     * @param scope
     * @return {*}
     */
    runScriptForRow( code, scope) {
      if (code) {
        try {
          this.scope = scope
          const func = new Function(code)
          return func.apply(this)
        } catch (e) {
          console.error(code, e)
        }
      }
    },
    runClientScript(code, scope) {
      if (code) {
        try {
          this.scope = scope || null
          const func = new Function(code)
          return func.apply(this)
        } catch (e) {
          console.error(code, e)
        }
      }
    },
    /**
     * 从服务器端获取代码片段
     *
     * @param item  {Control} 注册动作的所属控件对象
     * @return {[]} 代码对象结构，map[key:code]形式
     */
    getCodeMap(item) {
      const codes = []
      const before = item.events.before
      const execute = item.events.execute
      const after = item.events.after
      const jump = item.events.jump
      if (before && before.id) {
        codes.push({
          action: 'before',
          id: before.id
        })
      }
      if (execute && execute.id) {
        codes.push({
          action: 'execute',
          id: execute.id
        })
      }
      if (after && after.id) {
        codes.push({
          action: 'after',
          id: after.id
        })
      }
      if (jump && jump.id) {
        codes.push({
          action: 'jump',
          id: jump.id
        })
      }
      return codes
    },
    /**
     * 查找Vue Component
     * @param items       组件列表
     * @param componentId 控件Id
     * @return {null}
     */
    findComponentById(items, componentId) {
      let refs = null
      if (Array.isArray(items) && items.length > 0) {
        for (let i = 0; i < items.length; i++) {
          const item = items[i]
          if (!item.isRootComponent) {
            refs = item.$refs && item.$refs[componentId] || null
            if (refs) {
              break
            }
            if (item.$children && item.$children.length > 0) {
              refs = this.findComponentById(item.$children, componentId)
              if (refs) {
                break
              }
            }
          }
        }
      }
      return refs;
    },

    /**
     * 设置额外的查询参数
     * @param params 查询参数
     */
    setQueryParams(params) {
      const vm = this
      if (!params || typeof params !== 'object') {
        return
      }
      if (!Array.isArray(params)) {
        params = [params]
      }
      vm.page.searchInfo.defaultFilters = vm.page.searchInfo.defaultFilters || []
      params.forEach(param => {
        // default filters
        const index = vm.page.searchInfo.defaultFilters.findIndex(e => e.field === param.field)
        if (index > -1) {
          vm.page.searchInfo.defaultFilters.splice(index, 1, param)
        } else {
          vm.page.searchInfo.defaultFilters.push(param)
        }
        if (vm.page.fetchFields.indexOf(param.field) === -1) {
          vm.page.fetchFields.push(param.field)
        }
      })
      if (vm.isLoaded && vm.loadData) {
        vm.loadData()
      }
    },
    /**
     * 更新查询条件
     * @param params
     */
    setOrQueryFilter(params) {
      const vm = this
      if (!params || typeof params !== 'object') {
        return
      }
      if (!Array.isArray(params)) {
        params = [params]
      }
      vm.page.searchInfo.orFilters = vm.page.searchInfo.orFilters || []
      params.forEach(param => {
        // default filters
        vm.page.searchInfo.orFilters.forEach(andItems => {
          const index = andItems.findIndex(e => e.field === param.field)
          if (index > -1) {
            andItems.splice(index, 1, param)
          } else {
            andItems.push(param)
          }
        })
        if (vm.page.fetchFields.indexOf(param.field) === -1) {
          vm.page.fetchFields.push(param.field)
        }
      })
      if (vm.isLoaded && vm.loadData) {
        vm.loadData()
      }
    },
    /**
     * 设置默认查询条件
     *
     * @param queryParams 查询条件
     */
    buildDefaultFilters(queryParams) {
      const vm = this
      const result = {
        orFilters: [],
        andFilter: [],
        fetchFields: [],
        withUserScope: undefined,
        userScopes: undefined
      }
      const addFetchField = function(field) {
        const index = result.fetchFields.indexOf(field)
        if (index === -1) {
          result.fetchFields.push(field)
        }
      }
      const getFieldValue = function(valueField) {
        let value = valueField && vm.entity[valueField] !== undefined ? vm.entity[valueField] : null
        if (value !== undefined && value !== null) {
          value = Array.isArray(value) ? value : [value]
        } else {
          value = []
        }
        return value
      }
      if (queryParams) {
        if (Array.isArray(queryParams.conList)) {
          queryParams.conList.forEach(orItem => {
            const andFilters = []
            orItem.items.forEach(andItem => {
              if (andItem.name) {
                let value = null
                if (andItem.op === 'notin' || andItem.op === 'in') {
                  if (andItem.valueType === 'entity') {
                    value = getFieldValue(andItem.valueField)
                  } else if (andItem.valueType === 'variable') {
                    value = [andItem.variableName]
                  } else {
                    value = andItem.list
                  }
                } else {
                  if (andItem.valueType === 'entity') {
                    value = getFieldValue(andItem.valueField)
                  } else if (andItem.valueType === 'variable') {
                    value = [andItem.variableName]
                  } else {
                    if (andItem.value === null || andItem.value === undefined) {
                      value = []
                    } else {
                      value = [andItem.value]
                    }
                  }
                }
                andFilters.push({
                  field: andItem.name,
                  op: andItem.op,
                  value: value
                })
                if (andItem.name.indexOf(".") > -1) {
                  addFetchField(andItem.name)
                }
              }
            })
            if (andFilters.length > 0) {
              result.orFilters.push(andFilters)
            }
          })
        }
        if (queryParams.conFilter && isObject(queryParams.conFilter)) {
          const { isAudited, auditField, withUserScope, userScopes } = queryParams.conFilter
          const isUserType = vm.isFormField && vm.item && vm.item.__field__ && vm.item.__field__.type === 'USER'
          if (isUserType) {
            result.withUserScope = withUserScope === true
            result.userScopes = Array.isArray(userScopes) ? userScopes : []
          } else {
            if (isAudited) {
              if (auditField) {
                result.andFilter.push({ field: auditField, op: 'notnull' })
                if (auditField.indexOf(".") > 0) {
                  addFetchField(auditField)
                }
              }
            }
          }
        }
      }
      return result
    },

    getEMDataSourceByName(dsName, data = {}, args = {}) {
      return new Promise((resolve, reject) => {
        if (this.formConf) {
          const ds = this.formConf.datapools.find(e => e.name === dsName || e.id === dsName)
          if (ds) {
            if (ds.remoteFunc) {
              const { id, name } = ds.remoteFunc
              this.$request.post(`/xpm/datasource/getDsByName`, {}, {
                id,
                name,
                data: data,
                ...args
              }).then(res => {
                resolve(res)
              }, () => {
                reject({ errorCode: '9102', errorMessage: `数据源=${dsName}，访问异常` })
              })
            } else {
              reject({ errorCode: '9103', errorMessage: `数据源=${dsName}，函数为空` })
            }
          } else {
            reject({ errorCode: '9104', errorMessage: `数据源=${dsName}，不存在` })
          }
        } else {
          reject({ errorCode: '9105', errorMessage: '当前对象不支持调用函数：getDsByName' })
        }
      })
    },

    executeEMDataSourceByName(dsName, data = {}, args = {}) {
      return new Promise((resolve, reject) => {
        if (this.formConf) {
          const ds = this.formConf.datapools.find(e => e.name === dsName || e.id === dsName)
          if (ds) {
            if (ds.remoteFunc) {
              const { id, name } = ds.remoteFunc
              this.$request.post(`/xpm/datasource/executeDsByName`, {}, {
                id,
                name,
                data: data,
                ...args
              }).then(res => {
                resolve(res)
              }, () => {
                reject({ errorCode: '9102', errorMessage: `数据源=${dsName}，访问异常` })
              }).catch(() => {
                reject({ errorCode: '9102', errorMessage: `数据源=${dsName}，访问异常` })
              })
            } else {
              reject({ errorCode: '9103', errorMessage: `数据源=${dsName}，函数为空` })
            }
          } else {
            reject({ errorCode: '9104', errorMessage: `数据源=${dsName}，不存在` })
          }
        } else {
          reject({ errorCode: '9105', errorMessage: '当前对象不支持调用函数：getDsByName' })
        }
      })
    }

  }
}
