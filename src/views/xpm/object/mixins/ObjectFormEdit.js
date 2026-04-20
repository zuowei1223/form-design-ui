import DraftBoxApi from "@/api/system/DraftBoxApi";

export default {
  data() {
    return {
    }
  },
  methods: {
    loadData() {
      const vm = this
      vm.getById(vm.dataId).then(res => {
        if (res.data.success === true) {
          vm.entity = res.data.model
          // add transient fields
          vm.addTransientFields()
          vm.$nextTick(() => {
            vm.onAfterLoadData()
            vm.isLoaded = true
          })
        } else {
          vm.entity = {}
          vm.$nextTick(() => {
            vm.onAfterLoadData()
            vm.isLoaded = true
            vm.$nextTick(() => {
              vm.$error(res.data.errorCode, res.data.errorMessage)
            })
          })
        }
      }).catch(e => {
        vm.entity = {}
        vm.$nextTick(() => {
          vm.onAfterLoadData()
          vm.isLoaded = true
          vm.$nextTick(() => {
            vm.$message.error(e.message || '网络错误')
          })
        })
      })
    },
    loadDataDraft() {
      const vm = this
      this.formConf.isDraft = this.isDraft
      DraftBoxApi.getById(vm.draft.id).then(res => {
        if (res.data.success === true) {
          vm.draftObjectData = JSON.parse(res.data.model.data)
          if (vm.draftObjectData) {
            vm.entity = vm.draftObjectData.model
            vm.formConf.detailsData = vm.draftObjectData.details
            // add transient fields
            vm.addTransientFields()
          }
        } else {
          vm.entity = {}
          const errorMessage = `${res.data.errorCode || '9001'}: ${res.data.errorMessage || '服务器错误'}`
          vm.$message.error(errorMessage)
        }
        vm.$nextTick(() => {
          vm.onAfterLoadData()
          vm.isLoaded = true
        })
      }, () => {
        vm.entity = {}
        vm.$nextTick(() => {
          vm.onAfterLoadData()
          vm.isLoaded = true
        })
      })
    },
    onBeforeLoadData() {
      const vm = this
      const beforeLoad = vm.formConf.events && vm.formConf.events.beforeLoad || null
      if (beforeLoad && beforeLoad.code) {
        return vm.executeScript(beforeLoad.code)
      }
    },
    onAfterLoadData() {
      const vm = this
      const afterLoad = vm.formConf.events && vm.formConf.events.afterLoad || null
      if (afterLoad && afterLoad.code) {
        return vm.executeScript(afterLoad.code)
      }
    },
    addTransientFields() {
      const vm = this
      const modelData = vm.formConf.__entity__ || {}
      Object.keys(modelData).forEach(key => {
        if (vm.entity[key] === undefined) {
          vm.$set(vm.entity, key, modelData[key])
        }
      })
    },
    setDefaultValue() {
      const vm = this
      let targetFieldName
      let refFiledName
      Object.keys(vm.entity).forEach(prop => {
        const item = vm.findComponentByName(vm.drawingList, prop)
        const config = item && item.__config__
        const valueType = config && config.valueType || null
        if (item && config && valueType) {
          try {
            let value = null
            switch (valueType) {
              case "static":
              case "list":
                value = config.defaultValue
                break
              case "variable":
                if (config.defaultValue !== undefined) {
                  value = vm.getVariableValue(vm, item)
                }
                break
              case "formula":
                value = vm.getFormulaValue(vm, item)
                break
              case "linkage":
                targetFieldName = config.refComponentModel
                refFiledName = config.refComponentField
                if (targetFieldName && refFiledName) {
                  item.__vModelRef__ = `${targetFieldName}.${refFiledName}`
                  if (!(item.__field__ && item.__field__.id)) {
                    item.__vModel__ = `${targetFieldName}.${refFiledName}`
                  } else {
                    // 监控前值变化自动设置当前字段的值
                    // const refField = vm.findComponentByName(vm.drawingList, targetFieldName)
                    // console.log(refField)
                  }
                }
                break
            }
            vm.$set(vm.entity, prop, value)
          } catch (e) {
            console.error(e);
          }
        }
      })
    }
  }
}
