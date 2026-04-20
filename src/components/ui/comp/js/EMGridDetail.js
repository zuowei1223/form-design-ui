import FX from "@/fx/FX";
import Format from "@/utils/Format";
import EMBaseGrid from "./EMBaseGrid";

import { isObject, nanoid } from "@/utils";
import { isVATColumns } from "@/components/SFormDesign/config/form/Grid";
import { isDateType, isGridSelectType, isNumberType, isBoolType } from "@/components/SFormDesign/config/Data";
import { DateFormatList } from "@/components/SFormDesign/config/form/DatePicker";
import FormAplApi from "@/api/metadata/FormAplApi";
import CrudObjectApi from "@/api/object/CrudObjectApi"
import { isFormEditable } from "@/utils/validate"

export default {
  mixins: [EMBaseGrid],
  data() {
    return {
      gridHasFocus: false,
      ocr: {
        visible: false,
        type: null,
        title: '发票识别'
      }
    }
  },
  methods: {
    handleAdd(selected, command, item) {
      const vm = this
      if (item && item.isPermButton) {
        // 新增
        vm.addVisible = true
      } else {
        const selected = vm.getSelected()
        vm.handleCustomAction({
          selected,
          command,
          item,
          type: 'before'
        })
        if (item && item.events && item.events.execute && item.events.execute.id) {
          // before
          vm.handleCustomAction({
            selected,
            command,
            item,
            type: 'execute'
          })
        } else {
          const record = vm.getInitAddRecord()
          if (selected) {
            const selIndex = vm.tableData.findIndex(td => td.id === selected.id)
            vm.tableData.splice(selIndex + 1, 0, record)
          } else {
            vm.tableData.push(record)
          }
        }
        this.handleCustomAction({
          selected,
          command,
          item,
          type: 'after'
        })
      }
    },
    getInitAddRecord() {
      const record = {
        id: "$Phantom-" + nanoid()
      }
      // 初始化值
      const vm = this
      vm.drawingGrid.columns.forEach(col => {
        const field = col.__field__
        const config = col.__config__
        const valueType = config.valueType || null
        if (field && config && valueType) {
          try {
            let value = null
            switch (valueType) {
              case "static":
              case "list":
                value = config.defaultValue
                break
              case "variable":
                if (config.defaultValue !== undefined) {
                  value = vm.getVariableValue(vm, col)
                }
                break
              case "formula":
                value = vm.getFormulaValue(vm, col)
                break
              case "linkage":
                // todo : 暂不支持linkage类型
                console.error(`可编辑表格，暂不支持linkage类型，列名=${col.title}`)
                break
            }
            record[col.dataKey] = value
          } catch (e) {
            console.error(e)
          }
        }
      })
      return record
    },
    handleDeleteMany(selection, command, item) {
      if (selection && selection.length > 0) {
        if (item && item.isPermButton) {
          const rows = selection;
          if (!isFormEditable(rows)) {
            return
          }
          // 列表表头中删除按钮，调用此函数，批量删除数据
          if (rows && rows.length > 0) {
            const idList = rows.map(e => e.id)
            CrudObjectApi.deleteMany(this.formCode, idList).then(res => {
              if (res.data.success === true) {
                this.$message.success('删除成功')
                this.loadData()
              }
            }).catch(() => {
              // Empty
            })
          } else {
            this.$message.error("请选择要删除的单据")
          }
        } else {
          // 删除前
          this.handleCustomAction({
            selection,
            command,
            item,
            type: 'before'
          })
          // 删除
          if (item.events.execute && item.events.execute.id) {
            this.handleCustomAction({
              selection,
              command,
              item,
              type: 'execute'
            })
          } else {
            selection.forEach(sel => {
              if (!sel.id) {
                this.$message.error('数据不正确，未设置ID值')
                return false
              }
              if (this.drawingGrid.tree.isTree) {
                const parentField = this.drawingGrid.tree.treeProps && this.drawingGrid.tree.treeProps.parentField || undefined
                if (parentField && sel[parentField]) {
                  const parent = this.getRecordById(sel[parentField])
                  if (parent && parent.children) {
                    const pIndex = parent.children.findIndex(e => e.id === sel.id)
                    if (pIndex > -1) {
                      parent.children.splice(pIndex, 1)
                    }
                  }
                } else {
                  const index = this.tableData.findIndex(e => sel.id === e.id)
                  if (index > -1) {
                    this.tableData.splice(index, 1)
                  }
                }
              } else {
                const index = this.tableData.findIndex(e => sel.id === e.id)
                if (index > -1) {
                  this.tableData.splice(index, 1)
                }
              }
            })
          }
          // 删除后
          this.handleCustomAction({
            selection,
            command,
            item,
            type: 'after'
          })
        }
      } else {
        this.$message.error('请选择数据')
      }
    },
    handleOpenOCRDialog({ command, item }) {
      this.ocr.visible = true
      this.ocr.type = item.ocrType
      this.ocr.title = item.name || '发票识别'
      this.$nextTick(() => {
        this.$refs['OCRImport'] && (this.$refs['OCRImport'].callbackArguments = { command, item })
      })
    },
    handleOCRCallback(data, params) {
      const that = this
      if (data && params) {
        const { item } = params
        // 添加documents
        that.addOCRFiles(data.fiels)
        if (item.events.after && item.events.after.id) {
          that.$nextTick(() => {
            FormAplApi.getById(item.events.after.id).then(res => {
              const apl = res.data.model
              if (apl && apl.aplCode && data) {
                try {
                  that.scope = that
                  const func = new Function(apl.aplCode)
                  return func.call(that, data)
                } catch (e) {
                  console.error(apl.aplCode, e)
                }
              }
            })
          })
        }
      }
    },
    addOCRFiles(fiels) {
      const that = this
      // 获得document对象
      const details = that.entity.__details__
      if (details && details.Document && details.Document.$ref) {
        details.Document.$ref.addDocumentFiles(fiels)
      }
    },
    onBeginEditing(row, column, tdCell, $event, $index) {
      const vm = this
      if (!vm.drawingGrid.editable) {
        return undefined
      }
      if (column.labelClassName && column.labelClassName.indexOf('is-edit') >= 0) {
        // 编辑前（onBeforeEdit），触发自定义函数
        const events = vm.drawingGrid.events
        const beforeCode = events && events.onBeforeEdit && events.onBeforeEdit.items[0] && events.onBeforeEdit.items[0].code
        let canEdit
        if (beforeCode) {
          canEdit = vm.runScriptForRow(beforeCode, { row, column, tdCell, $event, $index })
        }
        if (canEdit !== false) {
          vm.$set(row, column.property + "isShow", true)
          vm.$nextTick(() => {
            const key = column.property + '_' + row.id
            // todo: 防止elementui bug
            const $element = vm.$refs[key] && vm.$refs[key][0]
            const $type = $element && ($element.type || $element.$el && $element.$el.getAttribute('type'))
            if ($element && $type) {
              $element.focus()
              $element.select ? $element.select() : undefined
            }
          })
          return
        }
      }
      $event.stopPropagation();
    },
    onEdit($event, scope, column, type) {
      const vm = this
      let rawValue
      let column_decimals
      // 格式化
      switch (type) {
        case 'number':
          $event.stopPropagation()
          column_decimals = (typeof column.__field__.decimals === 'undefined' || column.__field__.decimals === null) ? 2 : column.__field__.decimals;
          rawValue = Math.roundNumber($event.target.value, (Math.getGlobalAccuracy(column.__field__.type + '_ACCURACY') || column_decimals))
          if (scope.row[column.dataKey] !== rawValue) {
            // 关联计算 -- 关键字敏感
            if (vm.isVAT && vm.vatOptions && isVATColumns(column.dataKey)) {
              const resultObject = FX.VAT.calc(column.dataKey, rawValue, scope.row, vm.vatOptions)
              if (resultObject && isObject(resultObject)) {
                Object.keys(resultObject).forEach(key => {
                  vm.$set(scope.row, key, resultObject[key])
                })
              } else {
                if (resultObject.message) {
                  vm.$message.error(resultObject.message)
                  return
                }
              }
            } else {
              vm.$set(scope.row, scope.column.property, Format.round(rawValue, (Math.getGlobalAccuracy(column.__field__.type + '_ACCURACY') || column_decimals)))
            }
          }
          break
        case 'text':
          $event.stopPropagation()
          rawValue = $event.target.value
          vm.$set(scope.row, scope.column.property, rawValue)
          break
        case 'date':
          rawValue = $event.value
          break
        case 'bool':
          rawValue = $event
          break
        case 'select':
          return
        default:
          rawValue = $event.value
          break
      }
      // 编辑行（row），触发自定义代码
      const events = vm.drawingGrid.events
      const editCode = events && events.onEdit && events.onEdit.items[0] && events.onEdit.items[0].code
      if (editCode) {
        vm.runScriptForRow(editCode, scope)
      }
      // 编辑单元格（cell），触发公式计算
      if (column.events && column.events.onChange && column.events.onChange.code) {
        vm.runScriptForRow(column.events.onChange.code, scope)
      }
      vm.$set(scope.row, scope.column.property + "isShow", false)
      vm.isEditorChanged = false
    },
    onSelectChange(value, scope, column, item_type, refName) {
      const vm = this
      column.isEditorChanged = true
      const field = column.__field__
      // 公式计算
      const records = vm.getStoreData(column.dataKey)
      const valueProp = field && field['valueField'] || 'value'
      const labelProp = field && field['labelField'] || 'label'
      if (field.multiple === true && Array.isArray(value)) {
        // 多选
        const selection = []
        value.forEach(v => {
          const selected = records.find(e => e[valueProp] === v)
          if (selected) {
            selection.push(selected)
          }
        })
        scope.records = {
          items: records,
          selected: selection
        }
        // todo：多选类型，不支持fetch field
        // if (selection.length > 0) {
        //   const labelKey = column.dataKey + "." + labelProp
        //   scope.row[labelKey] = selection.map(e => e[labelProp])
        //   vm.setRowFetchField(column, scope.row, scope.row[column.dataKey], selection)
        // }
        if (column.events && column.events.onChange && column.events.onChange.code) {
          vm.runScriptForRow(column.events.onChange.code, scope)
        }
      } else {
        const selected = records.find(e => e[valueProp] === value)
        scope.records = {
          items: records,
          selected: selected
        }
        // todo: fetchField
        if (selected && selected.id) {
          const labelKey = column.dataKey + "." + labelProp
          scope.row[labelKey] = selected[labelProp]
          // 多选？ 单选？
          vm.setRowFetchField(column, scope.row, scope.row[column.dataKey], [selected])
        }
        if (column.events && column.events.onChange && column.events.onChange.code) {
          vm.runScriptForRow(column.events.onChange.code, scope)
        }
        vm.$set(scope.row, scope.column.property + "isShow", false)
      }
    },
    getColumnLabelClassName(column) {
      return `${column.canEdit === true ? 'is-edit' : ''} ${column.required === true ? 'is-required' : ''}`
    },
    onDestroyField($event, scope, column, type) {
      const vm = this
      const multiple = column.__field__.multiple
      setTimeout(() => {
        if (!this.isEditorChanged) {
          if (multiple) {
            const select = scope.column.property + '_' + scope.row.id
            const refSelect = vm.$refs[select] && vm.$refs[select][0]
            if (!refSelect || !refSelect.visible) {
              this.$set(scope.row, scope.column.property + "isShow", false)
            }
          } else {
            vm.$set(scope.row, scope.column.property + "isShow", false)
          }
        }
      }, 301)
    },
    isBooleanField(column) {
      return isBoolType(column.dataType)
    },
    isNumberField(column) {
      return isNumberType(column.dataType)
    },
    isDateField(column) {
      return isDateType(column.dataType)
    },
    isSelectField(column) {
      return isGridSelectType(column)
    },
    handleImportDetail(data, params) {
      const vm = this
      const defaultExecuteHandler = function() {
        if (Array.isArray(data.resultRows)) {
          data.resultRows.forEach(row => {
            row.id = "$Phantom-" + nanoid()
            vm.tableData.push(row)
          })
        }
      }
      const { item } = (params || {})
      if (item && item.code_lang === 'Javascript' && isObject(item.events)) {
        // code
        const codes = vm.getCodeMap(item)
        FormAplApi.getCodeMap(codes).then(res => {
          if (res.data.success) {
            vm.scope = vm
            const codeMap = res.data.model
            // before
            if (codeMap.before && codeMap.before.code_lang === 'Javascript' && codeMap.before.aplCode) {
              try {
                const func = new Function(codeMap.before.aplCode)
                func.call(vm, data)
              } catch (e) {
                console.error(codeMap.before.aplCode, e)
              }
            }
            // execute
            if (codeMap.execute && codeMap.execute.code_lang === 'Javascript' && codeMap.execute.aplCode) {
              try {
                const func = new Function(codeMap.execute.aplCode)
                func.call(vm, data)
              } catch (e) {
                console.error(codeMap.execute.aplCode, e)
              }
            } else {
              // todo call default
              defaultExecuteHandler()
            }
            // after
            if (codeMap.after && codeMap.after.code_lang === 'Javascript' && codeMap.after.aplCode) {
              try {
                const func = new Function(codeMap.after.aplCode)
                func.call(vm, data)
              } catch (e) {
                console.error(codeMap.after.aplCode, e)
              }
            }
          } else {
            // todo call default
            defaultExecuteHandler()
          }
        }).catch((e) => {
          console.log(e)
          // todo call default
          defaultExecuteHandler()
        })
      } else {
        // todo call default
        defaultExecuteHandler()
      }
    },
    getSubmitTableData() {
      const that = this
      const requiredColumns = that.drawingGrid.columns.filter(x => x.required === true && x.canEdit === true)
      for (let rowIndex = 0; rowIndex < that.tableData.length; rowIndex++) {
        const record = that.tableData[rowIndex]
        for (let colIndex = 0; colIndex < requiredColumns.length; colIndex++) {
          const col = requiredColumns[colIndex]
          const value = record[col.dataKey]
          const type = col.__field__ && col.__field__.type || "TEXT"
          let success = true
          switch (type) {
            case "NUMBER":
            case "CURRENCY":
            case "CURRENCYW":
            case "PERCENTAGE":
              if (!value || value === 0 || value === '0') {
                // error
                success = false
              }
              break
            default:
              if (!value) {
                success = false
              }
          }
          if (!success) {
            const message = `第 ${rowIndex + 1} 行，${col.title} 必填`
            this.$message.error(message)
            return new Error(message)
          }
        }
      }
      return that.tableData
    },
    getMaxLength(column) {
      if (column.__validator__ && column.__validator__.maxLength && column.__validator__.maxLength.enabled === true) {
        return column.__validator__.maxLength.value;
      }
      return Math.floor((column.__field__.length || 0) / 2);
    },
    getInputTextType(column) {
      return column.__field__.type === 'TEXTAREA' ? 'textarea' : 'text'
    },
    handleTbSearch(searchData) {
      this.searchFilterData = searchData
    },
    getDateFormat(column) {
      const formatter = DateFormatList.find(e => e.value === column.formatter)
      return formatter ? formatter.elFormat : 'yyyy-MM-dd'
    },
    onGridFocus(hasFocus) {
      this.gridHasFocus = this.drawingGrid.editable && hasFocus
    },
    // 粘贴
    async doPaste($event) {
      const vm = this
      const tagName = ($event && $event.target && $event.target.tagName || "").toUpperCase()
      if ((tagName !== "INPUT" && tagName !== 'TEXTAREA') && vm.drawingGrid && vm.drawingGrid.editable) {
        try {
          let clipboardData = $event && $event.clipboardData || window.clipboardData; // IE
          if (!clipboardData) {
            clipboardData = $event && $event.originalEvent.clipboardData;
          }
          const strHtml = clipboardData && clipboardData.getData('text/html'); // 复制过来的内容
          if (strHtml) {
            vm.doPasteHtml($event, strHtml)
          }
        } catch (err) {
          console.error('读取剪贴板内容时发生错误：', err);
        }
        // 刷新列表
        vm.$nextTick(() => {
          vm.doLayoutTable()
        })
      }
    },
    doPasteHtml($event, strHtml) {
      const vm = this
      const $html = window.jQuery(strHtml)
      const $table = $html.children()[1] || null
      const $trs = $table && $table.children || null
      if (!$trs || $trs.length <= 1) {
        return
      }
      const tableRows = []
      if ($table && $trs.length > 0 && $trs[0].tagName === 'TR') {
        // first row is header
        let maxRowSpan = 1
        const $tds0 = $trs[0].children
        for (let i = 0; i < $tds0.length; i++) {
          const $td = $tds0[i]
          const { rowSpan, colSpan, innerText } = $td
          if (rowSpan > 2) {
            // 标题最多2行
            vm.$message.error('Excel标题最多为2行')
            return;
          }
          if (!innerText) {
            vm.$message.error('标题不能为空')
            return;
          }
          if (colSpan > 1 || rowSpan > 1) {
            maxRowSpan = 2
          }
        }
        let headerColIndex2 = 0
        let headerIndex = 0
        for (let colIndex = 0; colIndex < $tds0.length; colIndex++) {
          // 遍历单元格
          const $td0 = $tds0[colIndex]
          const rowSpan = $td0.rowSpan
          const colSpan = $td0.colSpan
          const title = ($td0.innerText || "").trim()
          if (maxRowSpan > 1 && rowSpan === 1) {
            // 标题为2行
            const $tds2 = $trs[1].children
            for (let colIndex2 = 0; colIndex2 < colSpan; colIndex2++) {
              const $td2 = $tds2[headerColIndex2]
              const subTitle = ($td2.innerText || '').trim()
              const colDef = vm.findColumnDefByText(subTitle, title)
              if (colDef) {
                tableRows.push({
                  headerIndex,
                  groupTitle: title,
                  title: subTitle,
                  colDef,
                  data: []
                })
              } else {
                vm.$message.error(`列标题=` + title + '->' + subTitle + '，匹配失败')
                return;
              }
              headerColIndex2++
              headerIndex++
            }
          } else {
            // 标题为1行
            const colDef = vm.findColumnDefByText(title)
            if (colDef) {
              tableRows.push({
                headerIndex,
                groupTitle: '',
                title,
                colDef,
                data: []
              })
            } else {
              vm.$message.error(`列标题=` + title + '，匹配失败')
              return;
            }
            headerIndex++
          }
        }
        if (tableRows.length === 0) {
          vm.$message.error('没有设置标题行')
        }
        // 区分新增、更新导入
        vm.handleAppendConfirm().then((forceAppend) => {
          const cellSpans = {}
          let tableRowIndex = 0
          for (let rowIndex = maxRowSpan; rowIndex < $trs.length; rowIndex++) {
            const $tds = $trs[rowIndex].children
            let tdIndex = 0
            let rowData
            let isAppendRow = forceAppend
            if (!forceAppend && vm.tableData.length > tableRowIndex) {
              rowData = vm.tableData[tableRowIndex]
            } else {
              rowData = vm.getInitAddRecord()
              isAppendRow = true
            }
            let VATColumn
            for (let kIndex = 0; kIndex < tableRows.length; kIndex++) {
              const colObject = tableRows[kIndex]
              const colDef = colObject.colDef
              const field = colDef.__field__
              const cellKey = rowIndex + ':' + colObject.headerIndex
              let value = cellSpans[cellKey]
              if (isVATColumns(colDef.dataKey)) {
                VATColumn = colDef
              }
              if (cellSpans[cellKey] === undefined) {
                const $td = $tds[tdIndex]
                const textValue = $tds.length > tdIndex ? ($tds[tdIndex].innerText || "").trim() : null
                // 取单元格的数据，并赋值
                if (field.multiple === true) {
                  // todo: 多选
                  value = vm.parseFromTextValue(colDef, textValue) || []
                } else {
                  value = vm.parseFromTextValue(colDef, textValue) || null
                }
                const textSpan = $td && $td.getAttribute && $td.getAttribute('rowspan') || "1"
                const rowspan = parseInt(textSpan) || 1
                if (rowspan > 1) {
                  // 跨行
                  for (let spanIndex = 1; spanIndex < rowspan; spanIndex++) {
                    const spanKey = (rowIndex + spanIndex) + ':' + colObject.headerIndex
                    cellSpans[spanKey] = value || null
                  }
                }
                tdIndex++
              }
              rowData[colDef.dataKey] = value
              cellSpans[cellKey] = value
              if (isGridSelectType(colDef)) {
                vm.setRowFetchField(colDef, rowData, value)
              }
            }
            // 整理数据，获取关联的数据字段
            tableRowIndex++
            if (isAppendRow) {
              vm.tableData.push(rowData)
            }
            // 重新计算
            if (vm.isVAT && vm.vatOptions && VATColumn) {
              const resultObject = FX.VAT.calc(VATColumn.dataKey, rowData[VATColumn.dataKey], rowData, vm.vatOptions)
              if (resultObject && isObject(resultObject)) {
                Object.keys(resultObject).forEach(key => {
                  vm.$set(rowData, key, resultObject[key])
                })
              }
            }
          }
          vm.$nextTick(() => {
            vm.doLayoutTable()
          })
        })
      }
    },
    handleAppendConfirm() {
      const vm = this
      return new Promise((resolve) => {
        if (vm.tableData.length > 0) {
          // 弹框确认
          vm.$confirm('列表中已存在数据, 您希望执行更新 / 追加数据', '更新数据', {
            confirmButtonText: '追加数据',
            cancelButtonText: '更新数据',
            type: 'warning',
            showClose: false,
            center: true
          }).then(() => {
            resolve(true)
          }).catch(() => {
            resolve(false)
          })
        } else {
          resolve(false)
        }
      })
    },
    findColumnDefByText(title, parentTitle) {
      const vm = this
      const columnLabel = ((parentTitle ? parentTitle + '.' + title : title) || "").replaceAll(/(\r|\n|\t| |\(|\)|\*|\.|,|。|，|（|）)/g, "")
      const colDef = vm.drawingGrid.columns.find(col => {
        const columnFullLabel = (col.columnFullLabel || "").replaceAll(/(\r|\n|\t| |\(|\)|\*|\.|,|。|，|（|）)/g, "")
        return columnFullLabel === columnLabel || '*' + columnFullLabel === columnLabel
      })
      return colDef
    },
    parseFromTextValue(column, textValue) {
      const vm = this
      const field = column.__field__
      let retValue = null
      let propLabel
      let propValue
      let options
      let assObject
      let decimals
      let item
      const split = (textValue || '').indexOf("、") > 0 ? "," : ","
      switch (field.type || "") {
        case "DATETIME":
          retValue = textValue ? Format.date(textValue, column.formatter || column.format) : null
          break
        case "BOOLEAN": {
          if (column.canEdit === true) {
            options = vm.getStoreData(column.dataKey)
          } else {
            if (field.__slot__ && field.__slot__.options) {
              options = field.__slot__.options
            }
          }
          options = options || [{ value: true, label: "是" }, { value: false, label: "否" }]
          const item = options.find(e => e.value === textValue)
          if (item) {
            retValue = item.value
          }
        }
          break
        case "SELECT":
        case "RADIO":
        case "CHECKBOX":
          if (column.canEdit || !field.isDict) {
            propLabel = field['labelField'] || 'label'
            propValue = field['valueField'] || 'value'
            options = column.canEdit ? vm.getStoreData(column.dataKey) : (field.__slot__ && field.__slot__.options || [])
            if (field.multiple) {
              retValue = []
              if (textValue) {
                textValue = Array.isArray(textValue) ? textValue : textValue.split(split)
                textValue.forEach(v => {
                  item = options.find(e => e[propLabel] === v.trim())
                  if (item && item[propValue] !== undefined) {
                    retValue.push(item[propValue])
                  }
                })
              }
            } else {
              item = options.find(e => e[propLabel] === textValue)
              retValue = item && item[propValue]
            }
          }
          break
        case "INTEGER":
        case "PERCENTAGE":
          retValue = Math.roundNumber(parseFloat(textValue), 0)
          break
        case "DECIMAL":
        case "NUMBER":
        case "PRICE":
        case "CURRENCY":
          decimals = Format.getGlobalAccuracy(field.type + '_ACCURACY') || ((typeof field.decimals === 'undefined' || field.decimals === null) ? 2 : field.decimals)
          if (textValue) {
            if (typeof textValue === 'string') {
              textValue = textValue.trim().replaceAll(",", "")
            }
            retValue = Math.roundNumber(textValue, decimals)
          } else {
            retValue = 0
          }
          break
        case "CODE":
        case "WBSCODE":
        case "TEXTAREA":
        case "CLOB":
        case "TEXT":
          retValue = textValue
          break
        case "PROJECT":
        case "CUSTOMER":
        case "USER":
        case "ROLE":
        case "ORGAN":
        case "DICT":
        case "COMPANY":
        case "CONTRACT":
        case "ACCOUNT":
        case "POSITION":
        case "CONTRACTSUB":
        case "ASSOCIATION":
          propLabel = field['labelField']
          if (propLabel) {
            options = vm.getStoreData ? vm.getStoreData(column.dataKey) : []
            if (!field.multiple) {
              assObject = options && options.find(e => e[propLabel] === textValue)
              retValue = assObject && assObject['id']
            } else {
              retValue = []
              if (textValue) {
                textValue = Array.isArray(textValue) ? textValue : textValue.split(split)
                textValue.forEach(v => {
                  assObject = options.find(e => e[propLabel] === v.trim())
                  if (assObject && assObject[propValue] !== undefined) {
                    retValue.push(assObject[propValue])
                  }
                })
              }
            }
          }
          break
        default:
          retValue = textValue
          break
      }
      return retValue
    },
    setRowFetchField(column, row, value, records) {
      const vm = this
      if (Array.isArray(value)) {
        // todo: 暂时不支持多选模式字段
      } else {
        records = Array.isArray(records) ? records : vm.getStoreData(column.dataKey)
        if (records && records.length > 0) {
          const field = column.__field__
          const valueField = field['valueField'] || 'value'
          if (value && field && column.fetchFields && column.fetchFields.length > 0) {
            // 加载FetchFields
            const propObject = records.find(item => item[valueField] === value)
            if (propObject) {
              column.fetchFields.forEach(fetchField => {
                const fetchKey = column.dataKey + '.' + fetchField.path_name
                row[fetchKey] = propObject[fetchField.path_name]
              })
            }
          }
        }
      }
    }
  }
}
